// Guarda de dónde llegó la persona (parámetros UTM del primer enlace que abrió) para ligarlo al pedido.
// Se guarda en localStorage 30 días: quien llega por un video y pide días después sigue contando para ese canal.
const KEY = 'fp-attribution';
const TTL_MS = 30 * 24 * 60 * 60 * 1000;

export interface Attribution { source?: string; medium?: string; campaign?: string; at: number }

export function captureAttribution() {
  try {
    const p = new URLSearchParams(window.location.search);
    const source = p.get('utm_source')?.slice(0, 40);
    if (!source) return;
    const value: Attribution = { source, medium: p.get('utm_medium')?.slice(0, 40) || undefined, campaign: p.get('utm_campaign')?.slice(0, 60) || undefined, at: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch { /* modo privado: simplemente no se guarda */ }
}

export function readAttribution(): Attribution | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const a = JSON.parse(raw) as Attribution;
    return Date.now() - a.at < TTL_MS ? a : null;
  } catch { return null; }
}

/** Opciones de "¿Cómo nos conoció?" (value = lo que se guarda en el pedido). */
export const HOW_FOUND_OPTIONS: { value: string; es: string; en: string; utm?: string[] }[] = [
  { value: 'Instagram', es: 'Instagram', en: 'Instagram', utm: ['instagram', 'ig'] },
  { value: 'Facebook', es: 'Facebook', en: 'Facebook', utm: ['facebook', 'fb'] },
  { value: 'TikTok', es: 'TikTok', en: 'TikTok', utm: ['tiktok'] },
  { value: 'YouTube', es: 'YouTube', en: 'YouTube', utm: ['youtube'] },
  { value: 'Google', es: 'Búsqueda en Google', en: 'Google search', utm: ['google'] },
  { value: 'IA', es: 'ChatGPT, Gemini u otra IA', en: 'ChatGPT, Gemini or another AI', utm: ['chatgpt', 'gemini', 'perplexity', 'copilot'] },
  { value: 'Referido', es: 'Me lo recomendó alguien', en: 'A friend recommended it' },
  { value: 'WhatsApp', es: 'WhatsApp', en: 'WhatsApp', utm: ['whatsapp'] },
  { value: 'Otro', es: 'Otro', en: 'Other' }
];

/** Opción sugerida según el UTM guardado, para que la persona no tenga que elegir si ya sabemos de dónde vino. */
export function suggestedHowFound(): string {
  const s = readAttribution()?.source?.toLowerCase();
  return (s && HOW_FOUND_OPTIONS.find(o => o.utm?.includes(s))?.value) || '';
}

/** Texto que se agrega a las notas del pedido (el equipo lo ve en el panel). */
export function attributionNote(howFound: string): string {
  const a = readAttribution();
  const parts = [howFound && `Cómo nos conoció: ${howFound}`, a?.source && `UTM: ${[a.source, a.medium, a.campaign].filter(Boolean).join(' / ')}`].filter(Boolean);
  return parts.join(' · ');
}
