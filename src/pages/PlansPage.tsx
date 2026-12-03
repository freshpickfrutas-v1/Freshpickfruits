import React from 'react';
import { MessageCircle, CalendarCheck, Check } from 'lucide-react';
import { SiteShell } from '../components/SiteShell';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BlueberryIcon } from '../components/BlueberryIcon';
import { JsonLd, usePageMeta } from '../lib/seo';
import { useLang, useT, withLang } from '../lib/i18n';
import { waLink } from '../lib/contact';
import { SUBSCRIPTION_PLANS } from '../data/mockData';
import { PLANS_EN, localizeList } from '../data/mockData.en';

/** Ruta de la página de planes mensuales (la comparten el sitemap, el prerender y el pie de página). */
export const PLANS_PATH = '/planes-mensuales';

const cop = (n: number) => `$${n.toLocaleString('es-CO')}`;

/**
 * Página que responde la búsqueda "suscripción de frutas a domicilio en Bogotá": los cuatro planes mensuales
 * con precio, frecuencia y cómo se contratan. Los datos salen del mismo catálogo de planes de la portada.
 */
export default function PlansPage() {
  const t = useT();
  const lang = useLang();
  const plans = localizeList(SUBSCRIPTION_PLANS, PLANS_EN, lang);

  usePageMeta({
    title: t('Suscripción de arándanos a domicilio en Bogotá | Fresh Pick', 'Blueberry subscription delivered in Bogotá | Fresh Pick'),
    description: t(
      'Planes mensuales de arándanos frescos a domicilio en Bogotá: 4 planes de 2.000 g al mes, entregas semanales o quincenales. Cancela o pausa cuando quieras.',
      'Monthly fresh blueberry plans delivered in Bogotá: 4 plans of 2,000 g a month, weekly or bi-weekly deliveries. Cancel or pause any time.'
    ),
    path: PLANS_PATH
  });

  const crumbs = [
    { label: t('Inicio', 'Home'), href: '/' },
    { label: t('Planes mensuales de arándanos', 'Monthly blueberry plans') }
  ];

  const faqs = [
    {
      q: t('¿Cómo funciona la suscripción de arándanos?', 'How does the blueberry subscription work?'),
      a: t('Eliges uno de los cuatro planes de 2.000 g al mes y lo solicitas desde tu cuenta o por WhatsApp. Nuestro equipo lo activa y recibes tus entregas semanales o quincenales, según el plan.', 'You choose one of the four plans of 2,000 g a month and request it from your account or on WhatsApp. Our team activates it and you receive your weekly or bi-weekly deliveries, depending on the plan.')
    },
    {
      q: t('¿Cuánto cuesta un plan mensual de arándanos?', 'How much does a monthly blueberry plan cost?'),
      a: t(`Los planes cuestan entre ${cop(Math.min(...SUBSCRIPTION_PLANS.map(p => p.priceMonth)))} y ${cop(Math.max(...SUBSCRIPTION_PLANS.map(p => p.priceMonth)))} al mes, según la frecuencia y el formato de los estuches.`, `Plans cost between COP ${Math.min(...SUBSCRIPTION_PLANS.map(p => p.priceMonth)).toLocaleString('en-US')} and COP ${Math.max(...SUBSCRIPTION_PLANS.map(p => p.priceMonth)).toLocaleString('en-US')} a month, depending on delivery frequency and box size.`)
    },
    {
      q: t('¿Puedo pausar o cancelar mi plan?', 'Can I pause or cancel my plan?'),
      a: t('Sí. No hay contratos de permanencia: puedes pausar o cancelar cuando quieras desde tu cuenta o escribiéndonos por WhatsApp.', 'Yes. There are no long-term contracts: you can pause or cancel any time from your account or by messaging us on WhatsApp.')
    },
    {
      q: t('¿Cuándo y dónde entregan los planes?', 'When and where are plans delivered?'),
      a: t('Entregamos en Bogotá D.C. los miércoles y jueves de 8:00 a.m. a 3:00 p.m., con frecuencia semanal o quincenal según el plan.', 'We deliver in Bogotá D.C. on Wednesdays and Thursdays from 8:00 a.m. to 3:00 p.m., weekly or bi-weekly depending on the plan.')
    }
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
  };

  return (
    <SiteShell>
      <JsonLd data={faqSchema} />
      <section className="fp-gradient-hero border-b border-stone-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pb-14">
          <Breadcrumbs items={crumbs} />
          <div className="max-w-3xl mt-6">
            <div className="fp-pill text-xs shadow-sm">
              <CalendarCheck className="w-4 h-4" />
              <span>{t('Suscripciones y entregas programadas', 'Subscriptions and scheduled deliveries')}</span>
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-display leading-tight">
              {t('Suscripción de arándanos frescos a domicilio en Bogotá', 'Fresh blueberry subscription delivered in Bogotá')}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-stone-700 leading-relaxed">
              {t(
                'Cuatro planes mensuales de 2.000 g con entregas semanales o quincenales, directo de nuestra finca en Guasca. Sin contratos de permanencia.',
                'Four monthly plans of 2,000 g with weekly or bi-weekly deliveries, straight from our farm in Guasca. No long-term contracts.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5F0]/90 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid gap-6 md:grid-cols-2">
            {plans.map(plan => (
              <article key={plan.id} className="rounded-2xl bg-white border border-[#EADBEE] p-6 flex flex-col">
                <h2 className="text-xl font-black font-display text-[#2F183C]">{plan.title}</h2>
                <p className="mt-1 text-sm text-stone-600">{plan.subtitle}</p>
                <p className="mt-4 text-3xl font-black text-[#2F183C]">
                  {cop(plan.priceMonth)} <span className="text-sm font-semibold text-stone-500">{t('al mes', 'per month')}</span>
                </p>
                <p className="mt-1 text-sm text-stone-700">{plan.weight} · {plan.deliveryFrequency}</p>
                <ul className="mt-4 space-y-2 text-sm text-stone-700 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0 text-[#7B4382]" aria-hidden="true" /><span>{f}</span></li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-stone-500">{t('Ideal para:', 'Ideal for:')} {plan.idealFor}</p>
                <a
                  href={waLink(t(`Hola Fresh Pick, quiero suscribirme al ${plan.title}`, `Hello Fresh Pick, I would like to subscribe to the ${plan.title}`))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 fp-btn-primary text-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> {t('Quiero este plan', 'I want this plan')}
                </a>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-[#EADBEE] p-6">
            <h2 className="text-xl font-black font-display text-[#2F183C] flex items-center gap-2">
              <BlueberryIcon className="w-5 h-5" /> {t('¿Prefieres pedir sin suscripción?', 'Prefer to order without a subscription?')}
            </h2>
            <p className="mt-2 text-sm text-stone-700 leading-relaxed">
              {t('Puedes comprar estuches sueltos de 125 g, 250 g y 500 g. Mira precios, cobertura y plazos en ', 'You can buy single boxes of 125 g, 250 g and 500 g. See prices, coverage and timing at ')}
              <a href={withLang('/arandanos-a-domicilio-bogota', lang)} className="font-semibold text-[#7B4382] underline">{t('arándanos a domicilio en Bogotá', 'blueberries delivered in Bogotá')}</a>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black font-display text-[#2F183C]">{t('Preguntas frecuentes sobre los planes mensuales', 'Frequently asked questions about monthly plans')}</h2>
            <div className="mt-4 space-y-3">
              {faqs.map(f => (
                <details key={f.q} className="rounded-2xl bg-white border border-[#EADBEE] p-5">
                  <summary className="cursor-pointer font-bold text-[#2F183C]">{f.q}</summary>
                  <p className="mt-2 text-sm text-stone-700 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
