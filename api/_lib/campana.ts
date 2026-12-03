// Campaña de lanzamiento "Arándanos Premium de Sabor Intenso" (plan en docs/CAMPANA-LANZAMIENTO.md).
// Cada día de la campaña, Gemini escribe UNA publicación según el calendario (público del día y fecha límite vigente)
// y la deja como borrador en Admin → Redes. Nada se publica sin aprobarlo ahí.
// Fotos: solo fotos REALES de la finca, listadas en public/campana/fotos.json. Sin foto, el borrador sale solo para Facebook.
import { adminDb } from './admin.js';
import { SITIO, conUtm, generarPiezas, ajustarX, quitarEnlaces, type Piezas } from './social.js';
import { REGLA_VOCABULARIO } from '../../src/lib/vocabulario.mjs';
import { earliestDeliveryDate, formatDeliveryDay, isClosedDate } from '../../src/lib/pricing.js';

export const CAMPANA = {
  id: 'lanzamiento-2026',
  eslogan: 'Arándanos Premium de Sabor Intenso',
  inicio: '2026-12-08',
  fin: '2027-01-03',
  landing: `${SITIO}/arandanos-a-domicilio-bogota`,
  whatsapp: '+57 317 893 1026',
};

type Publico = { clave: string; nombre: string; temaFoto: string[]; enfoque: string };

/** Público y tema de cada día de la semana (0 = domingo). */
const PUBLICO_POR_DIA: Record<number, Publico> = {
  1: { clave: 'familias', nombre: 'Familias con niños', temaFoto: ['lonchera', 'recetas', 'estuches'],
    enfoque: 'Mamás y papás en Bogotá. "La merienda que los niños sí se comen": lonchera, desayuno, merienda. Arándanos dulces, sin pelar ni picar. Si mencionas niños pequeños (menores de 4 años), di que se sirven cortados por la mitad.' },
  2: { clave: 'adultos-mayores', nombre: 'Adultos mayores y sus hijos', temaFoto: ['entrega', 'estuches', 'finca'],
    enfoque: 'Personas de 60+ y los hijos que les compran. "Fruta fresca de la finca, sin salir de casa". Pedido fácil por WhatsApp o llamada; entrega a la puerta miércoles o jueves de 8:00 a.m. a 3:00 p.m.; quien paga puede pedir para la dirección de sus papás. Frases cortas y claras, sin jerga. Menciona el WhatsApp.' },
  3: { clave: 'frescura', nombre: 'Frescura de la finca', temaFoto: ['cosecha', 'finca'],
    enfoque: 'Todos. Cosechados a mano en Guasca a más de 2.800 m.s.n.m., de la planta a tu puerta en pocos días. Directo del productor, sin intermediarios.' },
  4: { clave: 'como-pedir', nombre: 'Cómo pedir', temaFoto: ['estuches', 'empaque'],
    enfoque: 'Todos. Pedir es fácil: elige tu estuche (125 g, 250 g o 500 g; mínimo 500 g en total), elige la fecha y paga con tarjeta, PSE, Nequi o transferencia. Entrega miércoles o jueves en Bogotá.' },
  5: { clave: 'regalos', nombre: 'Regalos y detalles', temaFoto: ['canasta', 'estuches'],
    enfoque: 'Quien regala: detalle saludable y local, canasta artesanal de fique con arándanos, miel y mermelada. Incluye a hijos y nietos que regalan a los abuelos.' },
  6: { clave: 'recetas', nombre: 'Ideas para comerlos', temaFoto: ['recetas', 'lonchera'],
    enfoque: 'Familias y todos. Ideas sencillas: con avena, yogur, en smoothie, en la lonchera o solos como merienda. Invita a ver las recetas en el sitio.' },
  0: { clave: 'recordatorio', nombre: 'Recordatorio de fecha', temaFoto: ['finca', 'cosecha', 'estuches'],
    enfoque: 'Todos. Recordatorio claro de la fecha límite de la semana y de cuándo llega si pide hoy.' },
};

/** Etapa de la campaña según la fecha (Bogotá). */
function etapa(hoy: string): { nombre: string; mensaje: string } {
  if (hoy <= '2026-12-15') return { nombre: 'Ya llegamos (Navidad)', mensaje: 'Lanzamiento: ya se puede pedir en línea. Para recibir antes de Navidad hay que pedir a más tardar el martes 15 de diciembre (se entrega el miércoles 23).' };
  if (hoy <= '2026-12-22') return { nombre: 'Para cerrar el año', mensaje: 'Ya no alcanza para Navidad. Pidiendo a más tardar el martes 22 de diciembre se entrega el miércoles 30 de diciembre, para fin de año. No menciones entregas el 24, 25 ni 31.' };
  return { nombre: 'Año nuevo, buenos hábitos', mensaje: 'Empieza enero con fruta de la finca: las entregas se reanudan el miércoles 6 de enero. Puedes mencionar los planes mensuales (/planes-mensuales) para quien quiere arándanos cada semana.' };
}

/** Fecha de hoy en Bogotá (YYYY-MM-DD) y día de la semana. */
export function hoyBogota(ahora = new Date()): { fecha: string; dia: number } {
  const fecha = ahora.toLocaleDateString('en-CA', { timeZone: 'America/Bogota' });
  return { fecha, dia: new Date(fecha + 'T12:00:00Z').getUTCDay() };
}

export const campanaActiva = (fecha: string) => fecha >= CAMPANA.inicio && fecha <= CAMPANA.fin;

const PROMPT_CAMPANA = (p: Publico, e: { nombre: string; mensaje: string }, siPidesHoy: string) => `Eres el copywriter senior de Fresh Pick Fruits. Español de Colombia.
Estamos en la campaña de lanzamiento de la tienda en línea. ESLOGAN OBLIGATORIO (tal cual, una vez en cada red): "${CAMPANA.eslogan}".
Marca: arándanos de alta montaña cosechados a mano en la Vereda Santa Bárbara, Guasca (Cundinamarca), a más de 2.800 m.s.n.m. Venta directa del productor con entrega a domicilio solo en Bogotá D.C., miércoles y jueves de 8:00 a.m. a 3:00 p.m. Domicilio $7.000. Precios: 125 g $8.000, 250 g $15.000, 500 g $30.000. Pedido mínimo 500 g. WhatsApp ${CAMPANA.whatsapp}.
Tono: cercano, optimista, sensorial. Nunca corporativo. Máximo 2-3 emojis por pieza.
${REGLA_VOCABULARIO}

Etapa de la campaña: ${e.nombre}. ${e.mensaje}
Si alguien pide hoy, la primera entrega posible es el ${siPidesHoy}.
Público de hoy: ${p.nombre}. ${p.enfoque}

PROHIBIDO (publicidad engañosa o riesgo legal): decir "orgánico", "sin pesticidas" o "sin químicos"; cualquier promesa de salud o efecto médico ("previene", "cura", "mejora la memoria", "controla el azúcar", "fortalece", "antienvejecimiento"); inventar descuentos, envío gratis, testimonios o cifras; mencionar otras ciudades. Sí se puede decir: "sin ceras artificiales", "polinización natural", certificación GLOBALG.A.P.

Devuelve ÚNICAMENTE un JSON: { "instagram": { "copy": "...", "hashtags": ["#tag"] }, "facebook": { "copy": "..." }, "x": { "copy": "..." } }
- Instagram: gancho en las 1-2 primeras líneas, el eslogan, la fecha límite si aplica y cierre "Pide con el enlace del perfil". Sin URL. 600-1200 caracteres con saltos de línea. 8-12 hashtags, siempre #FreshPickFruits #ArandanosBogota.
- Facebook: conversacional, 300-600 caracteres, con el eslogan y la fecha límite si aplica. Sin URL (se añade aparte).
- X: MÁXIMO 150 caracteres con 2 hashtags. Sin URL.`;

export interface Foto { archivo: string; tema: string; descripcion?: string }

async function fotosCampana(): Promise<Foto[]> {
  try {
    const r = await fetch(`${SITIO}/campana/fotos.json`, { headers: { 'Cache-Control': 'no-cache' } });
    const lista = r.ok ? await r.json() : [];
    return Array.isArray(lista) ? lista.filter((f: any) => typeof f?.archivo === 'string' && /\.jpe?g$/i.test(f.archivo)) : [];
  } catch { return []; }
}

/** Elige una foto del tema del día, rotando para no repetir la misma foto días seguidos. */
function elegirFoto(fotos: Foto[], temas: string[], fecha: string): Foto | undefined {
  const delTema = fotos.filter(f => temas.includes(f.tema));
  const lista = delTema.length ? delTema : fotos;
  if (!lista.length) return undefined;
  const n = Math.round((Date.parse(fecha) - Date.parse(CAMPANA.inicio)) / 86_400_000);
  return lista[((n % lista.length) + lista.length) % lista.length];
}

/**
 * Prepara el borrador de campaña del día (uno por fecha; repetir la llamada no duplica).
 * No publica nada. Fuera de las fechas de la campaña y en días de cierre no hace nada.
 */
export async function crearBorradorCampana(ahora = new Date(), forzar = false) {
  const { fecha, dia } = hoyBogota(ahora);
  if (!campanaActiva(fecha)) return { estado: `fuera de la campaña (${CAMPANA.inicio} a ${CAMPANA.fin})` };
  if (isClosedDate(fecha)) return { estado: `día de cierre (${fecha}): no se prepara publicación` };

  const id = `campana_${fecha}`;
  const ref = adminDb().collection('social_queue').doc(id);
  const previo = await ref.get();
  if (previo.exists && !(forzar && previo.data()?.status === 'rechazado')) return { estado: 'ya existe el borrador de hoy', id };

  const publico = PUBLICO_POR_DIA[dia];
  const e = etapa(fecha);
  const siPidesHoy = formatDeliveryDay(earliestDeliveryDate(new Date(fecha + 'T12:00:00')));
  const foto = elegirFoto(await fotosCampana(), publico.temaFoto, fecha);

  const titulo = `Campaña · ${publico.nombre} · ${e.nombre}`;
  const pieces: Piezas = await generarPiezas(
    { tipo: 'campana', title: titulo, excerpt: foto?.descripcion ? `La foto muestra: ${foto.descripcion}` : undefined, url: CAMPANA.landing },
    PROMPT_CAMPANA(publico, e, siPidesHoy),
  );
  pieces.x.copy = ajustarX(quitarEnlaces(pieces.x.copy));

  await ref.set({
    tipo: 'campana', slug: `${CAMPANA.id}-${publico.clave}`, title: titulo, publico: publico.nombre, etapa: e.nombre,
    url: conUtm(CAMPANA.landing, 'facebook', CAMPANA.id),
    imageUrl: foto ? `${SITIO}${foto.archivo.startsWith('/') ? '' : '/'}${foto.archivo}` : '',
    pieces, status: 'pendiente', resultados: {}, createdAt: new Date().toISOString(),
  });
  return { estado: 'borrador creado', id, publico: publico.nombre, foto: foto?.archivo ?? 'sin foto: solo Facebook' };
}

/** Línea que se agrega al video diario de Instinct mientras dura la campaña. */
export function cierreCampana(fecha: string): string {
  return campanaActiva(fecha) ? `🫐 ${CAMPANA.eslogan}. Pide en freshpickfruits.com (entregas en Bogotá).` : '';
}
