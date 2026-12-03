import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import App from './App.tsx';
import { preloadRoute } from './lib/routePreload';
import { readLocation } from './lib/router';
import { initAnalytics } from './lib/analytics';
import './index.css';

async function start() {
  const container = document.getElementById('root')!;
  // Carga los datos de la ruta antes de pintar, para que coincidan con el HTML prerenderizado.
  await preloadRoute(readLocation().pathname);
  const app = (
    <StrictMode>
      <App />
      {/* Solo se carga cuando Web Analytics está activo en Vercel (VITE_VERCEL_ANALYTICS=true); si no, pediría un script que no existe. */}
      {import.meta.env.VITE_VERCEL_ANALYTICS === 'true' && <Analytics beforeSend={e => (/^\/(admin|panel)(\/|$)|^\/en\/panel/.test(new URL(e.url).pathname) ? null : e)} />}
      <SpeedInsights />
    </StrictMode>
  );
  // Las páginas de recetas y noticias llegan prerenderizadas: se "hidratan" en lugar de volver a pintarlas.
  if (container.hasChildNodes()) hydrateRoot(container, app);
  else createRoot(container).render(app);
}

initAnalytics();
void start();
