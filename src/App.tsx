import React, { Suspense, lazy, useEffect, useState } from 'react';
import PublicHome from './pages/PublicHome';
import RecipesPage from './pages/RecipesPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import BlogPage from './pages/BlogPage';
import BlogArticlePage from './pages/BlogArticlePage';
import LegalPage from './pages/LegalPage';
import ThankYouPage from './pages/ThankYouPage';
import WholesalePage from './pages/WholesalePage';
import BogotaPage, { BOGOTA_PATH } from './pages/BogotaPage';
import PlansPage, { PLANS_PATH } from './pages/PlansPage';
import GuidePage from './pages/GuidePage';
import FaqPage, { FAQ_PATH } from './pages/FaqPage';
import { GUIDE_PATHS } from './data/guias';
import { useHiddenContent } from './lib/hiddenContent';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { scrollToId, useAppLocation, useInternalLinkInterception } from './lib/router';
import { matchContentRoute } from './lib/routes';
import { preloadRoute } from './lib/routePreload';
import { LangProvider, splitLang } from './lib/i18n';
import { setContentLang } from './data/content';

// Los paneles pesan bastante (Firestore, tableros) y solo los usa el equipo y los clientes con sesión:
// se descargan al entrar a /panel o /admin, no con la página de inicio, recetas o noticias.
const UserPanel = lazy(() => import('./pages/UserPanel'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));

function renderRoute(pathname: string) {
  if (pathname === '/panel' || pathname.startsWith('/panel/')) return <Suspense fallback={null}><UserPanel /></Suspense>;
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return <Suspense fallback={null}><AdminPanel /></Suspense>;

  if (pathname === '/privacidad') return <LegalPage kind="privacidad" />;
  if (pathname === '/terminos') return <LegalPage kind="terminos" />;
  if (pathname === '/cookies') return <LegalPage kind="cookies" />;
  if (pathname === '/gracias') return <ThankYouPage />;
  if (pathname === BOGOTA_PATH) return <BogotaPage />;
  if (pathname === PLANS_PATH) return <PlansPage />;
  if (pathname === FAQ_PATH) return <FaqPage />;
  if (GUIDE_PATHS.includes(pathname)) return <GuidePage path={pathname} />;
  // Una sola sección: en español es la venta nacional y en inglés la internacional. Las rutas viejas siguen mostrándola.
  if (pathname === '/mayoristas' || pathname.startsWith('/mayoristas/')) return <WholesalePage />;

  const route = matchContentRoute(pathname);
  switch (route?.type) {
    case 'recetas-biblioteca': return <RecipesPage />;
    case 'recetas-detalle': return <RecipeDetailPage slug={route.slug} />;
    case 'noticias-biblioteca': return <BlogPage audiencia={route.audiencia} />;
    case 'noticias-detalle': return <BlogArticlePage slug={route.slug} />;
    default: return <PublicHome />;
  }
}

/** Old /blog URLs moved to /noticias. Vercel redirects them server-side; this covers dev and any cached client. */
function legacyBlogRedirect(location: { pathname: string; search: string; hash: string }) {
  const { lang, path } = splitLang(location.pathname);
  if (path !== '/blog' && !path.startsWith('/blog/')) return null;
  return (lang === 'en' ? '/en' : '') + path.replace(/^\/blog/, '/noticias') + location.search + location.hash;
}

export default function App() {
  const current = useAppLocation();
  useInternalLinkInterception();
  useHiddenContent(); // vuelve a pintar cuando el admin oculta o restaura una receta o noticia

  // Al navegar se precargan los datos de la nueva ruta y recién entonces se muestra, así la página
  // anterior sigue visible (sin parpadeos en blanco) y las páginas leen su contenido sin esperas.
  const [location, setLocation] = useState(current);
  useEffect(() => {
    let cancelled = false;
    preloadRoute(current.pathname).finally(() => {
      if (!cancelled) setLocation(current);
    });
    return () => { cancelled = true; };
  }, [current]);

  const { lang, path } = splitLang(location.pathname);
  setContentLang(lang);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const redirectTo = legacyBlogRedirect(current);
  useEffect(() => {
    if (redirectTo) {
      window.history.replaceState({}, '', redirectTo);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  }, [redirectTo]);

  // After each navigation: jump to the #section if there is one, otherwise start at the top.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    // Wait for the new page to render before looking for the section.
    const timer = window.setTimeout(() => {
      if (!scrollToId(id)) window.scrollTo(0, 0);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search, location.hash]);

  return (
    <LangProvider lang={lang}>
      <AuthProvider>
        <CartProvider>
          <React.Fragment key={location.pathname + location.search}>
            {redirectTo ? null : renderRoute(path)}
          </React.Fragment>
        </CartProvider>
      </AuthProvider>
    </LangProvider>
  );
}
