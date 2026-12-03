// Correos que dispara el navegador después de algo que pasa en Firestore desde el cliente:
//   bienvenida            → al crear la cuenta (lo pide el propio usuario, una sola vez)
//   plan_solicitado       → el cliente pidió un plan mensual (solo el dueño del plan)
//   plan_activado         → el equipo activó el plan (solo personas del equipo)
// Llega por POST /api/orders/recalcular { evento, id? } con "Authorization: Bearer <token de Firebase>",
// para no crear otra función de servidor. Cada correo se marca en Firestore antes de enviarse: nunca sale dos veces.
import { adminDb } from './admin.js';
import { sendSubscriptionActivated, sendSubscriptionRequested, sendWelcome } from './email.js';
import firebaseConfig from '../../firebase-applet-config.json' with { type: 'json' };

export const EVENTOS = ['bienvenida', 'plan_solicitado', 'plan_activado'] as const;
export type Evento = typeof EVENTOS[number];

const STAFF = ['admin', 'finanzas', 'poscosecha', 'contabilidad', 'asistente', 'domiciliario'];

/** Usuario de Firebase detrás del token (o null si el token no es válido). */
async function usuarioDelToken(req: any): Promise<{ uid: string; email: string; emailVerified: boolean; displayName: string } | null> {
  const header = String(req.headers?.authorization ?? '');
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return null;
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${(firebaseConfig as { apiKey: string }).apiKey}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken: token }),
  });
  if (!res.ok) return null;
  const u = (await res.json()).users?.[0];
  return u?.localId ? { uid: u.localId, email: u.email ?? '', emailVerified: !!u.emailVerified, displayName: u.displayName ?? '' } : null;
}

export class EventoError extends Error {
  constructor(message: string, public status = 400) { super(message); }
}

export async function procesarEvento(req: any, evento: Evento, id?: string): Promise<{ estado: string }> {
  const quien = await usuarioDelToken(req);
  if (!quien) throw new EventoError('Sesión no válida', 401);
  const db = adminDb();

  if (evento === 'bienvenida') {
    const ref = db.collection('users').doc(quien.uid);
    const ok = await db.runTransaction(async t => {
      const snap = await t.get(ref);
      const u = snap.data();
      if (!snap.exists || u?.welcomeEmailAt) return false;
      // Solo cuentas nuevas (creadas hace menos de 2 días): los clientes que ya existían no reciben la bienvenida al volver a entrar.
      if (!u?.createdAt || Date.now() - Date.parse(u.createdAt) > 2 * 86_400_000) return false;
      t.update(ref, { welcomeEmailAt: new Date().toISOString() });
      return true;
    });
    if (!ok) return { estado: 'ya enviado' };
    const r = await sendWelcome({ email: quien.email, displayName: quien.displayName, uid: quien.uid });
    return { estado: r === 'sent' ? 'enviado' : 'sin configurar' };
  }

  if (typeof id !== 'string' || !/^[A-Za-z0-9]{10,40}$/.test(id)) throw new EventoError('Plan inválido');
  const ref = db.collection('subscriptions').doc(id);
  const campo = evento === 'plan_solicitado' ? 'requestEmailAt' : 'activatedEmailAt';

  if (evento === 'plan_activado') {
    const perfil = await db.collection('users').doc(quien.uid).get();
    if (!STAFF.includes(String(perfil.data()?.role ?? ''))) throw new EventoError('Solo el equipo', 403);
  }

  const sub = await db.runTransaction(async t => {
    const snap = await t.get(ref);
    if (!snap.exists) throw new EventoError('Plan no encontrado', 404);
    const s = snap.data() as Record<string, any>;
    if (evento === 'plan_solicitado' && s.userId !== quien.uid) throw new EventoError('No es tu plan', 403);
    if (evento === 'plan_solicitado' && s.status !== 'solicitada') return null;
    if (evento === 'plan_activado' && s.status !== 'activa') return null;
    // Una reactivación con otra fecha de inicio vuelve a avisar; la misma activación, no.
    const marca = evento === 'plan_activado' ? String(s.startDate ?? 'x') : 'x';
    if (s[campo] === marca || (evento === 'plan_solicitado' && s[campo])) return null;
    t.update(ref, { [campo]: evento === 'plan_activado' ? marca : new Date().toISOString() });
    return s;
  });
  if (!sub) return { estado: 'ya enviado o no aplica' };
  const r = evento === 'plan_solicitado' ? await sendSubscriptionRequested(sub, id) : await sendSubscriptionActivated(sub, id);
  return { estado: r === 'sent' ? 'enviado' : 'sin configurar' };
}
