// Recordatorio de pago: una vez al día (con la tarea del video diario) busca pedidos que siguen sin pago
// entre 24 y 72 horas después de creados y le envía al cliente UN solo recordatorio por correo.
// La marca paymentReminderAt se guarda antes de enviar, así nunca sale dos veces.
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from './admin.js';
import { sendPaymentReminder } from './email.js';

export async function enviarRecordatoriosDePago(ahora = new Date(), max = 20) {
  const db = adminDb();
  const desde = new Date(ahora.getTime() - 72 * 3_600_000).toISOString();
  const hasta = new Date(ahora.getTime() - 24 * 3_600_000).toISOString();
  const snap = await db.collection('orders').where('status', '==', 'pendiente').get();
  const candidatos = snap.docs.filter(d => {
    const o = d.data();
    return o.paymentStatus !== 'verificado' && !o.paymentReminderAt && o.createdAt >= desde && o.createdAt <= hasta
      && /^\S+@\S+\.\S+$/.test(String(o.customerEmail ?? ''));
  }).slice(0, max);

  const enviados: string[] = [];
  const errores: string[] = [];
  for (const d of candidatos) {
    const o = d.data();
    try {
      await d.ref.update({ paymentReminderAt: ahora.toISOString() });
      const r = await sendPaymentReminder(o);
      if (r === 'skipped') { await d.ref.update({ paymentReminderAt: FieldValue.delete() }); return { estado: 'sin configurar: faltan RESEND_API_KEY o EMAIL_FROM' }; }
      await d.ref.update({ notifications: FieldValue.arrayUnion({ channel: 'correo', kind: 'recordatorio_pago', to: o.customerEmail, at: ahora.toISOString(), ok: true }) });
      enviados.push(String(o.orderNumber ?? d.id));
    } catch (e: any) {
      errores.push(`${o.orderNumber ?? d.id}: ${String(e?.message ?? e).slice(0, 100)}`);
    }
  }
  return { enviados, errores };
}
