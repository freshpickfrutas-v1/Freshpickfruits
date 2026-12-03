// Datos del comprador para la factura electrónica (DIAN). Reglas compartidas por el formulario de pago,
// "Mi cuenta", el pedido manual del panel y los avisos al equipo. Sin dependencias del navegador: también lo usa el servidor.
import type { BillingData, DocType } from '../types';

export const BOGOTA_DC = 'Bogotá D.C.';

/** Tipos de documento que acepta la factura electrónica para el comprador. */
export const DOC_TYPES: { code: DocType; es: string; en: string }[] = [
  { code: 'CC', es: 'Cédula de ciudadanía', en: 'Citizenship ID (CC)' },
  { code: 'CE', es: 'Cédula de extranjería', en: 'Foreigner ID (CE)' },
  { code: 'PA', es: 'Pasaporte', en: 'Passport' },
  { code: 'PPT', es: 'Permiso por Protección Temporal (PPT)', en: 'Temporary Protection Permit (PPT)' },
  { code: 'NIT', es: 'NIT', en: 'NIT (tax ID)' },
];

export const docTypeLabel = (code?: string) => DOC_TYPES.find(d => d.code === code)?.es ?? 'Cédula de ciudadanía';

export const TAX_REGIMES = ['Responsable de IVA', 'No responsable de IVA', 'Régimen simple de tributación'];

/** Responsabilidades fiscales del RUT (casilla 53) que pide la factura. Persona natural sin RUT: R-99-PN. */
export const TAX_RESPONSIBILITIES: { code: string; es: string; en: string }[] = [
  { code: 'R-99-PN', es: 'No aplica – Otros (R-99-PN)', en: 'Not applicable – Other (R-99-PN)' },
  { code: 'O-13', es: 'Gran contribuyente (O-13)', en: 'Large taxpayer (O-13)' },
  { code: 'O-15', es: 'Autorretenedor (O-15)', en: 'Self-withholding agent (O-15)' },
  { code: 'O-23', es: 'Agente de retención IVA (O-23)', en: 'VAT withholding agent (O-23)' },
  { code: 'O-47', es: 'Régimen simple de tributación (O-47)', en: 'Simple taxation regime (O-47)' },
];

const onlyDigits = (s: string) => s.replace(/\D/g, '');

/** Dígito de verificación del NIT según la DIAN. */
export function nitCheckDigit(nit: string): string {
  const weights = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  const digits = onlyDigits(nit).split('').reverse();
  const sum = digits.reduce((acc, d, i) => acc + Number(d) * (weights[i] ?? 0), 0);
  const r = sum % 11;
  return String(r >= 2 ? 11 - r : r);
}

/** Nombre y apellido: al menos dos palabras de 2 letras o más. */
export const isFullName = (s: string) => s.trim().split(/\s+/).filter(w => w.replace(/[^\p{L}]/gu, '').length >= 2).length >= 2;

/** Celular o fijo colombiano de 10 dígitos (con o sin +57), o un número internacional con +. */
export function isValidPhone(raw: string): boolean {
  const s = raw.trim();
  const d = onlyDigits(s);
  if (/^(3\d{9}|60\d{8})$/.test(d)) return true;
  if (/^57(3\d{9}|60\d{8})$/.test(d)) return true;
  return s.startsWith('+') && !d.startsWith('57') && d.length >= 8 && d.length <= 15;
}

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());

/** Revisa el número según el tipo de documento. Devuelve el texto del error o ''. */
export function documentError(docType: DocType, doc: string): string {
  const v = doc.trim();
  switch (docType) {
    case 'CC': return /^\d{5,10}$/.test(v) ? '' : 'La cédula debe tener entre 5 y 10 números, sin puntos.';
    case 'CE': return /^\d{5,10}$/.test(v) ? '' : 'La cédula de extranjería debe tener entre 5 y 10 números.';
    case 'PPT': return /^\d{5,15}$/.test(v) ? '' : 'El PPT debe tener solo números.';
    case 'PA': return /^[A-Za-z0-9]{5,15}$/.test(v) ? '' : 'El pasaporte debe tener entre 5 y 15 letras o números, sin espacios.';
    case 'NIT': return /^\d{6,10}$/.test(v) ? '' : 'El NIT debe tener entre 6 y 10 números, sin puntos ni dígito de verificación.';
  }
}

/**
 * Valida todos los datos de la factura. Devuelve los errores por campo (vacío = todo bien).
 * Campos: docType, document, dv, name, businessName, taxRegime, taxResponsibility, billingEmail, phone, address, city.
 */
export function billingErrors(b: BillingData): Record<string, string> {
  const e: Record<string, string> = {};
  const empresa = b.type === 'empresa';
  const docType: DocType = empresa ? 'NIT' : (b.docType ?? 'CC');
  const docErr = documentError(docType, b.document ?? '');
  if (docErr) e.document = docErr;
  if (empresa) {
    if (!/^\d$/.test((b.dv ?? '').trim())) e.dv = 'Escribe el dígito de verificación (1 número).';
    else if (!docErr && nitCheckDigit(b.document) !== b.dv!.trim()) e.dv = 'El dígito de verificación no corresponde a ese NIT. Revísalo en el RUT.';
    if ((b.businessName ?? '').trim().length < 3) e.businessName = 'Escribe la razón social como aparece en el RUT.';
    if (!b.taxRegime) e.taxRegime = 'Elige el régimen de IVA.';
    if (!b.taxResponsibility) e.taxResponsibility = 'Elige la responsabilidad fiscal (casilla 53 del RUT).';
  } else if (!isFullName(b.fullName ?? '')) {
    e.name = 'Escribe nombres y apellidos como aparecen en el documento.';
  }
  if (!isEmail(b.billingEmail ?? '')) e.billingEmail = 'Escribe un correo válido: ahí llega la factura electrónica.';
  if (!isValidPhone(b.phone ?? '')) e.phone = 'Escribe un celular válido de 10 números (ej. 317 893 1026).';
  if ((b.address ?? '').trim().length < 5) e.address = 'Escribe la dirección de facturación.';
  if ((b.city ?? '').trim().length < 3) e.city = 'Escribe la ciudad de facturación.';
  return e;
}

/** Nombre que va en la factura: razón social o nombres y apellidos. */
export const billingName = (b: BillingData) => (b.type === 'empresa' ? b.businessName : b.fullName) ?? '';

/** Documento con su tipo, p. ej. "CC 1020304050" o "NIT 900123456-7". */
export function billingDocument(b: BillingData): string {
  if (b.type === 'empresa') return `NIT ${b.document}${b.dv ? '-' + b.dv : ''}`;
  return `${b.docType ?? 'CC'} ${b.document}`;
}

/** Todos los datos de la factura, una línea por dato (para el panel, el WhatsApp del pedido y los avisos). */
export function billingLines(b: BillingData): string[] {
  const empresa = b.type === 'empresa';
  return [
    `Tipo: ${empresa ? 'Persona jurídica (empresa)' : 'Persona natural'}`,
    `${empresa ? 'Razón social' : 'Nombre'}: ${billingName(b)}`,
    `Documento: ${empresa ? 'NIT' : docTypeLabel(b.docType)} ${b.document}${empresa && b.dv ? '-' + b.dv : ''}`,
    ...(empresa ? [`Régimen: ${b.taxRegime ?? ''}`] : []),
    `Responsabilidad fiscal: ${b.taxResponsibility ?? 'R-99-PN'}`,
    `Correo factura: ${b.billingEmail ?? ''}`,
    `Teléfono: ${b.phone ?? ''}`,
    `Dirección: ${b.address ?? ''}, ${b.city ?? BOGOTA_DC}`,
  ];
}
