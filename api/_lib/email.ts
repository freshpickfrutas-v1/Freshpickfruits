// Correos a clientes y al equipo, con Resend (https://resend.com).
// Es opcional: sin RESEND_API_KEY no envía nada. EMAIL_FROM debe ser un remitente de un dominio verificado en Resend.
// Todos los correos al cliente usan la misma plantilla de marca (logo, colores y eslogan): ver `plantilla()`.
import { billingDocument, billingName } from '../../src/lib/billing.js';
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const cop = (n: number) => `$${Number(n).toLocaleString('es-CO')} COP`;

// ---------------------------------------------------------------------------------------------------------------
// Marca
// ---------------------------------------------------------------------------------------------------------------
const SITIO = 'https://www.freshpickfruits.com';
export const MARCA = {
  nombre: 'Fresh Pick Fruits',
  eslogan: 'Arándanos Premium de Sabor Intenso',
  logo: `${SITIO}/logo-nav.png`,
  morado: '#7B4382',
  oscuro: '#2F183C',
  claro: '#F5ECF9',
  borde: '#EADBEE',
  whatsapp: '+57 317 893 1026',
  whatsappLink: 'https://wa.me/573178931026',
  correo: 'info@freshpickfruits.com',
};

const valido = (to: string) => /^\S+@\S+\.\S+$/.test(to);
const primerNombre = (n: unknown) => esc(String(n ?? '').trim().split(/\s+/)[0] || '');

/** Botón compatible con los clientes de correo (Gmail, Outlook, Apple Mail). */
export function boton(texto: string, url: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0"><tr><td style="border-radius:12px;background:${MARCA.oscuro}">
    <a href="${esc(url)}" style="display:inline-block;padding:13px 26px;font-family:Arial,sans-serif;font-size:15px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:12px">${esc(texto)}</a>
  </td></tr></table>`;
}

/** Recuadro de datos (pedido, plan, entrega). Recibe filas [etiqueta, valor ya escapado]. */
export function recuadro(filas: [string, string][]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${MARCA.claro};border:1px solid ${MARCA.borde};border-radius:12px;margin:16px 0">
    ${filas.map(([k, v]) => `<tr><td style="padding:8px 14px;font-family:Arial,sans-serif;font-size:13px;color:${MARCA.morado};font-weight:bold;width:38%;vertical-align:top">${esc(k)}</td><td style="padding:8px 14px;font-family:Arial,sans-serif;font-size:14px;color:${MARCA.oscuro}">${v}</td></tr>`).join('')}
  </table>`;
}

/**
 * Plantilla de marca: logo arriba, franja con el eslogan, contenido y pie con WhatsApp y sitio.
 * `preheader` es el texto corto que Gmail muestra junto al asunto.
 */
export function plantilla(opts: { titulo: string; preheader: string; cuerpo: string }): string {
  const p = `font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:${MARCA.oscuro}`;
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(opts.titulo)}</title></head>
<body style="margin:0;padding:0;background:#FAF6FB">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(opts.preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF6FB"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border:1px solid ${MARCA.borde};border-radius:18px;overflow:hidden">
      <tr><td align="center" style="padding:26px 24px 14px">
        <a href="${SITIO}"><img src="${MARCA.logo}" width="150" alt="Fresh Pick" style="display:block;width:150px;max-width:150px;height:auto;border:0"></a>
      </td></tr>
      <tr><td align="center" style="background:${MARCA.oscuro};padding:11px 20px;font-family:Arial,sans-serif;font-size:14px;letter-spacing:.5px;color:#ffffff;font-weight:bold">
        🫐 ${esc(MARCA.eslogan)}
      </td></tr>
      <tr><td style="padding:26px 28px 8px;${p}">
        <h1 style="margin:0 0 14px;font-family:Arial,sans-serif;font-size:22px;line-height:1.3;color:${MARCA.oscuro}">${esc(opts.titulo)}</h1>
        ${opts.cuerpo}
      </td></tr>
      <tr><td style="padding:10px 28px 26px;${p}">
        <p style="margin:0">Con cariño desde la finca,<br><strong>El equipo de Fresh Pick</strong></p>
      </td></tr>
      <tr><td style="background:${MARCA.claro};border-top:1px solid ${MARCA.borde};padding:18px 24px;font-family:Arial,sans-serif;font-size:12px;line-height:1.6;color:#6B5A73;text-align:center">
        <strong style="color:${MARCA.morado}">${esc(MARCA.eslogan)}</strong><br>
        Cultivados a más de 2.800 m.s.n.m. en Guasca, Cundinamarca · Entregas en Bogotá D.C., miércoles y jueves<br>
        <a href="${MARCA.whatsappLink}" style="color:${MARCA.morado}">WhatsApp ${MARCA.whatsapp}</a> · <a href="${SITIO}" style="color:${MARCA.morado}">freshpickfruits.com</a> · <a href="mailto:${MARCA.correo}" style="color:${MARCA.morado}">${MARCA.correo}</a>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
}

const parrafo = (html: string) => `<p style="margin:0 0 12px">${html}</p>`;

/** Envía un correo con Resend. Devuelve 'skipped' si falta configuración o el destinatario no es válido.
 *  Todos los correos a clientes van con copia oculta a EMAIL_TEAM (varios separados por coma), si existe. */
async function enviar(opts: { to: string; subject: string; html: string; idempotencia?: string; copiaEquipo?: boolean }): Promise<'sent' | 'skipped'> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = opts.to.trim();
  if (!key || !from || !valido(to)) return 'skipped';
  const bcc = opts.copiaEquipo ? process.env.EMAIL_TEAM?.trim() : undefined;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...(opts.idempotencia ? { 'Idempotency-Key': opts.idempotencia } : {}) },
    body: JSON.stringify({
      from, to, subject: opts.subject, html: opts.html,
      reply_to: process.env.EMAIL_REPLY_TO?.trim() || 'freshpickfruits@gmail.com',
      ...(bcc ? { bcc } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return 'sent';
}

const listaProductos = (order: Record<string, any>) =>
  (order.items ?? []).map((i: any) => `${esc(i.quantityText)} ${esc(i.name)}`).join('<br>') || '—';

// ---------------------------------------------------------------------------------------------------------------
// Pedidos y pagos
// ---------------------------------------------------------------------------------------------------------------

/** Aviso al crear el pedido (antes del pago): resumen, total y cuándo se despacha. */
export async function sendOrderReceived(order: Record<string, any>): Promise<'sent' | 'skipped'> {
  const online = order.paymentMethod === 'tarjeta';
  const cuerpo = [
    parrafo(`Hola ${primerNombre(order.customerName)}, ¡gracias por elegir nuestros arándanos! Tu pedido quedó registrado.`),
    recuadro([
      ['Pedido', `<strong>${esc(order.orderNumber)}</strong>`],
      ['Productos', listaProductos(order)],
      ['Total', `<strong>${esc(cop(Number(order.total)))}</strong> (domicilio incluido)`],
      ['Entrega', esc(order.deliveryDate || 'Miércoles o jueves, 8:00 a.m. a 3:00 p.m.')],
      ['Dirección', esc(order.shippingAddress)],
    ]),
    parrafo(online
      ? 'Si aún no completaste el pago en línea, puedes hacerlo desde <strong>Mi cuenta</strong>. Empezamos a alistar tu pedido cuando se confirme el pago.'
      : 'Te escribiremos por WhatsApp para confirmar el pago por transferencia o Bre-B. Empezamos a alistar tu pedido cuando se confirme.'),
    online ? boton('Ir a Mi cuenta', `${SITIO}/panel`) : boton('Escribirnos por WhatsApp', MARCA.whatsappLink),
    parrafo('Te avisaremos por WhatsApp cuando tu pedido salga a ruta.'),
  ].join('');
  return enviar({
    to: String(order.customerEmail ?? ''), copiaEquipo: true, idempotencia: `pedido-recibido-${order.orderNumber}`,
    subject: `Recibimos tu pedido ${order.orderNumber} 🫐`,
    html: plantilla({ titulo: '¡Recibimos tu pedido!', preheader: `Pedido ${order.orderNumber} por ${cop(Number(order.total))}`, cuerpo }),
  });
}

/** Pago aprobado: pedido confirmado. */
export async function sendPaymentConfirmed(order: Record<string, any>, amount: number): Promise<'sent' | 'skipped'> {
  const cuerpo = [
    parrafo(`Hola ${primerNombre(order.customerName)}, confirmamos tu pago. Ya estamos preparando tus arándanos en la finca.`),
    recuadro([
      ['Pedido', `<strong>${esc(order.orderNumber)}</strong>`],
      ['Pagado', `<strong>${esc(cop(amount))}</strong>`],
      ['Productos', listaProductos(order)],
      ['Entrega', esc(order.deliveryDate || 'Miércoles o jueves, 8:00 a.m. a 3:00 p.m.')],
      ['Dirección', esc(order.shippingAddress)],
    ]),
    parrafo('<strong>Consejo:</strong> guárdalos en la nevera sin lavar y lávalos justo antes de comerlos; así se conservan más días.'),
    boton('Ver mi pedido', `${SITIO}/panel`),
  ].join('');
  return enviar({
    to: String(order.customerEmail ?? ''), copiaEquipo: true,
    subject: `Pago confirmado · Pedido ${order.orderNumber}`,
    html: plantilla({ titulo: '¡Pago confirmado!', preheader: `Tu pedido ${order.orderNumber} está confirmado`, cuerpo }),
  });
}

/** El intento de pago en línea no se logró: qué pasó y cómo reintentar. */
export async function sendPaymentFailed(order: Record<string, any>, paymentId: string): Promise<'sent' | 'skipped'> {
  const cuerpo = [
    parrafo(`Hola ${primerNombre(order.customerName)}, el pago en línea de tu pedido fue rechazado por tu banco o por la pasarela. <strong>No se realizó ningún cobro.</strong>`),
    recuadro([
      ['Pedido', `<strong>${esc(order.orderNumber)}</strong>`],
      ['Valor', esc(cop(Number(order.total)))],
    ]),
    parrafo('Tu pedido sigue registrado. Puedes intentarlo de nuevo con otra tarjeta o medio de pago desde <strong>Mi cuenta</strong>, o pagar por transferencia o Bre-B escribiéndonos por WhatsApp.'),
    boton('Reintentar el pago', `${SITIO}/panel`),
    parrafo(`¿Prefieres transferencia? Escríbenos al <a href="${MARCA.whatsappLink}" style="color:${MARCA.morado}">WhatsApp ${MARCA.whatsapp}</a>. Empezamos a alistar tu pedido cuando se confirme el pago.`),
  ].join('');
  return enviar({
    to: String(order.customerEmail ?? ''), copiaEquipo: true, idempotencia: `pago-rechazado-${paymentId}`,
    subject: `No se pudo confirmar tu pago · Pedido ${order.orderNumber}`,
    html: plantilla({ titulo: 'No pudimos confirmar tu pago', preheader: 'No se hizo ningún cobro. Puedes reintentarlo fácil.', cuerpo }),
  });
}

/** Recordatorio único para un pedido que sigue sin pago después de un día. */
export async function sendPaymentReminder(order: Record<string, any>): Promise<'sent' | 'skipped'> {
  const online = order.paymentMethod === 'tarjeta';
  const cuerpo = [
    parrafo(`Hola ${primerNombre(order.customerName)}, vimos que tu pedido todavía no tiene el pago confirmado. Te lo recordamos para que no te quedes sin tus arándanos.`),
    recuadro([
      ['Pedido', `<strong>${esc(order.orderNumber)}</strong>`],
      ['Productos', listaProductos(order)],
      ['Total', `<strong>${esc(cop(Number(order.total)))}</strong>`],
      ['Entrega', esc(order.deliveryDate || 'Miércoles o jueves, 8:00 a.m. a 3:00 p.m.')],
    ]),
    parrafo(online
      ? 'Puedes completar el pago en línea (tarjeta, PSE o Nequi) desde <strong>Mi cuenta</strong>.'
      : 'Puedes pagar por transferencia o Bre-B y enviarnos el comprobante por WhatsApp.'),
    online ? boton('Completar el pago', `${SITIO}/panel`) : boton('Enviar comprobante por WhatsApp', MARCA.whatsappLink),
    parrafo('Si ya pagaste, ignora este correo: lo confirmaremos muy pronto. Si cambiaste de opinión, respóndenos y lo cancelamos sin problema.'),
  ].join('');
  return enviar({
    to: String(order.customerEmail ?? ''), copiaEquipo: true, idempotencia: `recordatorio-pago-${order.orderNumber}`,
    subject: `Tu pedido ${order.orderNumber} está esperando el pago`,
    html: plantilla({ titulo: 'Tu pedido te está esperando', preheader: 'Falta confirmar el pago de tu pedido', cuerpo }),
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Cuenta y planes mensuales
// ---------------------------------------------------------------------------------------------------------------

/** Bienvenida al crear la cuenta. */
export async function sendWelcome(user: { email: string; displayName?: string; uid: string }): Promise<'sent' | 'skipped'> {
  const cuerpo = [
    parrafo(`Hola ${primerNombre(user.displayName) || ''}, ¡qué alegría tenerte aquí! Tu cuenta en Fresh Pick Fruits ya está lista.`.replace('Hola , ', 'Hola, ')),
    parrafo('Somos una familia que cultiva arándanos a más de 2.800 metros en Guasca, Cundinamarca. Los cosechamos a mano y los llevamos directo a tu puerta en Bogotá, sin intermediarios.'),
    recuadro([
      ['Estuches', '125 g $8.000 · 250 g $15.000 · 500 g $30.000'],
      ['Entregas', 'Miércoles y jueves, 8:00 a.m. a 3:00 p.m., en Bogotá D.C.'],
      ['Domicilio', '$7.000'],
      ['Pago', 'Tarjeta, PSE, Nequi, transferencia o Bre-B'],
    ]),
    parrafo('Desde <strong>Mi cuenta</strong> puedes guardar tus direcciones y datos de facturación, ver tus pedidos y pedir un plan mensual para recibir arándanos cada semana o cada quince días.'),
    boton('Hacer mi primer pedido', `${SITIO}/arandanos-a-domicilio-bogota`),
    parrafo(`¿Dudas? Escríbenos al <a href="${MARCA.whatsappLink}" style="color:${MARCA.morado}">WhatsApp ${MARCA.whatsapp}</a>.`),
  ].join('');
  return enviar({
    to: user.email, copiaEquipo: true, idempotencia: `bienvenida-${user.uid}`,
    subject: 'Te damos la bienvenida a Fresh Pick Fruits 🫐',
    html: plantilla({ titulo: '¡Te damos la bienvenida a Fresh Pick!', preheader: 'Arándanos de la finca, directo a tu puerta en Bogotá', cuerpo }),
  });
}

const filasPlan = (s: Record<string, any>): [string, string][] => [
  ['Plan', `<strong>${esc(s.planTitle)}</strong>`],
  ['Entregas', esc(s.deliveryFrequency || '—')],
  ['Valor mensual', `<strong>${esc(cop(Number(s.priceMonth)))}</strong>`],
  ...(s.shippingAddress ? [['Dirección', esc(s.shippingAddress)] as [string, string]] : []),
];

/** El cliente pidió un plan mensual: recibido, el equipo lo activa. */
export async function sendSubscriptionRequested(s: Record<string, any>, id: string): Promise<'sent' | 'skipped'> {
  const cuerpo = [
    parrafo(`Hola ${primerNombre(s.customerName)}, recibimos tu solicitud de plan mensual. ¡Gracias por confiar en nosotros!`),
    recuadro(filasPlan(s)),
    parrafo('<strong>¿Qué sigue?</strong> Nuestro equipo te escribirá por WhatsApp en horario de atención para confirmar la fecha de la primera entrega y la forma de pago. Cuando el plan quede activo te llegará otro correo.'),
    boton('Ver mi plan', `${SITIO}/panel`),
  ].join('');
  return enviar({
    to: String(s.customerEmail ?? ''), copiaEquipo: true, idempotencia: `plan-solicitado-${id}`,
    subject: `Recibimos tu solicitud: ${s.planTitle}`,
    html: plantilla({ titulo: 'Recibimos tu solicitud de plan', preheader: `${s.planTitle} · ${cop(Number(s.priceMonth))} al mes`, cuerpo }),
  });
}

/** El equipo activó el plan: confirmación con la primera entrega. */
export async function sendSubscriptionActivated(s: Record<string, any>, id: string): Promise<'sent' | 'skipped'> {
  const primera = s.nextDelivery
    ? new Date(`${s.nextDelivery}T12:00:00`).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })
    : 'por confirmar';
  const cuerpo = [
    parrafo(`Hola ${primerNombre(s.customerName)}, ¡tu plan mensual quedó activo! Desde ahora recibirás arándanos frescos de la finca sin tener que pedirlos cada vez.`),
    recuadro([...filasPlan(s), ['Primera entrega', `<strong>${esc(primera)}</strong>, entre 8:00 a.m. y 3:00 p.m.`]]),
    parrafo('Si necesitas pausar o cancelar tu plan, puedes pedirlo desde <strong>Mi cuenta</strong> o escribirnos por WhatsApp.'),
    boton('Ver mi plan', `${SITIO}/panel`),
  ].join('');
  return enviar({
    to: String(s.customerEmail ?? ''), copiaEquipo: true, idempotencia: `plan-activo-${id}-${s.startDate ?? ''}`,
    subject: `¡Tu ${s.planTitle} está activo! 🫐`,
    html: plantilla({ titulo: '¡Tu plan mensual está activo!', preheader: `Primera entrega: ${primera}`, cuerpo }),
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Equipo
// ---------------------------------------------------------------------------------------------------------------

/** Aviso interno para el equipo (pedido nuevo, pago aprobado o rechazado). Va a EMAIL_TEAM (varios separados por coma); sin esa variable usa freshpickfruits@gmail.com. */
export async function sendTeamAlert(subject: string, lines: string[], recipients?: string[]): Promise<'sent' | 'skipped'> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = (recipients ?? (process.env.EMAIL_TEAM?.trim() || 'freshpickfruits@gmail.com').split(',')).map(t => t.trim()).filter(valido);
  if (!key || !from || !to.length) return 'skipped';
  const cuerpo = lines.map(l => `<p style="margin:4px 0">${esc(l)}</p>`).join('') + boton('Abrir el panel', `${SITIO}/admin`);
  const html = plantilla({ titulo: subject, preheader: lines[0] ?? subject, cuerpo });
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject, html }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return 'sent';
}

/** Resumen del pedido para los avisos internos. */
export function orderSummaryLines(order: Record<string, any>): string[] {
  return [
    `Pedido ${order.orderNumber ?? ''} · ${cop(Number(order.total))}`,
    `Cliente: ${order.customerName ?? ''} · ${order.customerPhone ?? ''} · ${order.customerEmail ?? ''}`,
    `Entrega: ${order.deliveryDate ?? 'por definir'} · ${order.shippingAddress ?? ''}`,
    `Forma de pago: ${order.paymentMethod ?? ''}`,
    order.billing?.document
      ? `Factura: ${billingDocument(order.billing)} · ${billingName(order.billing)} · ${order.billing.billingEmail ?? ''}`
      : 'Factura: sin datos',
  ];
}
