import React, { useMemo, useState } from 'react';
import {
  LayoutGrid, Table2, X, Plus, Loader2, AlertCircle, FileText, MessageCircle,
  CheckCircle2, Clock, Phone, MapPin, Trash2, Lock, ExternalLink, CalendarClock, CreditCard
} from 'lucide-react';
import { FirestoreOrder, FirestoreOrderItem, BillingData, DocType, ROLE_LABELS, UserRole } from '../types';
import { BOGOTA_DC, DOC_TYPES, TAX_REGIMES, TAX_RESPONSIBILITIES, billingErrors, billingLines } from '../lib/billing';
import { applyOrderAction, createOrder, OrderActionKey } from '../lib/firestore';
import { mapsLink } from '../lib/maps';
import {
  STAGES, CANCELLED, stageOf, normalizeStatus, actionsFor, canDo, isMine,
  billingLabel, invoiceLabel, messageFor, whatsappLink, FlowAction,
  PAYMENT_METHODS, paymentMethodLabel, suggestDispatchDate, isDeliveryDay
} from '../lib/orderFlow';

const money = (n: number) => `$${(n || 0).toLocaleString('es-CO')}`;
const when = (iso: string) => (iso ? new Date(iso).toLocaleString('es-CO', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '');
const shortDay = (iso?: string) => (iso ? new Date(iso.length === 10 ? iso + 'T12:00:00' : iso).toLocaleDateString('es-CO', { weekday: 'short', day: '2-digit', month: 'short' }) : '—');
/** ISO date-time → value for <input type="datetime-local"> in the viewer's own time zone. */
const toLocalInput = (iso?: string) => {
  const d = iso ? new Date(iso) : new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const itemsText = (o: FirestoreOrder) => o.items?.map(i => `${i.quantityText} ${i.name}`).join(', ') || 'Pedido personalizado';

const Badge: React.FC<{ tone: string; children: React.ReactNode }> = ({ tone, children }) => (
  <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${tone}`}>{children}</span>
);

const PaymentBadge: React.FC<{ order: FirestoreOrder }> = ({ order }) =>
  order.paymentStatus === 'verificado'
    ? <Badge tone="bg-emerald-100 text-emerald-800"><CheckCircle2 className="w-3 h-3" /> Pago verificado{order.payment?.method ? ` · ${paymentMethodLabel(order.payment.method)}` : ''}</Badge>
    : order.history?.some(h => h.status === 'pago_rechazado')
      ? <Badge tone="bg-red-100 text-red-800"><AlertCircle className="w-3 h-3" /> Pago rechazado · pendiente</Badge>
      : <Badge tone="bg-amber-100 text-amber-800"><Clock className="w-3 h-3" /> Pago pendiente</Badge>;

const InvoiceBadge: React.FC<{ order: FirestoreOrder }> = ({ order }) =>
  order.invoiceStatus === 'emitida'
    ? <Badge tone="bg-emerald-100 text-emerald-800"><FileText className="w-3 h-3" /> {invoiceLabel(order)}</Badge>
    : <Badge tone="bg-stone-100 text-stone-600"><FileText className="w-3 h-3" /> {invoiceLabel(order)}</Badge>;

type Origin = 'cuenta' | 'invitado' | 'manual';

/** Where the order came from: a signed-in customer, a guest on the web, or a manual order taken by the team. */
const originOf = (o: FirestoreOrder): Origin => (o.paymentMethod === 'manual' ? 'manual' : o.userId ? 'cuenta' : 'invitado');

const ORIGIN_LABEL: Record<Origin, { text: string; tone: string }> = {
  cuenta: { text: 'Web · con cuenta', tone: 'bg-[#F5ECF9] text-[#2F183C] border border-[#DFCEE6]' },
  invitado: { text: 'Web · invitado', tone: 'bg-orange-50 text-orange-800 border border-orange-200' },
  manual: { text: 'Manual (WhatsApp/correo)', tone: 'bg-sky-50 text-sky-800 border border-sky-200' },
};

const OriginBadge: React.FC<{ order: FirestoreOrder }> = ({ order }) => {
  const o = ORIGIN_LABEL[originOf(order)];
  return <Badge tone={o.tone}>{o.text}</Badge>;
};

// ---------- Order card (Kanban) ----------
const OrderCard: React.FC<{ order: FirestoreOrder; mine: boolean; onOpen: () => void }> = ({ order, mine, onOpen }) => (
  <button
    onClick={onOpen}
    className={`w-full text-left bg-white rounded-xl border p-3 shadow-xs hover:shadow-md transition-shadow space-y-1.5 ${mine ? 'border-[#DDA83A] ring-2 ring-[#DDA83A]/40' : 'border-[#EADBEE]'}`}
  >
    <div className="flex items-center justify-between gap-2">
      <span className="font-bold text-sm text-[#2F183C]">{order.orderNumber}</span>
      <span className="text-sm font-black text-[#2F183C]">{money(order.total)}</span>
    </div>
    <p className="text-xs font-semibold text-stone-800 truncate">{order.customerName}</p>
    <p className="text-xs text-stone-500 truncate">{order.customerPhone}</p>
    <p className="text-xs text-stone-400">{when(order.createdAt)}</p>
    <p className="text-xs text-stone-600 line-clamp-2">{itemsText(order)}</p>
    <div className="flex flex-wrap gap-1 pt-1">
      <PaymentBadge order={order} />
      <InvoiceBadge order={order} />
      <OriginBadge order={order} />
    </div>
    {order.dispatchDate && (
      <p className="text-xs font-semibold text-[#7B4382] flex items-center gap-1"><CalendarClock className="w-3 h-3" /> Despacho: {shortDay(order.dispatchDate)}</p>
    )}
    {mine && <p className="text-xs font-bold text-[#C59328]">● Te toca a ti</p>}
  </button>
);

// ---------- Detail modal ----------
const OrderModal: React.FC<{
  order: FirestoreOrder; orders: FirestoreOrder[]; role: UserRole | null; by: string; onClose: () => void;
}> = ({ order, orders, role, by, onClose }) => {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [invNumber, setInvNumber] = useState(order.invoiceNumber ?? '');
  const [invUrl, setInvUrl] = useState(order.invoiceUrl ?? '');
  const [showInvoice, setShowInvoice] = useState(false);
  const [panel, setPanel] = useState<null | 'pago' | 'despacho'>(null);
  const [pay, setPay] = useState({
    reference: order.payment?.reference ?? order.orderNumber,
    transactionId: order.payment?.transactionId ?? '',
    method: order.payment?.method ?? '',
    amount: String(order.payment?.amount ?? order.total ?? ''),
    approvedAt: toLocalInput(order.payment?.approvedAt),
  });
  const [disp, setDisp] = useState(order.dispatchDate ?? suggestDispatchDate(order));

  const stage = stageOf(order);
  const actions = actionsFor(order);
  const msg = messageFor(order);

  const duplicate = pay.transactionId.trim()
    ? orders.find(o => o.id !== order.id && o.payment?.transactionId === pay.transactionId.trim())
    : undefined;
  const amountDiffers = Number(pay.amount) > 0 && Number(pay.amount) !== order.total;

  const run = async (a: FlowAction) => {
    if ((a.key === 'confirmar_pago' || a.key === 'editar_pago') && panel !== 'pago') { setPanel('pago'); setError(''); return; }
    if (a.key === 'fecha_despacho' && panel !== 'despacho') { setPanel('despacho'); setError(''); return; }
    if (a.key === 'registrar_factura' && !showInvoice) { setShowInvoice(true); return; }
    if (a.key === 'cancelar' && !window.confirm('¿Cancelar este pedido?')) return;
    if (a.key === 'confirmar_pago' && duplicate && !window.confirm(`El ID de transacción ya está en el pedido ${duplicate.orderNumber}. ¿Seguir de todos modos?`)) return;
    setBusy(a.key); setError('');
    try {
      await applyOrderAction(order, a.key as OrderActionKey, by, {
        invoice: { number: invNumber, url: invUrl },
        payment: { reference: pay.reference, transactionId: pay.transactionId, method: pay.method, amount: Number(pay.amount), approvedAt: pay.approvedAt },
        dispatchDate: disp || undefined,
      });
      setShowInvoice(false);
      setPanel(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el cambio.');
    } finally { setBusy(null); }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div className="bg-white w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-[#EADBEE] px-5 py-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black text-[#2F183C]">{order.orderNumber}</h2>
            <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded-full ${stage.tone}`}>
              {stage.step ? `${stage.step}. ` : ''}{stage.label}
            </span>
            <p className="mt-1 text-xs text-stone-500">Creado: {when(order.createdAt) || '—'}{order.payment?.approvedAt ? ` · Pagado: ${when(order.payment.approvedAt)}` : ' · Sin pago registrado'}</p>
          </div>
          <button onClick={onClose} aria-label="Cerrar" className="p-2 rounded-lg hover:bg-stone-100"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-5 space-y-5 text-sm">
          <section className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="font-bold text-[#2F183C]">{order.customerName}</p>
              <p className="flex items-center gap-1.5 text-stone-600"><Phone className="w-3.5 h-3.5" /> {order.customerPhone}</p>
              {order.customerEmail && <p className="text-stone-600">{order.customerEmail}</p>}
              <p className="flex items-start gap-1.5 text-stone-600"><MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" /> {order.shippingAddress}{order.shippingComplement ? ` · ${order.shippingComplement}` : ''}, {order.shippingCity}</p>
              <a
                href={order.shippingMapsUrl || mapsLink({ lat: order.shippingLat, lng: order.shippingLng, address: order.shippingAddress })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#7B4382] underline"
              >
                Abrir en Google Maps (domiciliario) <ExternalLink className="w-3 h-3" />
              </a>
              {order.deliveryDate && <p className="text-stone-600">Entrega: {order.deliveryDate}</p>}
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7B4382]">Facturación</p>
              <p className="text-stone-800 font-semibold">{billingLabel(order)}</p>
              {order.billing && (
                <>
                  <ul className="text-xs text-stone-600 space-y-0.5">
                    {billingLines(order.billing).map(l => <li key={l}>{l}</li>)}
                  </ul>
                  {Object.keys(billingErrors(order.billing)).length > 0 && (
                    <p className="text-xs font-semibold text-amber-700">Faltan datos para la factura: {Object.values(billingErrors(order.billing)).join(' ')}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => navigator.clipboard?.writeText(billingLines(order.billing!).join('\n'))}
                    className="text-xs font-bold text-[#7B4382] underline"
                  >Copiar datos para la factura</button>
                </>
              )}
              <div className="flex flex-wrap gap-1"><PaymentBadge order={order} /><InvoiceBadge order={order} /><OriginBadge order={order} /></div>
              {order.invoiceUrl && <a href={order.invoiceUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[#7B4382] underline">Ver factura</a>}
            </div>
          </section>

          <section>
            <p className="text-xs font-bold uppercase tracking-wider text-[#7B4382] mb-1.5">Productos</p>
            <ul className="divide-y divide-stone-100 border border-stone-100 rounded-xl">
              {order.items?.map((i, idx) => (
                <li key={idx} className="px-3 py-2 flex justify-between gap-3">
                  <span>{i.name} · <span className="text-stone-500">{i.quantityText}</span></span>
                  <span className="font-semibold">{money(i.price)}</span>
                </li>
              ))}
              <li className="px-3 py-2 flex justify-between font-black text-[#2F183C]"><span>Total</span><span>{money(order.total)}</span></li>
            </ul>
            {order.notes && <p className="text-xs text-stone-500 mt-2">Notas: {order.notes}</p>}
          </section>

          <section className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#EADBEE] p-3 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7B4382] flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5" /> Pago</p>
              {order.payment ? (
                <dl className="text-xs text-stone-700 space-y-0.5">
                  <div className="flex justify-between gap-2"><dt className="text-stone-500">Método</dt><dd className="font-semibold">{paymentMethodLabel(order.payment.method)}{order.payment.source === 'wompi' ? ' (Wompi)' : order.payment.source === 'bold' ? ' (Bold)' : ''}</dd></div>
                  <div className="flex justify-between gap-2"><dt className="text-stone-500">Referencia</dt><dd className="font-semibold break-all text-right">{order.payment.reference}</dd></div>
                  <div className="flex justify-between gap-2"><dt className="text-stone-500">ID de transacción</dt><dd className="font-semibold break-all text-right">{order.payment.transactionId}</dd></div>
                  <div className="flex justify-between gap-2"><dt className="text-stone-500">Valor cobrado</dt><dd className="font-semibold">{money(order.payment.amount)}</dd></div>
                  <div className="flex justify-between gap-2"><dt className="text-stone-500">Aprobado</dt><dd className="font-semibold">{when(order.payment.approvedAt)}</dd></div>
                  <div className="flex justify-between gap-2"><dt className="text-stone-500">Fecha de entrega</dt><dd className="font-semibold">{shortDay(order.deliveryDate)}</dd></div>
                  {order.payment.amount !== order.total && <p className="text-amber-700 pt-1">El valor cobrado no coincide con el total del pedido ({money(order.total)}).</p>}
                </dl>
              ) : (
                <p className="text-xs text-stone-500">Aún sin registrar. Se llena al confirmar el pago.</p>
              )}
            </div>
            <div className="rounded-xl border border-[#EADBEE] p-3 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7B4382] flex items-center gap-1.5"><CalendarClock className="w-3.5 h-3.5" /> Despacho</p>
              <dl className="text-xs text-stone-700 space-y-0.5">
                <div className="flex justify-between gap-2"><dt className="text-stone-500">Entrega pedida</dt><dd className="font-semibold">{shortDay(order.deliveryDate)}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-stone-500">Despacho programado</dt><dd className="font-semibold">{shortDay(order.dispatchDate)}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-stone-500">Salió a ruta</dt><dd className="font-semibold">{order.dispatchedAt ? when(order.dispatchedAt) : '—'}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-stone-500">Entregado</dt><dd className="font-semibold">{order.deliveredAt ? when(order.deliveredAt) : '—'}</dd></div>
              </dl>
            </div>
          </section>

          {actions.length > 0 && (
            <section className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7B4382]">Siguiente paso · responsable: {stage.ownerLabel}</p>
              {showInvoice && canDo(role, { key: '', label: '', roles: ['contabilidad'] }) && (
                <div className="grid sm:grid-cols-2 gap-2 bg-[#FAF7F0] border border-[#EADBEE] rounded-xl p-3">
                  <input value={invNumber} onChange={e => setInvNumber(e.target.value)} placeholder="N° de factura (World Office)" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                  <input value={invUrl} onChange={e => setInvUrl(e.target.value)} placeholder="Enlace al PDF (opcional)" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                </div>
              )}
              {panel === 'pago' && canDo(role, { key: '', label: '', roles: ['finanzas'] }) && (
                <div className="space-y-2 bg-[#FAF7F0] border border-[#EADBEE] rounded-xl p-3">
                  <p className="text-xs font-bold text-[#2F183C]">Datos del pago</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    <label className="text-xs text-stone-500">Método de pago
                      <select value={pay.method} onChange={e => setPay({ ...pay, method: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white text-stone-800">
                        <option value="">Elige uno</option>
                        {PAYMENT_METHODS.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
                      </select>
                    </label>
                    <label className="text-xs text-stone-500">Valor cobrado (COP)
                      <input type="number" min={0} value={pay.amount} onChange={e => setPay({ ...pay, amount: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2 text-sm text-stone-800" />
                    </label>
                    <label className="text-xs text-stone-500">Referencia
                      <input value={pay.reference} onChange={e => setPay({ ...pay, reference: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2 text-sm text-stone-800" />
                    </label>
                    <label className="text-xs text-stone-500">ID de transacción / N° de comprobante
                      <input value={pay.transactionId} onChange={e => setPay({ ...pay, transactionId: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2 text-sm text-stone-800" />
                    </label>
                    <label className="text-xs text-stone-500 sm:col-span-2">Fecha y hora de aprobación
                      <input type="datetime-local" value={pay.approvedAt} onChange={e => setPay({ ...pay, approvedAt: e.target.value })} className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2 text-sm text-stone-800" />
                    </label>
                  </div>
                  {amountDiffers && <p className="text-xs text-amber-700">El valor no coincide con el total del pedido ({money(order.total)}). Verifica el comprobante.</p>}
                  {duplicate && <p className="text-xs text-red-700">Ese ID de transacción ya está registrado en el pedido {duplicate.orderNumber}.</p>}
                </div>
              )}
              {panel === 'despacho' && (
                <div className="space-y-1 bg-[#FAF7F0] border border-[#EADBEE] rounded-xl p-3">
                  <label className="text-xs text-stone-500 block">Fecha de despacho
                    <input type="date" value={disp} onChange={e => setDisp(e.target.value)} className="mt-1 block border border-stone-300 rounded-lg px-3 py-2 text-sm text-stone-800" />
                  </label>
                  {disp && !isDeliveryDay(disp) && <p className="text-xs text-amber-700">Las entregas son los miércoles y jueves. Revisa que esta fecha sea la correcta.</p>}
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                {actions.map(a => {
                  const allowed = canDo(role, a);
                  const disabled = !allowed || !!a.blocked || busy !== null;
                  const danger = a.key === 'cancelar';
                  return (
                    <button
                      key={a.key}
                      onClick={() => run(a)}
                      disabled={disabled}
                      title={!allowed ? `Solo ${a.roles.map(r => ROLE_LABELS[r]).join(' / ')} o administrador` : a.blocked}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold disabled:opacity-45 disabled:cursor-not-allowed ${danger ? 'bg-white text-red-700 border border-red-200' : 'bg-[#2F183C] text-white'}`}
                    >
                      {busy === a.key ? <Loader2 className="w-4 h-4 animate-spin" /> : (!allowed || a.blocked) ? <Lock className="w-3.5 h-3.5" /> : null}
                      {showInvoice && a.key === 'registrar_factura' ? 'Guardar factura' : panel === 'pago' && (a.key === 'confirmar_pago' || a.key === 'editar_pago') ? 'Guardar pago' : panel === 'despacho' && a.key === 'fecha_despacho' ? 'Guardar fecha' : a.label}
                    </button>
                  );
                })}
              </div>
              {actions.some(a => a.blocked) && <p className="text-xs text-amber-700">{actions.find(a => a.blocked)?.blocked}</p>}
              {error && <p className="text-xs bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 flex gap-2"><AlertCircle className="w-4 h-4 shrink-0" /> {error}</p>}
            </section>
          )}

          {msg && (
            <section className="bg-[#F5ECF9] border border-[#DFCEE6] rounded-xl p-3 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7B4382]">Mensaje al cliente · {msg.title}</p>
              <p className="text-xs text-stone-700 whitespace-pre-line">{msg.text}</p>
              <a href={whatsappLink(order.customerPhone, msg.text)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#25A244] text-white text-xs font-bold">
                <MessageCircle className="w-4 h-4" /> Enviar por WhatsApp
              </a>
            </section>
          )}

          {!!order.notifications?.length && (
            <section>
              <p className="text-xs font-bold uppercase tracking-wider text-[#7B4382] mb-1.5">Avisos enviados</p>
              <ol className="space-y-1 text-xs text-stone-600">
                {[...order.notifications].reverse().map((n, i) => (
                  <li key={i}>
                    <span className="text-stone-400">{when(n.at)}</span> · <span className="font-semibold">{n.channel === 'whatsapp' ? 'WhatsApp' : 'Correo'}</span> · {n.kind.replace(/_/g, ' ')} · {n.to} · {n.ok ? <span className="text-emerald-700">enviado</span> : <span className="text-red-700">falló{n.error ? `: ${n.error}` : ''}</span>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {!!order.history?.length && (
            <section>
              <p className="text-xs font-bold uppercase tracking-wider text-[#7B4382] mb-1.5">Historial</p>
              <ol className="space-y-1 text-xs text-stone-600">
                {[...order.history].reverse().map((h, i) => (
                  <li key={i}>
                    <span className="text-stone-400">{when(h.at)}</span> · <span className="font-semibold">{h.status === 'factura' ? `Factura ${h.note ?? ''}` : h.status === 'pago' ? `Pago registrado (${h.note ?? ''})` : h.status === 'pago_rechazado' ? `Pago rechazado (${h.note ?? ''})` : h.status === 'despacho' ? `Despacho programado ${h.note ?? ''}` : (STAGES.find(s => s.id === h.status)?.short ?? h.status)}</span> · {h.by}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------- Manual order (WhatsApp / e-mail) ----------
const NewOrderModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [f, setF] = useState({ name: '', phone: '', email: '', address: '', city: 'Bogotá D.C.', notes: '' });
  const [lines, setLines] = useState<FirestoreOrderItem[]>([{ name: '', quantityText: '', price: 0 }]);
  const [empresa, setEmpresa] = useState(false);
  const [b, setB] = useState<BillingData>({ type: 'persona', docType: 'CC', document: '', city: BOGOTA_DC });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const total = lines.reduce((s, l) => s + (Number(l.price) || 0), 0);

  const save = async () => {
    const clean = lines.filter(l => l.name.trim());
    if (!f.name.trim() || f.phone.trim().length < 7 || !f.address.trim()) return setError('Completa nombre, WhatsApp y dirección.');
    if (!clean.length) return setError('Agrega al menos un producto.');
    const billing: BillingData = empresa
      ? { ...b, type: 'empresa', docType: 'NIT', fullName: undefined, billingEmail: b.billingEmail?.trim() || f.email.trim(), phone: f.phone.trim(), address: b.address?.trim() || f.address.trim(), city: b.city?.trim() || f.city.trim() }
      : { ...b, type: 'persona', docType: b.docType && b.docType !== 'NIT' ? b.docType : 'CC', fullName: b.fullName?.trim() || f.name.trim(), taxResponsibility: 'R-99-PN', billingEmail: f.email.trim(), phone: f.phone.trim(), address: b.address?.trim() || f.address.trim(), city: b.city?.trim() || f.city.trim() };
    const billingProblems = Object.values(billingErrors(billing));
    if (billingProblems.length) return setError(`Factura: ${billingProblems[0]}`);
    setBusy(true); setError('');
    try {
      await createOrder({
        customerName: f.name.trim(), customerPhone: f.phone.trim(), customerEmail: f.email.trim(),
        shippingAddress: f.address.trim(), shippingCity: f.city.trim(), notes: f.notes.trim(),
        items: clean.map(l => ({ ...l, price: Number(l.price) || 0 })),
        subtotal: total, deliveryFee: 0, total, paymentMethod: 'manual',
        billing: JSON.parse(JSON.stringify(billing)),
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo crear el pedido.');
      setBusy(false);
    }
  };

  const inp = 'border border-stone-300 rounded-lg px-3 py-2 text-sm w-full';
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center" onClick={onClose}>
      <div className="bg-white w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl p-5 space-y-3" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#2F183C]">Nuevo pedido manual</h2>
          <button onClick={onClose} aria-label="Cerrar" className="p-2 rounded-lg hover:bg-stone-100"><X className="w-5 h-5" /></button>
        </div>
        <p className="text-xs text-stone-500">Para pedidos que llegan por WhatsApp o correo.</p>
        <div className="grid sm:grid-cols-2 gap-2">
          <input className={inp} placeholder="Nombre completo" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
          <input className={inp} placeholder="WhatsApp" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
          <input className={inp} placeholder="Correo (para la factura)" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
          <input className={inp} placeholder="Ciudad" value={f.city} onChange={e => setF({ ...f, city: e.target.value })} />
        </div>
        <input className={inp} placeholder="Dirección completa" value={f.address} onChange={e => setF({ ...f, address: e.target.value })} />

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#7B4382]">Productos</p>
          {lines.map((l, i) => (
            <div key={i} className="grid grid-cols-12 gap-2">
              <input className={`${inp} col-span-5`} placeholder="Producto" value={l.name} onChange={e => setLines(lines.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} />
              <input className={`${inp} col-span-4`} placeholder="Ej. 2 estuches 250g" value={l.quantityText} onChange={e => setLines(lines.map((x, j) => j === i ? { ...x, quantityText: e.target.value } : x))} />
              <input className={`${inp} col-span-2`} type="number" min={0} placeholder="$" value={l.price || ''} onChange={e => setLines(lines.map((x, j) => j === i ? { ...x, price: Number(e.target.value) } : x))} />
              <button onClick={() => setLines(lines.filter((_, j) => j !== i))} disabled={lines.length === 1} aria-label="Quitar" className="col-span-1 text-stone-400 hover:text-red-600 disabled:opacity-30"><Trash2 className="w-4 h-4 mx-auto" /></button>
            </div>
          ))}
          <button onClick={() => setLines([...lines, { name: '', quantityText: '', price: 0 }])} className="text-xs font-bold text-[#7B4382] inline-flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Agregar producto</button>
          <p className="text-right font-black text-[#2F183C]">Total {money(total)}</p>
        </div>

        <div className="space-y-2 bg-[#FAF7F0] border border-[#EADBEE] rounded-xl p-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-[#2F183C]">
            <input type="checkbox" checked={empresa} onChange={e => setEmpresa(e.target.checked)} /> Factura con NIT (empresa)
          </label>
          {!empresa ? (
            <div className="grid sm:grid-cols-2 gap-2">
              <input className={`${inp} sm:col-span-2`} placeholder="Nombres y apellidos (vacío = el nombre del pedido)" value={b.fullName ?? ''} onChange={e => setB({ ...b, fullName: e.target.value })} />
              <select className={inp} value={b.docType ?? 'CC'} onChange={e => setB({ ...b, docType: e.target.value as DocType })}>
                {DOC_TYPES.filter(d => d.code !== 'NIT').map(d => <option key={d.code} value={d.code}>{d.es}</option>)}
              </select>
              <input className={inp} placeholder="Número de documento" value={b.document} onChange={e => setB({ ...b, document: e.target.value })} />
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-2">
              <input className={inp} placeholder="Razón social" value={b.businessName ?? ''} onChange={e => setB({ ...b, businessName: e.target.value })} />
              <div className="grid grid-cols-3 gap-2">
                <input className={`${inp} col-span-2`} placeholder="NIT" value={b.document} onChange={e => setB({ ...b, document: e.target.value })} />
                <input className={inp} placeholder="DV" maxLength={1} value={b.dv ?? ''} onChange={e => setB({ ...b, dv: e.target.value })} />
              </div>
              <select className={inp} value={b.taxRegime ?? ''} onChange={e => setB({ ...b, taxRegime: e.target.value })}>
                <option value="">Régimen de IVA</option>
                {TAX_REGIMES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <select className={inp} value={b.taxResponsibility ?? ''} onChange={e => setB({ ...b, taxResponsibility: e.target.value })}>
                <option value="">Responsabilidad fiscal</option>
                {TAX_RESPONSIBILITIES.map(r => <option key={r.code} value={r.code}>{r.es}</option>)}
              </select>
              <input className={`${inp} sm:col-span-2`} placeholder="Correo de facturación (vacío = el del pedido)" value={b.billingEmail ?? ''} onChange={e => setB({ ...b, billingEmail: e.target.value })} />
            </div>
          )}
          <div className="grid sm:grid-cols-3 gap-2">
            <input className={`${inp} sm:col-span-2`} placeholder="Dirección de facturación (vacío = la de entrega)" value={b.address ?? ''} onChange={e => setB({ ...b, address: e.target.value })} />
            <input className={inp} placeholder="Ciudad de facturación" value={b.city ?? ''} onChange={e => setB({ ...b, city: e.target.value })} />
          </div>
        </div>

        {error && <p className="text-xs bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 flex gap-2"><AlertCircle className="w-4 h-4 shrink-0" /> {error}</p>}
        <button onClick={save} disabled={busy} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2F183C] text-white font-bold disabled:opacity-60">
          {busy && <Loader2 className="w-4 h-4 animate-spin" />} Crear pedido
        </button>
      </div>
    </div>
  );
};

/** Everything a person might paste from Wompi or a bank receipt to find an order. */
const searchText = (o: FirestoreOrder) =>
  [o.orderNumber, o.customerName, o.customerEmail, o.customerPhone, o.payment?.reference, o.payment?.transactionId, o.wompiTransactionId, o.boldPaymentId]
    .filter(Boolean).join(' ').toLowerCase();

const csvCell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;

/** Paid orders as a CSV to compare against the Wompi / bank report. */
function exportPaymentsCsv(orders: FirestoreOrder[]) {
  const head = ['N° pedido', 'Fecha y hora del pedido', 'Cliente', 'Correo', 'Método', 'Origen del pago', 'Referencia', 'ID de transacción', 'Valor cobrado', 'Total del pedido', 'Aprobado', 'Fecha de entrega', 'Despacho', 'Entregado', 'Factura'];
  const rows = orders.filter(o => o.payment).map(o => [
    o.orderNumber, o.createdAt, o.customerName, o.customerEmail, paymentMethodLabel(o.payment!.method), o.payment!.source,
    o.payment!.reference, o.payment!.transactionId, o.payment!.amount, o.total, o.payment!.approvedAt,
    o.deliveryDate ?? '', o.dispatchDate ?? '', o.deliveredAt ?? '', o.invoiceNumber ?? '',
  ]);
  const csv = '﻿' + [head, ...rows].map(r => r.map(csvCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `pagos-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ---------- Board ----------
export const OrdersBoard: React.FC<{
  orders: FirestoreOrder[]; loading: boolean; role: UserRole | null; userEmail: string;
}> = ({ orders, loading, role, userEmail }) => {
  const [view, setView] = useState<'kanban' | 'tabla'>('kanban');
  const [onlyMine, setOnlyMine] = useState(false);
  const [origin, setOrigin] = useState<'todos' | Origin>('todos');
  const [showCancelled, setShowCancelled] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [search, setSearch] = useState('');

  const open = orders.find(o => o.id === openId) ?? null;
  const q = search.trim().toLowerCase();
  const visible = useMemo(
    () => orders.filter(o => (onlyMine ? isMine(o, role) : true) && (origin === 'todos' || originOf(o) === origin) && (!q || searchText(o).includes(q))),
    [orders, onlyMine, role, origin, q]
  );
  const countBy = (k: Origin) => orders.filter(o => originOf(o) === k).length;
  const cancelled = visible.filter(o => normalizeStatus(o.status) === 'cancelado');
  const canCreate = role === 'admin' || role === 'asistente';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black tracking-tight text-[#2F183C] font-display">Flujo de pedidos</h1>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#EADBEE] overflow-hidden bg-white">
            <button onClick={() => setView('kanban')} className={`px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5 ${view === 'kanban' ? 'bg-[#2F183C] text-white' : 'text-stone-600'}`}><LayoutGrid className="w-4 h-4" /> Tablero</button>
            <button onClick={() => setView('tabla')} className={`px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5 ${view === 'tabla' ? 'bg-[#2F183C] text-white' : 'text-stone-600'}`}><Table2 className="w-4 h-4" /> Tabla</button>
          </div>
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar pedido, referencia o ID de Wompi/Bold"
            aria-label="Buscar pedido, referencia o ID de transacción"
            className="px-3 py-2 rounded-xl text-xs border border-[#EADBEE] bg-white w-64"
          />
          <button onClick={() => exportPaymentsCsv(visible)} className="px-3 py-2 rounded-xl text-xs font-bold border border-[#EADBEE] bg-white text-stone-600">
            Exportar pagos (CSV)
          </button>
          <select
            value={origin}
            onChange={e => setOrigin(e.target.value as 'todos' | Origin)}
            aria-label="Filtrar por origen del pedido"
            className="px-3 py-2 rounded-xl text-xs font-bold border border-[#EADBEE] bg-white text-stone-600"
          >
            <option value="todos">Todos los orígenes ({orders.length})</option>
            <option value="cuenta">Web · con cuenta ({countBy('cuenta')})</option>
            <option value="invitado">Web · invitado ({countBy('invitado')})</option>
            <option value="manual">Manual ({countBy('manual')})</option>
          </select>
          <button onClick={() => setOnlyMine(!onlyMine)} className={`px-3 py-2 rounded-xl text-xs font-bold border ${onlyMine ? 'bg-[#DDA83A] text-[#2F183C] border-[#DDA83A]' : 'bg-white text-stone-600 border-[#EADBEE]'}`}>
            Solo lo mío{role ? ` (${ROLE_LABELS[role]})` : ''}
          </button>
          {canCreate && (
            <button onClick={() => setShowNew(true)} className="px-3 py-2 rounded-xl text-xs font-bold bg-[#2F183C] text-white inline-flex items-center gap-1.5"><Plus className="w-4 h-4" /> Pedido manual</button>
          )}
        </div>
      </div>

      {loading && <p className="text-sm text-stone-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Cargando pedidos…</p>}
      {!loading && orders.length === 0 && (
        <div className="bg-white rounded-2xl border border-[#EADBEE] p-8 text-center text-sm text-stone-500">Todavía no hay pedidos registrados.</div>
      )}

      {view === 'kanban' && orders.length > 0 && (
        <div className="overflow-x-auto pb-3 -mx-1 px-1">
          <div className="flex gap-3 min-w-max">
            {STAGES.map(stage => {
              const col = visible.filter(o => stageOf(o).id === stage.id);
              return (
                <div key={stage.id} className="w-64 shrink-0 bg-[#F5ECF9]/70 border border-[#DFCEE6] rounded-2xl p-2.5 space-y-2">
                  <div className="px-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-[#2F183C]">{stage.step}. {stage.short}</span>
                      <span className="text-xs font-bold bg-white rounded-full px-2 py-0.5 border border-[#DFCEE6]">{col.length}</span>
                    </div>
                    <p className="text-xs text-stone-500">{stage.ownerLabel}</p>
                  </div>
                  <div className="space-y-2 max-h-[65vh] overflow-y-auto">
                    {col.map(o => <OrderCard key={o.id} order={o} mine={isMine(o, role)} onOpen={() => setOpenId(o.id)} />)}
                    {col.length === 0 && <p className="text-xs text-stone-400 text-center py-4">Sin pedidos</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {view === 'tabla' && orders.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#EADBEE] overflow-x-auto shadow-xs">
          <table className="w-full text-sm min-w-[860px]">
            <thead className="bg-[#FAF7F0] text-xs text-stone-500 text-left">
              <tr>
                {['N° pedido', 'Fecha y hora', 'Cliente / teléfono', 'Productos', 'Total', 'Estado operativo', 'Responsable actual', 'Estado de pago', 'Pagado el', 'Despacho', 'Factura electrónica', 'Origen'].map(h => <th key={h} className="px-3 py-3 font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {visible.map(o => {
                const st = stageOf(o);
                return (
                  <tr key={o.id} onClick={() => setOpenId(o.id)} className="border-t border-stone-100 hover:bg-[#F5ECF9]/40 cursor-pointer">
                    <td className="px-3 py-3 font-semibold text-[#2F183C]">{o.orderNumber}</td>
                    <td className="px-3 py-3 text-xs text-stone-600 whitespace-nowrap">{when(o.createdAt) || '—'}</td>
                    <td className="px-3 py-3">{o.customerName}<br /><span className="text-xs text-stone-500">{o.customerPhone}</span></td>
                    <td className="px-3 py-3 text-xs text-stone-600 max-w-[16rem]">{itemsText(o)}</td>
                    <td className="px-3 py-3 text-xs font-bold text-[#2F183C] whitespace-nowrap">{money(o.total)}</td>
                    <td className="px-3 py-3"><span className={`text-xs font-bold uppercase px-2 py-0.5 rounded-full ${st.tone}`}>{st.short}</span></td>
                    <td className="px-3 py-3 text-xs">{st.ownerLabel}</td>
                    <td className="px-3 py-3"><PaymentBadge order={o} /></td>
                    <td className="px-3 py-3 text-xs text-stone-600 whitespace-nowrap">{o.payment?.approvedAt ? when(o.payment.approvedAt) : '—'}</td>
                    <td className="px-3 py-3 text-xs">{shortDay(o.dispatchDate)}</td>
                    <td className="px-3 py-3"><InvoiceBadge order={o} /></td>
                    <td className="px-3 py-3"><OriginBadge order={o} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {cancelled.length > 0 && view === 'kanban' && (
        <div>
          <button onClick={() => setShowCancelled(!showCancelled)} className="text-xs font-bold text-stone-500 underline">
            {showCancelled ? 'Ocultar' : 'Ver'} cancelados ({cancelled.length})
          </button>
          {showCancelled && (
            <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {cancelled.map(o => <OrderCard key={o.id} order={o} mine={false} onOpen={() => setOpenId(o.id)} />)}
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-stone-400 flex items-center gap-1">
        <AlertCircle className="w-3.5 h-3.5" /> {CANCELLED.label} aparte. Cada cambio queda en el historial del pedido con quién lo hizo.
      </p>

      {open && <OrderModal key={open.id} order={open} orders={orders} role={role} by={userEmail} onClose={() => setOpenId(null)} />}
      {showNew && <NewOrderModal onClose={() => setShowNew(false)} />}
    </div>
  );
};
