// Pide al servidor el correo de un evento de la cuenta (bienvenida, plan solicitado, plan activado).
// No bloquea ni muestra errores al usuario: si el correo falla, la acción ya quedó hecha.
import { auth } from './firebase';

export type EmailEvent = 'bienvenida' | 'plan_solicitado' | 'plan_activado';

export function sendEmailEvent(evento: EmailEvent, id?: string): void {
  void (async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      if (!token) return;
      await fetch('/api/orders/recalcular', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ evento, ...(id ? { id } : {}) }),
      });
    } catch (err) {
      console.warn('No se pudo pedir el correo', evento, err);
    }
  })();
}
