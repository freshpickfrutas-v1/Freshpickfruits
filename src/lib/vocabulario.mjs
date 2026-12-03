// Vocabulario de la marca: se dice "planta" (las plantas de arándano), nunca "arbusto".
// Lo usan los textos generados con IA (redes, campaña, recetas y noticias) como red de seguridad,
// además de la instrucción REGLA_VOCABULARIO en cada prompt.

export const REGLA_VOCABULARIO = 'Vocabulario de la marca: di siempre "planta" o "plantas" (por ejemplo "de la planta a tu mesa", "nuestras plantas de arándano"); nunca uses la palabra "arbusto".';

/** @type {[RegExp, string][]} */
const CAMBIOS = [
  [/\b(d|D)el arbusto\b/g, '$1e la planta'],
  [/\b(a|A)l arbusto\b/g, '$1 la planta'],
  [/\b(d|D)e los arbustos\b/g, '$1e las plantas'],
  [/\b(e|E)l arbusto\b/g, '$1sta_planta'], // marcador para no chocar con "del"
  [/\b(u|U)n arbusto\b/g, '$1na planta'],
  [/\b(l|L)os arbustos\b/g, '$1as plantas'],
  [/\b(u|U)nos arbustos\b/g, '$1nas plantas'],
  [/\b(e|E)stos arbustos\b/g, '$1stas plantas'],
  [/\b(n|N)uestros arbustos\b/g, '$1uestras plantas'],
  [/\b(e|E)ste arbusto\b/g, '$1sta planta'],
  [/\b(n|N)uestro arbusto\b/g, '$1uestra planta'],
  [/\bArbustos\b/g, 'Plantas'],
  [/\barbustos\b/g, 'plantas'],
  [/\bArbusto\b/g, 'Planta'],
  [/\barbusto\b/g, 'planta'],
];

/** Cambia "arbusto(s)" por "planta(s)" ajustando el artículo. */
export function sinArbusto(texto) {
  if (typeof texto !== 'string' || !/arbust/i.test(texto)) return texto;
  if (/^\s*https?:\/\/\S+\s*$/.test(texto)) return texto; // enlaces: no se tocan
  let t = texto;
  for (const [re, rep] of CAMBIOS) t = t.replace(re, rep);
  t = t.replace(/\b(e|E)sta_planta\b/g, (_m, e) => (e === 'E' ? 'La planta' : 'la planta'));
  // Concordancia de los adjetivos más comunes justo después de "planta(s)".
  return t.replace(/\b(plantas?) (sano|alto|joven|cargado|lleno|nuevo|pequeño|maduro|productivo|sembrado|cultivado|plantado|cubierto|frondoso|bajo|adulto|silvestre)(s?)\b/gi,
    (_m, pl, adj, s) => `${pl} ${/o$/i.test(adj) ? adj.slice(0, -1) + 'a' : adj}${s}`);
}

/** Aplica sinArbusto a todos los textos de un objeto o lista (sin tocar las claves). */
export function sinArbustoEn(valor) {
  if (typeof valor === 'string') return sinArbusto(valor);
  if (Array.isArray(valor)) return valor.map(sinArbustoEn);
  if (valor && typeof valor === 'object') return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, sinArbustoEn(v)]));
  return valor;
}
