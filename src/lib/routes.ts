/** Rutas de contenido (biblioteca y detalle). Las usan App, la precarga de datos y el prerender. */
export type ContentRoute =
  | { type: 'recetas-biblioteca' }
  | { type: 'recetas-detalle'; slug: string }
  | { type: 'noticias-biblioteca'; audiencia?: 'arandano' | 'ciencia' }
  | { type: 'noticias-detalle'; slug: string };

// /<sección>, /<sección>/pagina/2, /<sección>/2026[/10][/pagina/2], /<sección>/categoria/x, /<sección>/etiqueta/x
const library = (section: string) =>
  new RegExp(`^/${section}(/(pagina|categoria|etiqueta)/.+|/\\d{4}(/\\d{1,2})?(/pagina/\\d+)?)?$`);
const RECIPES_LIBRARY = library('recetas');
const NEWS_LIBRARY = library('noticias');
/** Hubs por público: /el-arandano (quien compra) y /ciencia (quien investiga). */
const BUYER_NEWS_LIBRARY = library('el-arandano');
const SCIENCE_NEWS_LIBRARY = library('ciencia');

export function matchContentRoute(pathname: string): ContentRoute | null {
  if (RECIPES_LIBRARY.test(pathname)) return { type: 'recetas-biblioteca' };
  if (NEWS_LIBRARY.test(pathname)) return { type: 'noticias-biblioteca' };
  if (BUYER_NEWS_LIBRARY.test(pathname)) return { type: 'noticias-biblioteca', audiencia: 'arandano' };
  if (SCIENCE_NEWS_LIBRARY.test(pathname)) return { type: 'noticias-biblioteca', audiencia: 'ciencia' };
  const recipe = pathname.match(/^\/recetas\/([^/]+)$/);
  if (recipe) return { type: 'recetas-detalle', slug: decodeURIComponent(recipe[1]) };
  const article = pathname.match(/^\/noticias\/([^/]+)$/);
  if (article) return { type: 'noticias-detalle', slug: decodeURIComponent(article[1]) };
  return null;
}
