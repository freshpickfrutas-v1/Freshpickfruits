// Informe semanal de la campaña: cada lunes, un correo con pedidos, clientes nuevos y que repiten, y qué canal trajo más.
// Lo resume Gemini en lenguaje sencillo. Es texto plano a propósito: se puede pegar tal cual en NotebookLM.
// Se envía con Resend (RESEND_API_KEY y EMAIL_FROM). Destinatarios: INFORME_EMAILS, o EMAIL_TEAM, o freshpickfruits@gmail.com.
// Se guarda en Firestore (informes_semanales/<lunes>) para no enviarlo dos veces.
import { GoogleGenAI } from '@google/genai';
import { adminDb } from './admin.js';
import { sendTeamAlert } from './email.js';
import { CAMPANA, hoyBogota } from './campana.js';

const cop = (n: number) => `$${Math.round(n).toLocaleString('es-CO')}`;
const PAGADOS = ['pago_verificado', 'en_proceso', 'empacado', 'en_ruta', 'entregado', 'cerrado'];

/** "Cómo nos conoció: Instagram · UTM: instagram / social / lanzamiento-2026" → canal y campaña. */
function origen(notes: unknown): { canal: string; campana?: string } {
  const t = String(notes ?? '');
  const como = /Cómo nos conoció:\s*([^·\n]+)/.exec(t)?.[1]?.trim();
  const utm = /UTM:\s*([^\n]+)/.exec(t)?.[1]?.split('/').map(s => s.trim());
  return { canal: como || utm?.[0] || 'Sin dato', campana: utm?.[2] };
}

const clienteDe = (o: any) => String(o.customerEmail || o.customerPhone || o.customerName || '').toLowerCase().replace(/\s+/g, '');

export async function calcularInforme(ahora = new Date()) {
  const db = adminDb();
  const hasta = ahora.toISOString();
  const desde = new Date(ahora.getTime() - 7 * 86_400_000).toISOString();

  const snap = await db.collection('orders').get();
  const todos = snap.docs.map(d => d.data() as any);
  const semana = todos.filter(o => o.createdAt >= desde && o.createdAt < hasta && o.status !== 'cancelado');
  const pagados = semana.filter(o => o.paymentStatus === 'verificado' || PAGADOS.includes(o.status));

  const antes = new Set(todos.filter(o => o.createdAt < desde && o.status !== 'cancelado').map(clienteDe));
  const nuevos = new Set(pagados.map(clienteDe).filter(c => c && !antes.has(c)));
  const repiten = new Set(pagados.map(clienteDe).filter(c => c && antes.has(c)));

  const porCanal: Record<string, { pedidos: number; valor: number }> = {};
  let deCampana = 0;
  for (const o of pagados) {
    const { canal, campana } = origen(o.notes);
    porCanal[canal] ??= { pedidos: 0, valor: 0 };
    porCanal[canal].pedidos++;
    porCanal[canal].valor += Number(o.total) || 0;
    if (campana === CAMPANA.id) deCampana++;
  }

  const ventas = pagados.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const desdeCampana = todos.filter(o => o.createdAt >= `${CAMPANA.inicio}T05:00:00.000Z` && o.status !== 'cancelado'
    && (o.paymentStatus === 'verificado' || PAGADOS.includes(o.status)));
  const antesCampana = new Set(todos.filter(o => o.createdAt < `${CAMPANA.inicio}T05:00:00.000Z`).map(clienteDe));
  const nuevosCampana = new Set(desdeCampana.map(clienteDe).filter(c => c && !antesCampana.has(c)));

  let solicitudesPlan = 0;
  try {
    const subs = await db.collection('subscriptions').where('createdAt', '>=', desde).get();
    solicitudesPlan = subs.size;
  } catch { /* sin colección o sin índice: se omite */ }

  return {
    desde: desde.slice(0, 10), hasta: hasta.slice(0, 10),
    pedidosCreados: semana.length, pedidosPagados: pagados.length, sinPagar: semana.length - pagados.length,
    ventas, ticketPromedio: pagados.length ? ventas / pagados.length : 0,
    clientesNuevos: nuevos.size, clientesQueRepiten: repiten.size, pedidosConEnlaceDeCampana: deCampana,
    porCanal: Object.entries(porCanal).sort((a, b) => b[1].pedidos - a[1].pedidos),
    solicitudesPlan,
    acumuladoCampana: { clientesNuevos: nuevosCampana.size, meta: 40 },
  };
}

async function resumenGemini(datos: unknown): Promise<string> {
  const key = (process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY2)?.trim();
  if (!key) return '';
  const ai = new GoogleGenAI({ apiKey: key });
  const modelos = [process.env.GEMINI_MODELO_TEXTO, 'gemini-3.5-flash', 'gemini-3.5-flash-lite'].filter((m, i, a): m is string => !!m && a.indexOf(m) === i);
  for (const model of modelos) {
    try {
      const r = await ai.models.generateContent({
        model,
        contents: JSON.stringify(datos),
        config: {
          temperature: 0.4,
          systemInstruction: `Eres el analista de marketing de Fresh Pick Fruits (arándanos a domicilio en Bogotá, campaña "${CAMPANA.eslogan}", meta: 40 clientes nuevos con pedido pagado entre el 8 dic 2026 y el 3 ene 2027, sin pauta pagada).
Con los datos de la semana escribe en español sencillo, máximo 120 palabras, sin inventar cifras:
1) cómo vamos frente a la meta, 2) qué canal funcionó mejor, 3) dos acciones concretas para la próxima semana. Si hay pocos datos, dilo.`,
        },
      });
      if (r.text?.trim()) return r.text.trim();
    } catch { /* siguiente modelo */ }
  }
  return '';
}

/** Envía el informe si hoy es lunes (Bogotá) y no se ha enviado esta semana. forzar = enviarlo ya (botón del panel). */
export async function enviarInformeSemanal(ahora = new Date(), forzar = false) {
  const { fecha, dia } = hoyBogota(ahora);
  if (!forzar && dia !== 1) return { estado: 'hoy no es lunes' };
  const ref = adminDb().collection('informes_semanales').doc(fecha);
  if (!forzar && (await ref.get()).exists) return { estado: 'ya se envió el de esta semana' };

  const d = await calcularInforme(ahora);
  const resumen = await resumenGemini(d);
  const lineas = [
    `Semana del ${d.desde} al ${d.hasta}`,
    resumen ? `Resumen: ${resumen}` : '',
    '— Números de la semana —',
    `Pedidos creados: ${d.pedidosCreados} · pagados: ${d.pedidosPagados} · sin pagar: ${d.sinPagar}`,
    `Ventas pagadas: ${cop(d.ventas)} · ticket promedio: ${cop(d.ticketPromedio)}`,
    `Clientes nuevos: ${d.clientesNuevos} · clientes que repiten: ${d.clientesQueRepiten}`,
    `Pedidos que llegaron con enlace de la campaña (${CAMPANA.id}): ${d.pedidosConEnlaceDeCampana}`,
    `Solicitudes de plan mensual: ${d.solicitudesPlan}`,
    '— Pedidos pagados por canal ("¿Cómo nos conociste?" o UTM) —',
    ...(d.porCanal.length ? d.porCanal.map(([c, v]) => `${c}: ${v.pedidos} pedido(s), ${cop(v.valor)}`) : ['Sin pedidos pagados esta semana.']),
    '— Campaña —',
    `Clientes nuevos desde el ${CAMPANA.inicio}: ${d.acumuladoCampana.clientesNuevos} de ${d.acumuladoCampana.meta}`,
    'Tip: copia este correo como nueva fuente en el cuaderno de NotebookLM de la campaña.',
  ].filter(Boolean);

  const destinos = (process.env.INFORME_EMAILS?.trim() || process.env.EMAIL_TEAM?.trim() || 'freshpickfruits@gmail.com').split(',');
  const envio = await sendTeamAlert(`Informe semanal Fresh Pick · ${d.desde} a ${d.hasta}`, lineas, destinos);
  if (envio === 'sent') await ref.set({ ...d, porCanal: Object.fromEntries(d.porCanal), resumen, enviadoEn: new Date().toISOString() });
  return { estado: envio === 'sent' ? 'informe enviado' : 'no enviado: faltan RESEND_API_KEY o EMAIL_FROM en Vercel', datos: d };
}
