// POST /api/admin/publish-social { facebook?: { message, link }, instagram?: { caption, imageUrl }, forzar? }
// Publicación directa desde el modal "Piezas IA" (contenido puntual, p. ej. un video). Solo administradores.
// Variables en Vercel (Production): META_PAGE_ID, META_PAGE_TOKEN (token de la Página, de larga duración), META_IG_USER_ID.
//
// Protección contra publicaciones dobles (salvo `forzar: true`):
//  - el mismo texto no se publica dos veces en la misma red (registro en Firestore: social_directo);
//  - una sola petición a la vez por texto (doble clic o reintento del navegador);
//  - si la pieza ya salió desde la cola de borradores (social_queue), no se vuelve a publicar; y lo que se publica aquí
//    queda anotado en esa cola para que el borrador no se publique otra vez después.
import { createHash } from 'node:crypto';
import { adminDb } from '../_lib/admin.js';
import { enlaceBase, esAdmin, faltanVariablesMeta, intentar, publicarFacebook, publicarInstagram, soltarCandado, tomarCandado, type Resultado } from '../_lib/social.js';

type Red = 'facebook' | 'instagram';
type ResultadoDirecto = Resultado & { duplicado?: boolean };

const huella = (red: Red, ...partes: string[]) => createHash('sha1').update([red, ...partes].join('|')).digest('hex');
const nombreRed = (red: Red) => (red === 'facebook' ? 'Facebook' : 'Instagram');

/** Borrador de la cola que corresponde a esta publicación: por enlace en Facebook, por imagen en Instagram. */
async function borradorDeCola(red: Red, clave: string) {
  if (!clave) return null;
  const campo = red === 'facebook' ? 'url' : 'imageUrl';
  const snap = await adminDb().collection('social_queue').where(campo, '==', clave).limit(1).get();
  return snap.docs[0] ?? null;
}

/** Anota en la cola que esta red ya publicó la pieza; si ya salió en todas, el borrador queda como publicado. */
async function anotarEnCola(red: Red, clave: string, r: Resultado) {
  const d = await borradorDeCola(red, clave).catch(() => null);
  if (!d) return;
  await d.ref.update({ [`resultados.${red}`]: r });
  const doc: any = (await d.ref.get()).data();
  const conIg = /^https:\/\//.test(doc.imageUrl ?? '');
  if (doc.resultados?.facebook?.ok && (!conIg || doc.resultados?.instagram?.ok) && doc.status !== 'publicado') {
    await d.ref.update({ status: 'publicado', publicadoEn: new Date().toISOString() });
  }
}

async function publicarUnaVez(red: Red, clave: string, partes: string[], forzar: boolean, hacer: () => Promise<{ id: string }>): Promise<ResultadoDirecto> {
  const ref = adminDb().collection('social_directo').doc(huella(red, ...partes));

  if (!forzar) {
    const cola: any = (await borradorDeCola(red, clave).catch(() => null))?.data();
    if (cola?.resultados?.[red]?.ok) return { ok: false, duplicado: true, error: `Esta pieza ya se publicó en ${nombreRed(red)} desde la cola de borradores.` };
    const previo: any = (await ref.get()).data();
    if (previo?.ok) return { ok: false, duplicado: true, error: `Este mismo texto ya se publicó en ${nombreRed(red)} el ${String(previo.publicadoEn ?? '').slice(0, 10)}.` };
  }
  if (!(await tomarCandado(ref))) return { ok: false, duplicado: true, error: 'Este mismo texto se está publicando ahora mismo. Espera un minuto.' };
  try {
    // Con el candado ya tomado: otra petición pudo terminar mientras tanto.
    if (!forzar && ((await ref.get()).data() as any)?.ok) return { ok: false, duplicado: true, error: `Este mismo texto ya se publicó en ${nombreRed(red)}.` };
    const r = await intentar(hacer);
    if (r.ok) {
      await ref.set({ ok: true, id: r.id, red, publicadoEn: new Date().toISOString() }, { merge: true });
      await anotarEnCola(red, clave, r);
    }
    return r;
  } finally {
    await soltarCandado(ref);
  }
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  try {
    if (!(await esAdmin(req))) return res.status(403).json({ error: 'Solo administradores' });
  } catch (err) {
    console.error('publish-social auth', err);
    return res.status(401).json({ error: 'Sesión no válida' });
  }

  const fb = req.body?.facebook;
  const ig = req.body?.instagram;
  const forzar = req.body?.forzar === true;
  if (!fb && !ig) return res.status(400).json({ error: 'Nada que publicar' });

  const faltan = faltanVariablesMeta(!!fb, !!ig);
  if (faltan.length) return res.status(500).json({ error: `Faltan variables en Vercel: ${faltan.join(', ')}` });

  const resultados: Record<string, ResultadoDirecto> = {};
  if (fb) {
    const message = String(fb.message ?? '').trim().slice(0, 5000);
    const link = typeof fb.link === 'string' ? fb.link : undefined;
    resultados.facebook = message
      ? await publicarUnaVez('facebook', link ? enlaceBase(link) : '', [message, link ?? ''], forzar, () => publicarFacebook(message, link))
      : { ok: false, error: 'Texto vacío' };
  }
  if (ig) {
    const caption = String(ig.caption ?? '').trim().slice(0, 2200);
    const imageUrl = String(ig.imageUrl ?? '');
    resultados.instagram = caption && /^https:\/\//.test(imageUrl)
      ? await publicarUnaVez('instagram', imageUrl, [caption, imageUrl], forzar, () => publicarInstagram(caption, imageUrl))
      : { ok: false, error: 'Instagram necesita texto e imagen pública (https)' };
  }
  return res.status(200).json({ resultados });
}
