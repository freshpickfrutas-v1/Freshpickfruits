// GET  /api/admin/social-queue                         → borradores de redes (pendientes y recientes)
// POST /api/admin/social-queue { accion: "generar" }   → crea borradores con IA del contenido reciente
// POST /api/admin/social-queue { accion: "publicar", id, pieces? } → aprueba: publica en Facebook e Instagram
// POST /api/admin/social-queue { accion: "rechazar", id }          → descarta el borrador
// POST /api/admin/social-queue { accion: "campana" }   → prepara ya la publicación de campaña de hoy (si no existe)
// POST /api/admin/social-queue { accion: "informe" }   → envía ya el informe semanal por correo
// Solo administradores. Nada se publica sin pulsar "publicar" aquí.
import { adminDb } from '../_lib/admin.js';
import { crearBorradorCampana } from '../_lib/campana.js';
import { enviarInformeSemanal } from '../_lib/informe.js';
import { esAdmin, contarPorPreparar, crearBorradores, validarPiezas, faltanVariablesMeta, intentar, publicarFacebook, publicarInstagram, soltarCandado, tomarCandado, type Resultado } from '../_lib/social.js';

export default async function handler(req: any, res: any) {
  try {
    if (!(await esAdmin(req))) return res.status(403).json({ error: 'Solo administradores' });
  } catch (err) {
    console.error('social-queue auth', err);
    return res.status(401).json({ error: 'Sesión no válida' });
  }
  const col = adminDb().collection('social_queue');

  if (req.method === 'GET') {
    const snap = await col.orderBy('createdAt', 'desc').limit(120).get();
    const porPreparar = await contarPorPreparar().catch(() => null);
    return res.status(200).json({ items: snap.docs.map(d => ({ id: d.id, ...d.data() })), porPreparar });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });

  const { accion, id } = req.body ?? {};

  if (accion === 'generar') {
    const r = await crearBorradores(3);
    return res.status(200).json(r);
  }

  if (accion === 'campana') {
    try { return res.status(200).json(await crearBorradorCampana(new Date(), true)); }
    catch (e: any) { return res.status(500).json({ error: String(e?.message ?? e).slice(0, 200) }); }
  }
  if (accion === 'informe') {
    try { const r = await enviarInformeSemanal(new Date(), true); return res.status(200).json({ estado: r.estado }); }
    catch (e: any) { return res.status(500).json({ error: String(e?.message ?? e).slice(0, 200) }); }
  }

  if (typeof id !== 'string' || !id) return res.status(400).json({ error: 'Falta id' });
  const ref = col.doc(id);
  const snap = await ref.get();
  if (!snap.exists) return res.status(404).json({ error: 'Borrador no encontrado' });
  const doc = snap.data() as any;

  if (accion === 'rechazar') {
    await ref.update({ status: 'rechazado', cerradoEn: new Date().toISOString() });
    return res.status(200).json({ ok: true });
  }

  if (accion === 'publicar') {
    if (doc.status === 'publicado') return res.status(409).json({ error: 'Ya está publicado' });
    let pieces = doc.pieces;
    if (req.body?.pieces) {
      try { pieces = validarPiezas(req.body.pieces); } catch { return res.status(400).json({ error: 'Los textos están incompletos' }); }
    }
    const conIg = /^https:\/\//.test(doc.imageUrl ?? '');
    const faltan = faltanVariablesMeta(true, conIg);
    if (faltan.length) return res.status(500).json({ error: `Faltan variables en Vercel: ${faltan.join(', ')}` });

    // Candado: una sola petición a la vez por pieza (doble clic, reintento del navegador, otra pestaña).
    if (!(await tomarCandado(ref))) return res.status(409).json({ error: 'Esta pieza se está publicando en este momento. Espera un minuto y actualiza la lista.' });
    try {
      // Lectura fresca, ya con el candado: otra petición pudo publicar mientras llegaba esta.
      const actual = ((await ref.get()).data() ?? doc) as any;
      if (actual.status === 'publicado') return res.status(409).json({ error: 'Ya está publicado' });

      // Si un intento anterior publicó una red y falló la otra, solo se reintenta la que falló.
      const resultados: Record<string, Resultado> = { ...(actual.resultados ?? {}) };
      // Un intento que se cortó a medias deja `intentando`: puede que la red sí haya publicado. No se repite sin confirmación.
      const dudosas = ['facebook', ...(conIg ? ['instagram'] : [])].filter(r => resultados[r] && !resultados[r].ok && resultados[r].intentando);
      if (dudosas.length && !req.body?.reintentarIncierto) {
        return res.status(409).json({
          error: `Un intento anterior en ${dudosas.map(r => (r === 'facebook' ? 'Facebook' : 'Instagram')).join(' e ')} se cortó y no sabemos si llegó a publicarse. Revisa la página y, si no aparece, confirma el reintento.`,
          incierto: dudosas,
        });
      }
      if (!resultados.facebook?.ok) {
        resultados.facebook = { ok: false, intentando: new Date().toISOString() };
        await ref.update({ resultados });
        resultados.facebook = await intentar(() => publicarFacebook(pieces.facebook.copy, doc.url));
        await ref.update({ resultados });
      }
      if (conIg && !resultados.instagram?.ok) {
        const caption = `${pieces.instagram.copy}\n\n${pieces.instagram.hashtags.join(' ')}`.slice(0, 2200);
        resultados.instagram = { ok: false, intentando: new Date().toISOString() };
        await ref.update({ resultados });
        resultados.instagram = await intentar(() => publicarInstagram(caption, doc.imageUrl));
      }
      const completo = resultados.facebook?.ok && (!conIg || resultados.instagram?.ok);
      await ref.update({
        pieces, resultados,
        status: completo ? 'publicado' : 'pendiente',
        ...(completo ? { publicadoEn: new Date().toISOString() } : {}),
      });
      return res.status(200).json({ status: completo ? 'publicado' : 'pendiente', resultados });
    } finally {
      await soltarCandado(ref);
    }
  }

  return res.status(400).json({ error: 'Acción no válida' });
}
