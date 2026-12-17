import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SiteShell } from '../components/SiteShell';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BlueberryIcon } from '../components/BlueberryIcon';
import { usePageMeta } from '../lib/seo';
import { useLang, useT } from '../lib/i18n';
import { waLink } from '../lib/contact';
import { GUIDES } from '../data/guias';

/**
 * Página de contenido fijo (la finca, certificaciones, conservación, precios, calidad, comparación, cómo pedir,
 * suscripción, garantía y plan de 500 g). El texto vive en src/data/guias.ts, en español e inglés.
 */
export default function GuidePage({ path }: { path: string }) {
  const t = useT();
  const lang = useLang();
  const guide = GUIDES.find(g => g.path === path);
  const copy = guide ? guide[lang] : undefined;

  usePageMeta({
    title: copy?.title ?? 'Fresh Pick',
    description: copy?.description ?? '',
    path,
  });

  if (!copy) return null;

  const crumbs = [
    { label: t('Inicio', 'Home'), href: '/' },
    { label: copy.h1 },
  ];

  return (
    <SiteShell>
      <section className="fp-gradient-hero border-b border-stone-200/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pb-14">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 text-3xl sm:text-4xl font-black font-display text-[#2F183C] leading-tight">{copy.h1}</h1>
          <p className="mt-4 text-base sm:text-lg text-stone-700 leading-relaxed">{copy.lead}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {copy.sections.map(section => (
          <section key={section.h2}>
            <h2 className="text-2xl font-black font-display text-[#2F183C] flex items-center gap-2">
              <BlueberryIcon className="w-5 h-5" /> {section.h2}
            </h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="mt-3 text-stone-700 leading-relaxed">{p}</p>
            ))}
            {section.items && (
              <ul className="mt-3 space-y-2 text-stone-700 leading-relaxed list-disc pl-5">
                {section.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}

        <div className="rounded-2xl bg-white border border-[#EADBEE] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-bold text-[#2F183C]">{copy.cta}</p>
          <a
            href={waLink(t(`Hola Fresh Pick, quiero hacer un pedido de arándanos`, `Hello Fresh Pick, I would like to place a blueberry order`))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 fp-btn-primary text-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" /> {t('Pedir por WhatsApp', 'Order on WhatsApp')}
          </a>
        </div>
      </div>
    </SiteShell>
  );
}
