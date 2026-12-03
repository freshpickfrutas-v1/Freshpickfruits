// POST /api/orders/recalcular  { orderId }
// Tras crear el pedido, el servidor calcula y guarda el total correcto (precios, límites, envío y comisión).
// POST /api/orders/recalcular  { evento: 'bienvenida' | 'plan_solicitado' | 'plan_activado', id? }
// También envía los correos de cuenta y planes mensuales (ver api/_lib/eventosCliente.ts), para no crear otra función.
import { recalcOrder, OrderError } from '../_lib/orderTotal.js';
import { adminDb } from '../_lib/admin.js';
import { FieldValue } from 'firebase-admin/firestore';
import { notifyCustomer, notifyTeams } from '../_lib/notify.js';
import { EVENTOS, EventoError, procesarEvento, type Evento } from '../_lib/eventosCliente.js';

// Tope por IP (por instancia del servidor): frena abusos simples sin bloquear a un cliente que pide varias veces.
const hits = new Map<string, number[]>();
function demasiadas(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(t => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 20;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  const ip = String(req.headers?.['x-forwarded-for'] ?? '').split(',')[0].trim() || 'desconocida';
  if (demasiadas(ip)) return res.status(429).json({ error: 'Demasiadas solicitudes, intenta en un minuto' });
  const evento = req.body?.evento;
  if (evento !== undefined) {
    if (!EVENTOS.includes(evento)) return res.status(400).json({ error: 'Evento inválido' });
    try {
      return res.status(200).json(await procesarEvento(req, evento as Evento, req.body?.id));
    } catch (err) {
      if (err instanceof EventoError) return res.status(err.status).json({ error: err.message });
      console.error('orders/recalcular: evento', evento, err);
      return res.status(500).json({ error: 'No se pudo enviar el correo' });
    }
  }
  const orderId = typeof req.body?.orderId === 'string' ? req.body.orderId : '';
  if (!/^[A-Za-z0-9]{10,40}$/.test(orderId)) return res.status(400).json({ error: 'Pedido inválido' });
  try {
    const { total } = await recalcOrder(orderId);
    // Correo "pedido recibido": una sola vez por pedido (la marca se guarda antes de enviar para que no se repita).
    try {
      const ref = adminDb().collection('orders').doc(orderId);
      const order = (await ref.get()).data();
      if (order && order.status === 'pendiente' && !order.receivedEmailAt) {
        await ref.update({
          receivedEmailAt: new Date().toISOString(),
          // Primer renglón del registro del pedido: cuándo se creó, por qué medio de pago y por cuánto.
          history: FieldValue.arrayUnion({ status: 'pendiente', at: order.createdAt ?? new Date().toISOString(), by: 'Cliente (web)', note: `Pedido creado · ${order.paymentMethod} · $${Number(total).toLocaleString('es-CO')} COP` }),
        });
        await notifyCustomer(ref, 'pedido_recibido', { ...order, total });
        await notifyTeams(ref, 'pedido_nuevo', { ...order, total });
      }
    } catch (e) {
      console.error('orders/recalcular: correo', e);
    }
    return res.status(200).json({ total });
  } catch (err) {
    if (err instanceof OrderError) return res.status(err.status).json({ error: err.message });
    console.error('orders/recalcular', err);
    return res.status(500).json({ error: 'No se pudo calcular el pedido' });
  }
}
