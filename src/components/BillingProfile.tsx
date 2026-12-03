import React, { useEffect, useState } from 'react';
import { FileText, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { BOGOTA, PlacePick } from '../lib/maps';
import { AddressField } from './AddressField';
import { BillingData, DocType } from '../types';
import { BOGOTA_DC, DOC_TYPES, TAX_REGIMES, TAX_RESPONSIBILITIES, billingErrors } from '../lib/billing';
import { useT } from '../lib/i18n';

const input = 'mt-1 w-full border border-stone-300 rounded-xl px-3 py-2 text-sm focus:border-[#7B4382] focus:ring-1 focus:ring-[#7B4382] outline-none';

const REGIMES = TAX_REGIMES;
const REGIME_EN: Record<string, string> = { 'Responsable de IVA': 'VAT-responsible', 'No responsable de IVA': 'Not VAT-responsible', 'Régimen simple de tributación': 'Simple taxation regime' };

/** Billing details kept in the customer's account: used to pre-fill the invoice data on every order. */
export const BillingProfile: React.FC = () => {
  const t = useT();
  const { user, profile } = useAuth();
  const saved = profile?.billing;
  const [type, setType] = useState<'persona' | 'empresa'>(saved?.type ?? 'persona');
  const [docType, setDocType] = useState<DocType>(saved?.docType && saved.docType !== 'NIT' ? saved.docType : 'CC');
  const [document, setDocument] = useState(saved?.document ?? '');
  const [fullName, setFullName] = useState(saved?.fullName ?? profile?.displayName ?? '');
  const [taxResponsibility, setTaxResponsibility] = useState(saved?.taxResponsibility ?? '');
  const [phone, setPhone] = useState(saved?.phone ?? profile?.phone ?? '');
  const [city, setCity] = useState(saved?.city ?? BOGOTA_DC);
  const [dv, setDv] = useState(saved?.dv ?? '');
  const [businessName, setBusinessName] = useState(saved?.businessName ?? '');
  const [taxRegime, setTaxRegime] = useState(saved?.taxRegime ?? '');
  const [billingEmail, setBillingEmail] = useState(saved?.billingEmail ?? user?.email ?? '');
  const [address, setAddress] = useState(saved?.address ?? '');
  const [place, setPlace] = useState<PlacePick | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  // The profile arrives asynchronously: fill the form once with what was saved before.
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (loaded || !saved) return;
    setLoaded(true);
    setType(saved.type); setDocument(saved.document); setDv(saved.dv ?? ''); setBusinessName(saved.businessName ?? '');
    setTaxRegime(saved.taxRegime ?? ''); setBillingEmail(saved.billingEmail ?? ''); setAddress(saved.address ?? '');
    if (saved.docType && saved.docType !== 'NIT') setDocType(saved.docType);
    setFullName(saved.fullName ?? ''); setTaxResponsibility(saved.taxResponsibility ?? '');
    setPhone(saved.phone ?? ''); setCity(saved.city ?? BOGOTA_DC);
  }, [saved, loaded]);

  if (!user) return null;
  const empresa = type === 'empresa';

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setDone(false);
    const billing: BillingData = empresa
      ? { type, docType: 'NIT', document: document.trim(), dv: dv.trim(), businessName: businessName.trim(), taxRegime, taxResponsibility,
          billingEmail: billingEmail.trim(), phone: phone.trim(), address: address.trim(), city: city.trim() }
      : { type, docType, document: document.trim(), fullName: fullName.trim(), taxResponsibility: 'R-99-PN',
          billingEmail: billingEmail.trim(), phone: phone.trim(), address: address.trim(), city: city.trim() };
    const errs = Object.values(billingErrors(billing));
    if (errs.length) return setError(errs[0]);
    setBusy(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), { billing });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('No se pudo guardar. Intenta de nuevo.', 'We could not save. Please try again.'));
    } finally { setBusy(false); }
  };

  return (
    <form onSubmit={save} className="bg-white rounded-2xl border border-[#EADBEE] p-5 space-y-3 shadow-xs">
      <div className="flex items-center gap-2">
        <FileText className="w-5 h-5 text-[#7B4382]" />
        <h2 className="font-bold text-[#2F183C]">{t('Datos de facturación', 'Billing details')}</h2>
      </div>
      <p className="text-xs text-stone-500">{t('Se usan para tu factura electrónica y se completan solos en tus pedidos. La dirección de facturación puede ser distinta a la de entrega.', 'They are used for your electronic invoice and fill in automatically on your orders. The billing address can differ from the delivery address.')}</p>

      <div className="flex gap-2">
        {([['persona', t('Persona natural (cédula)', 'Individual (ID number)')], ['empresa', t('Empresa (NIT)', 'Company (NIT)')]] as const).map(([v, label]) => (
          <button key={v} type="button" onClick={() => setType(v)} className={`px-3 py-1.5 rounded-full text-xs font-bold border ${type === v ? 'bg-[#2F183C] text-white border-[#2F183C]' : 'bg-white text-stone-600 border-[#DFCEE6]'}`}>{label}</button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {empresa && (
          <label className="block text-sm sm:col-span-2"><span className="text-xs font-semibold text-stone-500">{t('Razón social', 'Company name')}</span>
            <input className={input} name="organization" autoComplete="organization" value={businessName} onChange={e => setBusinessName(e.target.value)} /></label>
        )}
        {!empresa && (
          <label className="block text-sm sm:col-span-2"><span className="text-xs font-semibold text-stone-500">{t('Nombres y apellidos (como en el documento)', 'First and last names (as on the ID)')}</span>
            <input className={input} autoComplete="name" value={fullName} onChange={e => setFullName(e.target.value)} /></label>
        )}
        {!empresa && (
          <label className="block text-sm"><span className="text-xs font-semibold text-stone-500">{t('Tipo de documento', 'ID type')}</span>
            <select className={input} value={docType} onChange={e => setDocType(e.target.value as DocType)}>
              {DOC_TYPES.filter(d => d.code !== 'NIT').map(d => <option key={d.code} value={d.code}>{t(d.es, d.en)}</option>)}
            </select></label>
        )}
        <label className="block text-sm"><span className="text-xs font-semibold text-stone-500">{empresa ? t('NIT (sin DV)', 'NIT (no check digit)') : t('Número de documento', 'ID number')}</span>
          <input className={input} inputMode={!empresa && docType === 'PA' ? 'text' : 'numeric'} value={document} onChange={e => setDocument(e.target.value)} /></label>
        {empresa && (
          <label className="block text-sm"><span className="text-xs font-semibold text-stone-500">{t('Dígito de verificación', 'Check digit')}</span>
            <input className={input} inputMode="numeric" maxLength={1} value={dv} onChange={e => setDv(e.target.value)} /></label>
        )}
        {empresa && (
          <label className="block text-sm"><span className="text-xs font-semibold text-stone-500">{t('Régimen fiscal', 'Tax regime')}</span>
            <select className={input} value={taxRegime} onChange={e => setTaxRegime(e.target.value)}>
              <option value="">{t('Elige uno', 'Choose one')}</option>
              {REGIMES.map(r => <option key={r} value={r}>{t(r, REGIME_EN[r])}</option>)}
            </select></label>
        )}
        {empresa && (
          <label className="block text-sm"><span className="text-xs font-semibold text-stone-500">{t('Responsabilidad fiscal (casilla 53 del RUT)', 'Tax responsibility (RUT box 53)')}</span>
            <select className={input} value={taxResponsibility} onChange={e => setTaxResponsibility(e.target.value)}>
              <option value="">{t('Elige una', 'Choose one')}</option>
              {TAX_RESPONSIBILITIES.map(r => <option key={r.code} value={r.code}>{t(r.es, r.en)}</option>)}
            </select></label>
        )}
        <label className="block text-sm"><span className="text-xs font-semibold text-stone-500">{t('Correo para la factura', 'Email for the invoice')}</span>
          <input className={input} type="email" name="email" autoComplete="email" value={billingEmail} onChange={e => setBillingEmail(e.target.value)} /></label>
        <label className="block text-sm"><span className="text-xs font-semibold text-stone-500">{t('Celular', 'Mobile phone')}</span>
          <input className={input} type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} /></label>
        <label className="block text-sm"><span className="text-xs font-semibold text-stone-500">{t('Ciudad de facturación', 'Billing city')}</span>
          <input className={input} autoComplete="billing address-level2" value={city} onChange={e => setCity(e.target.value)} /></label>
      </div>

      <div className="space-y-1">
        <span className="text-xs font-semibold text-stone-500">{t('Dirección de facturación', 'Billing address')}</span>
        <AddressField value={address} onChange={setAddress} place={place} onPlace={setPlace} placeholder={t('Dirección que aparecerá en la factura', 'Address that will appear on the invoice')} />
      </div>

      {error && <p className="text-xs bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 flex gap-2"><AlertCircle className="w-4 h-4 shrink-0" /> {error}</p>}
      <div className="flex items-center gap-3">
        <button type="submit" disabled={busy} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2F183C] text-white text-sm font-bold disabled:opacity-60">
          {busy && <Loader2 className="w-4 h-4 animate-spin" />} {t('Guardar datos de facturación', 'Save billing details')}
        </button>
        {done && <span className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> {t('Guardado en tu cuenta', 'Saved to your account')}</span>}
      </div>
    </form>
  );
};
