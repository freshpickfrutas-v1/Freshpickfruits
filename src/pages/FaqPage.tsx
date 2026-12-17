import React from 'react';
import { SiteShell } from '../components/SiteShell';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { JsonLd, usePageMeta } from '../lib/seo';
import { useLang, useT, withLang } from '../lib/i18n';
import { FAQ_DATA } from '../data/mockData';
import { FAQ_EN, FAQ_CATEGORIES_EN, localizeList } from '../data/mockData.en';
import { GUIDES } from '../data/guias';

/** Ruta de la página índice de preguntas frecuentes (la comparten el sitemap, el prerender y el pie de página). */
export const FAQ_PATH = '/preguntas-frecuentes';

const CATEGORIES_ES: Record<string, string> = {
  pedidos: 'Pedidos',
  entregas: 'Entregas',
  pagos: 'Pagos',
  calidad: 'Calidad',
};

const ORDER = ['pedidos', 'entregas', 'pagos', 'calidad'] as const;

/**
 * Página índice de todas las preguntas frecuentes, agrupadas por tema, con enlaces a las guías de contenido.
 * Las preguntas salen de FAQ_DATA (español) y FAQ_EN (inglés), las mismas que muestra la portada.
 */
export default function FaqPage() {
  const t = useT();
  const lang = useLang();
  const faqs = localizeList(FAQ_DATA, FAQ_EN, lang);
  const labelOf = (cat: string) => (lang === 'en' ? FAQ_CATEGORIES_EN[cat] : CATEGORIES_ES[cat]) ?? cat;

  usePageMeta({
    title: t('Preguntas frecuentes sobre pedidos, entregas y pagos | Fresh Pick', 'Frequently asked questions about orders, deliveries and payments | Fresh Pick'),
    description: t(
      'Respuestas sobre pedido mínimo, entregas en Bogotá, pagos, calidad de la fruta y garantía de frescura de Fresh Pick.',
      'Answers about minimum order, deliveries in Bogotá, payments, fruit quality and Fresh Pick\u2019s freshness guarantee.'
    ),
    path: FAQ_PATH,
  });

  const crumbs = [
    { label: t('Inicio', 'Home'), href: '/' },
    { label: t('Preguntas frecuentes', 'Frequently asked questions') },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };

  const guideLinks = GUIDES.map(g => ({ path: g.path, label: g[lang].h1 }));

  return (
    <SiteShell>
      <JsonLd data={faqSchema} />
      <section className="fp-gradient-hero border-b border-stone-200/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pb-14">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 text-3xl sm:text-4xl font-black font-display text-[#2F183C] leading-tight">
            {t('Preguntas frecuentes', 'Frequently asked questions')}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-700 leading-relaxed">
            {t('Todo lo que necesitas saber antes de pedir: pedido mínimo, entregas, pagos y calidad de la fruta.', 'Everything you need to know before you order: minimum order, deliveries, payments and fruit quality.')}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {ORDER.map(cat => {
          const items = faqs.filter(f => f.category === cat);
          if (!items.length) return null;
          return (
            <section key={cat} aria-labelledby={`faq-${cat}`}>
              <h2 id={`faq-${cat}`} className="text-2xl font-black font-display text-[#2F183C]">{labelOf(cat)}</h2>
              <div className="mt-4 space-y-4">
                {items.map(item => (
                  <details key={item.id} id={item.id} className="rounded-2xl bg-white border border-[#EADBEE] p-5 group">
                    <summary className="cursor-pointer font-bold text-[#2F183C] list-none flex justify-between gap-4">
                      <span>{item.question}</span>
                      <span aria-hidden="true" className="text-[#7B4382] group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="mt-3 text-stone-700 leading-relaxed">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          );
        })}

        <section>
          <h2 className="text-2xl font-black font-display text-[#2F183C]">{t('Guías para saber más', 'Guides to learn more')}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {guideLinks.map(g => (
              <li key={g.path}>
                <a href={withLang(g.path, lang)} className="block rounded-xl bg-white border border-[#EADBEE] p-4 font-semibold text-[#7B4382] hover:underline">
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </SiteShell>
  );
}
