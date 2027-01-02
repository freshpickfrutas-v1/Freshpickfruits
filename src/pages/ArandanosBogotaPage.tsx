import React from 'react';
import { MessageCircle, Search, Snowflake, Store } from 'lucide-react';
import { SiteShell } from '../components/SiteShell';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BlueberryIcon } from '../components/BlueberryIcon';
import { JsonLd, usePageMeta } from '../lib/seo';
import { useLang, useT, withLang } from '../lib/i18n';
import { waLink } from '../lib/contact';
import { FRUITS_DATA } from '../data/mockData';
import { FRUITS_EN, localizeList } from '../data/mockData.en';
import { BOGOTA_PATH } from './BogotaPage';

/** Ruta de la guía "arándanos Bogotá" (la comparten el menú, el pie, el sitemap y el prerender). */
export const ARANDANOS_BOGOTA_PATH = '/arandanos-bogota';

const cop = (n: number) => `$${n.toLocaleString('es-CO')}`;
const grams = (id: string) => Number(id.match(/(\d+)g$/)?.[1] ?? 0);

/**
 * Guía que responde la búsqueda amplia "arándanos Bogotá": dónde comprarlos, cuánto cuestan y cómo elegirlos y
 * conservarlos. Complementa a la página de domicilio (`BogotaPage`), que es la de venta y logística: esta
 * explica y orienta, y envía a la otra para pedir. Precios del mismo catálogo que la tienda; sin afirmaciones de salud.
 */
export default function ArandanosBogotaPage() {
  const t = useT();
  const lang = useLang();
  const fruits = localizeList(FRUITS_DATA, FRUITS_EN, lang);

  usePageMeta({
    title: t('Arándanos en Bogotá: dónde comprarlos frescos y a qué precio | Fresh Pick', 'Blueberries in Bogotá: where to buy them fresh and at what price | Fresh Pick'),
    description: t(
      'Guía para comprar arándanos en Bogotá: dónde encontrarlos frescos, cuánto cuestan por estuche y por kilo, cómo elegirlos y conservarlos. Entrega a domicilio desde Guasca.',
      'A guide to buying blueberries in Bogotá: where to find them fresh, what a box and a kilo cost, and how to choose and store them. Home delivery from Guasca.'
    ),
    path: ARANDANOS_BOGOTA_PATH
  });

  const crumbs = [
    { label: t('Inicio', 'Home'), href: '/' },
    { label: t('Arándanos en Bogotá', 'Blueberries in Bogotá') }
  ];

  const where: { name: string; good: string; watch: string }[] = [
    {
      name: t('Supermercados y tiendas de cadena', 'Supermarkets and chain stores'),
      good: t('Comodidad: los encuentras junto con el resto del mercado.', 'Convenience: you find them along with the rest of your groceries.'),
      watch: t('Suelen venderse en bandejas selladas; conviene mirar la fecha y el estado de la fruta antes de llevarla.', 'They usually come in sealed trays; check the date and the condition of the fruit before buying.')
    },
    {
      name: t('Plazas de mercado y fruterías', 'Market squares and fruit shops'),
      good: t('Puedes ver y elegir la fruta en persona.', 'You can see and choose the fruit in person.'),
      watch: t('La oferta y el precio cambian de un puesto a otro y a lo largo del año.', 'Availability and price vary from one stall to another and across the year.')
    },
    {
      name: t('Tiendas en línea y aplicaciones de domicilio', 'Online shops and delivery apps'),
      good: t('Pides desde casa y recibes en la puerta.', 'You order from home and receive it at your door.'),
      watch: t('Revisa de dónde viene la fruta, el costo del domicilio y cuándo llega.', 'Check where the fruit comes from, the delivery fee and when it arrives.')
    },
    {
      name: t('Directo del productor', 'Straight from the grower'),
      good: t('Sin intermediarios: sabes de qué finca viene y quién la cosechó. Así vendemos en Fresh Pick, desde Guasca.', 'No middlemen: you know which farm it comes from and who picked it. This is how we sell at Fresh Pick, from Guasca.'),
      watch: t('Se pide con anticipación: cosechamos el día de tu entrega y la primera fecha es 8 días después del pedido.', 'You order ahead: we pick on your delivery day and the first date is 8 days after the order.')
    }
  ];

  const choose = [
    t('Color: azul oscuro a morado, parejo, con una capa blanquecina natural (la “pruina”) que no debes limpiar antes de tiempo.', 'Color: dark blue to purple and even, with a natural whitish bloom that you should not wipe off early.'),
    t('Firmeza: deben sentirse firmes y redondos, no blandos ni arrugados.', 'Firmness: they should feel firm and round, not soft or wrinkled.'),
    t('Envase: sin humedad acumulada, sin jugo en el fondo y sin frutos con moho.', 'Container: no pooled moisture, no juice at the bottom and no moldy berries.'),
    t('Frutos rojizos o verdosos: no están en su punto; el color debe ser uniforme.', 'Reddish or greenish berries are not ripe; the color should be uniform.'),
    t('Origen y fecha: pregunta de dónde viene y cuándo se cosechó.', 'Origin and date: ask where they come from and when they were picked.')
  ];

  const store = [
    t('Guárdalos sin lavar, en la nevera, en su envase o en un recipiente con tapa ventilada.', 'Store them unwashed, in the fridge, in their container or in a lid-ventilated box.'),
    t('Lávalos justo antes de comerlos, con agua fría.', 'Wash them just before eating, with cold water.'),
    t('Retira los frutos blandos o con moho para que no afecten a los demás.', 'Remove soft or moldy berries so they do not affect the others.'),
    t('Nuestra fruta dura de 14 a 18 días en refrigeración.', 'Our fruit lasts 14 to 18 days when refrigerated.'),
    t('Para guardarlos más tiempo, congélalos en una sola capa y luego pásalos a una bolsa: sirven para batidos y postres.', 'To keep them longer, freeze them in a single layer and then move them to a bag: they work for smoothies and desserts.')
  ];

  const faqs = [
    {
      q: t('¿Dónde comprar arándanos frescos en Bogotá?', 'Where can I buy fresh blueberries in Bogotá?'),
      a: t('En supermercados, plazas de mercado, tiendas en línea o directo del productor. En Fresh Pick los cultivamos en Guasca y los entregamos en Bogotá D.C. los miércoles y jueves; puedes pedir en línea o por WhatsApp.', 'At supermarkets, market squares, online shops or straight from the grower. At Fresh Pick we grow them in Guasca and deliver in Bogotá D.C. on Wednesdays and Thursdays; you can order online or on WhatsApp.')
    },
    {
      q: t('¿Cuánto cuestan los arándanos en Bogotá?', 'How much do blueberries cost in Bogotá?'),
      a: t('El precio varía según dónde compres y la época. En Fresh Pick: estuche de 125 g a $8.000, de 250 g a $15.000 y de 500 g a $30.000, es decir, entre $60.000 y $64.000 el kilo. El domicilio cuesta $7.000.', 'The price varies by where you buy and the season. At Fresh Pick: 125 g box at COP 8,000, 250 g at COP 15,000 and 500 g at COP 30,000, which is between COP 60,000 and 64,000 per kilo. Delivery costs COP 7,000.')
    },
    {
      q: t('¿Cuánto duran los arándanos en la nevera?', 'How long do blueberries last in the fridge?'),
      a: t('Los nuestros duran de 14 a 18 días en refrigeración si los guardas sin lavar. Lávalos justo antes de comerlos.', 'Ours last 14 to 18 days refrigerated if you store them unwashed. Wash them right before eating.')
    },
    {
      q: t('¿Cómo sé si un arándano está fresco?', 'How do I know if a blueberry is fresh?'),
      a: t('Debe ser firme, de azul oscuro a morado, con la capa blanquecina natural y sin arrugas. El envase no debe tener humedad ni frutos con moho.', 'It should be firm, dark blue to purple, with the natural whitish bloom and no wrinkles. The container should have no moisture or moldy berries.')
    },
    {
      q: t('¿Puedo congelar los arándanos?', 'Can I freeze blueberries?'),
      a: t('Sí. Congélalos en una sola capa, sin lavar, y luego pásalos a una bolsa. Sirven para batidos, postres y recetas cocidas.', 'Yes. Freeze them in a single layer, unwashed, and then move them to a bag. They work for smoothies, desserts and cooked recipes.')
    },
    {
      q: t('¿Hacen entregas en todo Bogotá?', 'Do you deliver across Bogotá?'),
      a: t('Entregamos en Bogotá D.C., de sur a norte desde la calle 13 hasta la calle 192 y de oriente a occidente desde la carrera 5 este hasta la carrera 85. Escríbenos tu dirección por WhatsApp y te confirmamos.', 'We deliver in Bogotá D.C., from south to north between calle 13 and calle 192 and from east to west between carrera 5 este and carrera 85. Message us your address on WhatsApp and we will confirm.')
    }
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
  };

  const orderMessage = t('Hola Fresh Pick, quiero comprar arándanos en Bogotá. Mi barrio es: ', 'Hello Fresh Pick, I would like to buy blueberries in Bogotá. My neighborhood is: ');

  return (
    <SiteShell>
      <JsonLd data={faqSchema} />
      <section className="fp-gradient-hero border-b border-stone-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pb-14">
          <Breadcrumbs items={crumbs} />
          <div className="max-w-3xl mt-6">
            <div className="fp-pill text-xs shadow-sm">
              <BlueberryIcon className="w-4 h-4" />
              <span>{t('Guía · Guasca → Bogotá', 'Guide · Guasca → Bogotá')}</span>
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-display leading-tight">
              {t('Arándanos en Bogotá: dónde comprarlos frescos, a qué precio y cómo elegirlos', 'Blueberries in Bogotá: where to buy them fresh, at what price and how to choose them')}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-stone-700 leading-relaxed">
              {t(
                'Si buscas arándanos en Bogotá, aquí está lo que necesitas saber: qué opciones hay para comprarlos, cuánto cuestan por estuche y por kilo, cómo reconocer una fruta fresca y cómo guardarla para que dure.',
                'If you are looking for blueberries in Bogotá, here is what you need to know: the options for buying them, what they cost per box and per kilo, how to recognize fresh fruit and how to store it so it lasts.'
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={withLang(BOGOTA_PATH, lang)} className="inline-flex items-center gap-2 px-6 py-3 fp-btn-primary text-sm">
                {t('Pedir a domicilio en Bogotá', 'Order delivery in Bogotá')}
              </a>
              <a href={waLink(orderMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#7B4382] text-[#7B4382] font-bold text-sm hover:bg-[#F5ECF9] transition-colors">
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> {t('Escribir por WhatsApp', 'Message on WhatsApp')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5F0]/90 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-black font-display text-[#2F183C]">
              <Store className="w-6 h-6 text-[#7B4382]" aria-hidden="true" /> {t('Dónde comprar arándanos en Bogotá', 'Where to buy blueberries in Bogotá')}
            </h2>
            <p className="mt-2 text-sm text-stone-600">{t('Cuatro caminos, con lo bueno de cada uno y lo que conviene revisar.', 'Four options, with the good side of each and what to check.')}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {where.map(w => (
                <div key={w.name} className="rounded-2xl bg-white border border-[#EADBEE] p-5">
                  <h3 className="font-bold font-display text-[#2F183C]">{w.name}</h3>
                  <p className="mt-2 text-sm text-stone-700 leading-relaxed"><strong>{t('A favor:', 'Pros:')}</strong> {w.good}</p>
                  <p className="mt-1 text-sm text-stone-700 leading-relaxed"><strong>{t('Ten en cuenta:', 'Keep in mind:')}</strong> {w.watch}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="precio">
            <h2 className="text-2xl font-black font-display text-[#2F183C]">{t('Precio de los arándanos en Bogotá', 'Blueberry prices in Bogotá')}</h2>
            <p className="mt-2 text-sm text-stone-600">
              {t(
                'El precio cambia según dónde compres y la época del año. Estos son los de Fresh Pick, en pesos colombianos (COP); el domicilio ($7.000) se suma al pedido.',
                'The price changes depending on where you buy and the time of year. These are Fresh Pick prices, in Colombian pesos (COP); delivery (COP 7,000) is added to the order.'
              )}
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#EADBEE] bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F5ECF9] text-[#2F183C]">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold">{t('Formato', 'Size')}</th>
                    <th scope="col" className="px-4 py-3 font-bold">{t('Precio', 'Price')}</th>
                    <th scope="col" className="px-4 py-3 font-bold">{t('Precio por kilo', 'Price per kilo')}</th>
                  </tr>
                </thead>
                <tbody>
                  {fruits.map(f => {
                    const g = grams(f.id);
                    return (
                      <tr key={f.id} className="border-t border-[#EADBEE]">
                        <th scope="row" className="px-4 py-3 font-semibold text-[#2F183C]">{f.name}</th>
                        <td className="px-4 py-3">{cop(f.standardPrice)}</td>
                        <td className="px-4 py-3">{g ? cop(Math.round((f.standardPrice / g) * 1000)) : '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-stone-600">
              {t('Pedido mínimo total: 500 g. Puedes combinar formatos. ', 'Minimum total order: 500 g. You can combine sizes. ')}
              <a href={withLang(BOGOTA_PATH, lang)} className="font-semibold text-[#7B4382] underline">{t('Ver días y horarios de entrega', 'See delivery days and times')}</a>.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl bg-white border border-[#EADBEE] p-6">
              <h2 className="flex items-center gap-2 text-xl font-black font-display text-[#2F183C]">
                <Search className="w-5 h-5 text-[#7B4382]" aria-hidden="true" /> {t('Cómo elegir arándanos frescos', 'How to choose fresh blueberries')}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-stone-700 list-disc pl-5 leading-relaxed">
                {choose.map(c => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-white border border-[#EADBEE] p-6">
              <h2 className="flex items-center gap-2 text-xl font-black font-display text-[#2F183C]">
                <Snowflake className="w-5 h-5 text-[#7B4382]" aria-hidden="true" /> {t('Cómo conservarlos', 'How to store them')}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-stone-700 list-disc pl-5 leading-relaxed">
                {store.map(s => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#EADBEE] p-6">
            <h2 className="text-xl font-black font-display text-[#2F183C]">{t('Arándanos de Guasca, en tu casa en Bogotá', 'Blueberries from Guasca, at your door in Bogotá')}</h2>
            <p className="mt-2 text-sm text-stone-700 leading-relaxed">
              {t(
                'En Fresh Pick cultivamos los arándanos en nuestra finca de Guasca, a más de 2.800 m.s.n.m., con polinización natural y cosecha manual, y los entregamos en Bogotá D.C. Estuches de 125 g, 250 g y 500 g; pagas por transferencia bancaria o Bre-B.',
                'At Fresh Pick we grow the blueberries on our farm in Guasca, above 2,800 m, with natural pollination and hand picking, and we deliver them in Bogotá D.C. Boxes of 125 g, 250 g and 500 g; you pay by bank transfer or Bre-B.'
              )}
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <a href={withLang(BOGOTA_PATH, lang)} className="font-semibold text-[#7B4382] underline">{t('Arándanos a domicilio en Bogotá', 'Blueberries delivered in Bogotá')}</a>
              <a href={withLang('/recetas', lang)} className="font-semibold text-[#7B4382] underline">{t('Recetas con arándanos', 'Blueberry recipes')}</a>
              <a href={withLang('/planes-mensuales', lang)} className="font-semibold text-[#7B4382] underline">{t('Planes mensuales', 'Monthly plans')}</a>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-black font-display text-[#2F183C]">{t('Preguntas frecuentes sobre arándanos en Bogotá', 'Frequently asked questions about blueberries in Bogotá')}</h2>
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
