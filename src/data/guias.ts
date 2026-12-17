// Páginas de contenido fijo: cómo es la finca, qué significan los sellos, cómo conservar y pedir la fruta, etc.
// Todas las cifras de estos textos ya aparecen en el sitio (precios, planes, garantía, altura, colmenas, certificaciones).
// Cualquier dato nuevo (número de certificado, fecha de auditoría, cupos) se agrega aquí solo cuando el equipo lo confirme.

export interface GuideSection {
  h2: string;
  paragraphs: string[];
  items?: string[];
}

export interface GuideCopy {
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: GuideSection[];
  cta: string;
}

export interface Guide {
  path: string;
  es: GuideCopy;
  en: GuideCopy;
}

export const GUIDES: Guide[] = [
  {
    path: '/la-finca',
    es: {
      title: 'La finca en Guasca | Fresh Pick',
      description: 'Fresh Pick es una finca de arándanos en la vereda Santa Bárbara, Guasca, a más de 2.800 m.s.n.m. Conoce cómo se cultiva y cosecha la fruta.',
      h1: 'La finca donde las noches frías hacen el sabor',
      lead: 'En la vereda Santa Bárbara, en Guasca (Cundinamarca), a más de 2.800 metros sobre el nivel del mar, cultivamos arándanos de alta montaña. Desde 2017 trabajamos con un solo objetivo: que la fruta llegue a Bogotá con el sabor que tiene en la planta.',
      sections: [
        {
          h2: 'Por qué la altura cambia el sabor',
          paragraphs: [
            'A esta altura el termómetro baja casi todas las noches. Parece una dificultad, pero es la razón por la que nuestros arándanos saben a más. Cuando la noche es fría, la planta deja de crecer y dedica sus reservas a llenar la fruta de azúcares.',
            'El resultado es una fruta con más sabor, con la pruina natural intacta y con una textura firme.',
          ],
        },
        {
          h2: 'Cómo trabajamos la finca',
          paragraphs: [
            'Polinizamos de forma natural con 7 colmenas de abeja melífera. No usamos ceras artificiales ni residuos químicos, y cosechamos a mano solo los frutos en su punto óptimo de madurez.',
            'La cosecha se hace por selección: en cada pasada se recogen los arándanos que ya están listos, no toda la planta al mismo tiempo.',
          ],
        },
        {
          h2: 'Desde la finca hasta tu casa',
          paragraphs: [
            'Empacamos en la finca y entregamos en Bogotá D.C. Como vendemos directo del productor, no hay intermediarios entre la cosecha y tu pedido.',
          ],
        },
      ],
      cta: 'Pide tu estuche en línea o por WhatsApp',
    },
    en: {
      title: 'Our farm in Guasca | Fresh Pick',
      description: 'Fresh Pick is a blueberry farm in the Santa Bárbara hamlet, Guasca, above 2,800 m. Learn how the fruit is grown and harvested.',
      h1: 'The farm where cold nights make the flavor',
      lead: 'In the Santa Bárbara hamlet, Guasca (Cundinamarca), more than 2,800 meters above sea level, we grow high-mountain blueberries. Since 2017 we have had one goal: for the fruit to reach Bogotá with the flavor it has on the plant.',
      sections: [
        {
          h2: 'Why altitude changes the flavor',
          paragraphs: [
            'At this altitude the temperature drops almost every night. It sounds like a hardship, but it is the reason our blueberries taste more. On cold nights the plant stops growing and puts its reserves into filling the fruit with sugars.',
            'The result is fruit with more flavor, with its natural bloom intact and a firm texture.',
          ],
        },
        {
          h2: 'How we run the farm',
          paragraphs: [
            'We pollinate naturally with 7 honey bee colonies. We do not use artificial waxes or chemical residues, and we hand-pick only the fruit at its best point of ripeness.',
            'Harvest is selective: each pass picks the berries that are ready, not the whole plant at once.',
          ],
        },
        {
          h2: 'From the farm to your home',
          paragraphs: [
            'We pack at the farm and deliver in Bogotá D.C. Because we sell directly from the producer, there are no middlemen between the harvest and your order.',
          ],
        },
      ],
      cta: 'Order your box online or on WhatsApp',
    },
  },
  {
    path: '/certificaciones',
    es: {
      title: 'Certificaciones y sellos | Fresh Pick',
      description: 'Qué significan GLOBALG.A.P., GRASP y el registro ICA de predio exportador, y qué garantizan a quien compra Fresh Pick.',
      h1: 'Qué significan los sellos de tu estuche',
      lead: 'Tres sellos aparecen en nuestra información de producto, y ninguno es decorativo. Cada uno audita una parte distinta de lo que recibes.',
      sections: [
        {
          h2: 'GLOBALG.A.P.',
          paragraphs: [
            'Es un estándar internacional de buenas prácticas agrícolas. Revisa cómo se produce la fruta, desde el manejo del suelo y del agua hasta el control de residuos de productos químicos y de la inocuidad.',
            'Para ti significa que la fruta se produce con un proceso documentado y auditado, no a criterio de cada temporada.',
          ],
        },
        {
          h2: 'GRASP',
          paragraphs: [
            'Es el módulo de GLOBALG.A.P. que evalúa las condiciones sociales de quienes trabajan en la finca: salud, seguridad, pago y trato a las personas que cosechan.',
            'Para ti significa que la fruta que llega a tu casa se cosechó con trabajadores en condiciones verificadas.',
          ],
        },
        {
          h2: 'Registro ICA de predio exportador',
          paragraphs: [
            'El Instituto Colombiano Agropecuario (ICA) registra los predios que cumplen los requisitos para exportar. Tener este registro quiere decir que la finca puede vender fuera del país, y que sus procesos cumplen esa exigencia sanitaria.',
          ],
        },
        {
          h2: 'Por qué una finca pequeña paga estas auditorías',
          paragraphs: [
            'Las auditorías tienen costo, y una finca pequeña lo asume porque es la única forma de demostrar lo que la etiqueta dice. Preferimos que la confianza venga de un tercero que revisa, no solo de nuestra palabra.',
          ],
        },
      ],
      cta: 'Pregúntanos por WhatsApp lo que quieras saber de la finca',
    },
    en: {
      title: 'Certifications and seals | Fresh Pick',
      description: 'What GLOBALG.A.P., GRASP and the ICA export-farm registration mean, and what they guarantee to Fresh Pick buyers.',
      h1: 'What the seals on your box mean',
      lead: 'Three seals appear in our product information, and none of them is decorative. Each one audits a different part of what you receive.',
      sections: [
        {
          h2: 'GLOBALG.A.P.',
          paragraphs: [
            'It is an international standard for good agricultural practices. It reviews how the fruit is grown, from soil and water management to control of chemical residues and food safety.',
            'For you, it means the fruit is grown under a documented, audited process, not at the discretion of each season.',
          ],
        },
        {
          h2: 'GRASP',
          paragraphs: [
            'It is the GLOBALG.A.P. module that assesses the social conditions of the people who work on the farm: health, safety, pay and how harvest workers are treated.',
            'For you, it means the fruit that reaches your home was picked by workers under verified conditions.',
          ],
        },
        {
          h2: 'ICA export-farm registration',
          paragraphs: [
            'The Colombian Agricultural Institute (ICA) registers the farms that meet the requirements to export. This registration means the farm can sell outside the country and that its processes meet that health requirement.',
          ],
        },
        {
          h2: 'Why a small farm pays for these audits',
          paragraphs: [
            'Audits have a cost, and a small farm pays it because it is the only way to show what the label says. We would rather trust come from a third party who checks than from our word alone.',
          ],
        },
      ],
      cta: 'Ask us anything about the farm on WhatsApp',
    },
  },
  {
    path: '/como-conservar-arandanos',
    es: {
      title: 'Cómo conservar arándanos y que duren más | Fresh Pick',
      description: 'Cómo guardar arándanos en la nevera y en el congelador para que duren de 14 a 18 días sin perder firmeza ni pruina.',
      h1: 'Cómo conservar arándanos para que duren de 14 a 18 días',
      lead: 'Un arándano bien guardado dura dos semanas. Uno mal guardado, tres días. La diferencia casi nunca es la nevera: es la humedad. Por eso la pruina, esa capa blanca que parece suciedad, se queda puesta hasta el momento de comer.',
      sections: [
        {
          h2: 'En la nevera',
          paragraphs: [
            'Mantenlos refrigerados entre 2 °C y 4 °C, en su empaque original.',
          ],
          items: [
            'No los laves antes de guardarlos. El agua acelera el deterioro.',
            'Si el estuche llega húmedo, sécalos con papel absorbente y deja el recipiente abierto un momento antes de cerrarlo.',
            'Guárdalos en un recipiente con papel absorbente, con la tapa entreabierta.',
            'Usa el cajón menos frío de la nevera, no la puerta.',
            'Lávalos justo antes de comer, con agua fría.',
          ],
        },
        {
          h2: 'En el congelador',
          paragraphs: [
            'Si no vas a comerlos en la primera semana, congélalos. Así duran meses sin que se pegue la fruta.',
          ],
          items: [
            'Lávalos y sécalos muy bien antes de congelar.',
            'Ponlos en una bandeja sin que se toquen, y congélalos así por unas horas.',
            'Cuando estén firmes, pásalos a una bolsa hermética y saca el aire.',
            'Úsalos congelados directo en batidos, compotas o en la masa de muffins.',
          ],
        },
      ],
      cta: 'Pide tu estuche de 125 g, 250 g o 500 g',
    },
    en: {
      title: 'How to store blueberries so they last longer | Fresh Pick',
      description: 'How to store blueberries in the fridge and the freezer so they last 14 to 18 days without losing firmness or bloom.',
      h1: 'How to store blueberries so they last 14 to 18 days',
      lead: 'A well-stored blueberry lasts two weeks. A badly stored one, three days. The difference is almost never the fridge: it is moisture. That is why the bloom, the white coating that looks like dirt, should stay on until you eat them.',
      sections: [
        {
          h2: 'In the fridge',
          paragraphs: [
            'Keep them refrigerated between 2 °C and 4 °C, in their original packaging.',
          ],
          items: [
            'Do not wash them before storing. Water speeds up spoilage.',
            'If the box arrives damp, dry them with paper towel and leave the container open for a moment before closing it.',
            'Store them in a container lined with paper towel, with the lid slightly open.',
            'Use the coldest drawer, not the door.',
            'Wash them just before eating, with cold water.',
          ],
        },
        {
          h2: 'In the freezer',
          paragraphs: [
            'If you will not eat them within the first week, freeze them. They keep for months without sticking together.',
          ],
          items: [
            'Wash and dry them very well before freezing.',
            'Spread them on a tray without touching, and freeze them that way for a few hours.',
            'Once firm, move them to an airtight bag and press out the air.',
            'Use them frozen straight into smoothies, compotes or muffin batter.',
          ],
        },
      ],
      cta: 'Order a 125 g, 250 g or 500 g box',
    },
  },
  {
    path: '/precios',
    es: {
      title: 'Precios de arándanos por estuche y por kilo | Fresh Pick',
      description: 'Precios de arándanos de alta montaña por estuche de 125 g, 250 g y 500 g, y por qué el kilo cuesta entre $60.000 y $64.000.',
      h1: 'Por qué un kilo de arándanos Fresh Pick cuesta entre $60.000 y $64.000',
      lead: 'El precio de un arándano no lo pone el arándano: lo pone el camino que hace hasta tu mesa. En Fresh Pick la fruta se recoge a mano, se selecciona en la finca y viaja a Bogotá sin pasar por un intermediario.',
      sections: [
        {
          h2: 'Precios por estuche',
          paragraphs: [
            'El domicilio en Bogotá tiene un costo fijo de $7.000 por pedido. El pedido mínimo es de 500 g en total.',
          ],
          items: [
            'Estuche de 125 g: $8.000',
            'Estuche de 250 g: $15.000',
            'Estuche de 500 g: $30.000',
          ],
        },
        {
          h2: 'Por qué el kilo cuesta eso',
          paragraphs: [
            'La fruta de altura se cosecha a mano, planta por planta y fruto por fruto. Eso toma tiempo, y solo se lleva lo que está en su punto. Por eso, el rendimiento por planta es menor que en fruta cosechada a máquina o en zonas bajas.',
            'Al no tener intermediarios, el valor que pagas va a la finca y a la cosecha, no a la cadena de distribución.',
          ],
        },
        {
          h2: 'Y el sabor',
          paragraphs: [
            'La misma altura que hace más lenta la producción es la que le da a la fruta más azúcar y más sabor. Pagas por el cultivo y por el sabor, que van juntos.',
          ],
        },
      ],
      cta: 'Pide tu estuche en línea o por WhatsApp',
    },
    en: {
      title: 'Blueberry prices per box and per kilo | Fresh Pick',
      description: 'High-mountain blueberry prices for 125 g, 250 g and 500 g boxes, and why the kilo costs between COP 60,000 and COP 64,000.',
      h1: 'Why a kilo of Fresh Pick blueberries costs between COP 60,000 and COP 64,000',
      lead: 'A blueberry does not set its own price: the path it takes to your table does. At Fresh Pick the fruit is hand-picked, selected at the farm and travels to Bogotá without a middleman.',
      sections: [
        {
          h2: 'Prices per box',
          paragraphs: [
            'Delivery in Bogotá has a fixed cost of COP 7,000 per order. The minimum order is 500 g in total.',
          ],
          items: [
            '125 g box: COP 8,000',
            '250 g box: COP 15,000',
            '500 g box: COP 30,000',
          ],
        },
        {
          h2: 'Why a kilo costs that',
          paragraphs: [
            'High-altitude fruit is hand-picked, plant by plant and berry by berry. That takes time, and only fruit at its best is taken. For that reason, the yield per plant is lower than with machine harvest or in lowland farms.',
            'With no middlemen, the value you pay goes to the farm and the harvest, not to the distribution chain.',
          ],
        },
        {
          h2: 'And the flavor',
          paragraphs: [
            'The same altitude that makes production slower is what gives the fruit more sugar and more flavor. You pay for the growing and the flavor, which go together.',
          ],
        },
      ],
      cta: 'Order your box online or on WhatsApp',
    },
  },
  {
    path: '/calidad',
    es: {
      title: 'Cómo medimos la calidad de un arándano | Fresh Pick',
      description: 'Calibre, firmeza, pruina, grados Brix y sabor intenso: los atributos con los que medimos cada arándano de Fresh Pick.',
      h1: 'Los atributos con los que medimos un arándano',
      lead: 'Calibre, firmeza, pruina y grados Brix son los atributos que cualquier productor de arándano mide. El quinto, sabor intenso, es el que más nos importa, porque es el que notas al comer.',
      sections: [
        {
          h2: 'Calibre',
          paragraphs: [
            'Es el tamaño del arándano. Un calibre parejo significa que la fruta madura al mismo tiempo y que cada estuche se ve y se come igual.',
          ],
        },
        {
          h2: 'Firmeza',
          paragraphs: [
            'Es el crujido al morder. Un arándano firme dura más en la nevera y no se aplasta al empacar. La firmeza depende de la madurez con que se cosecha.',
          ],
        },
        {
          h2: 'Pruina',
          paragraphs: [
            'Es la capa blanca natural de la piel. Protege la fruta de la humedad y la deshidratación. Si la pruina está intacta, la fruta está bien manejada desde la finca.',
          ],
        },
        {
          h2: 'Grados Brix',
          paragraphs: [
            'Miden el azúcar de la fruta. Un arándano de buena calidad está en una franja de azúcar que se nota al comer, y no es solo dulzor.',
          ],
        },
        {
          h2: 'Sabor intenso',
          paragraphs: [
            'Un arándano puede tener muchos grados Brix y saber solo a agua con azúcar. El sabor intenso viene de equilibrar azúcar y acidez, y de cosechar en el punto correcto. Es lo que buscamos cada semana.',
          ],
        },
      ],
      cta: 'Pide un estuche y compruébalo tú mismo',
    },
    en: {
      title: 'How we measure blueberry quality | Fresh Pick',
      description: 'Size, firmness, bloom, Brix and intense flavor: the attributes we use to measure every Fresh Pick blueberry.',
      h1: 'The attributes we use to measure a blueberry',
      lead: 'Size, firmness, bloom and Brix degrees are attributes any blueberry grower measures. The fifth, intense flavor, matters most to us, because it is what you notice when you eat them.',
      sections: [
        {
          h2: 'Size',
          paragraphs: [
            'The diameter of the berry. An even size means the fruit ripens at the same time and every box looks and eats the same.',
          ],
        },
        {
          h2: 'Firmness',
          paragraphs: [
            'The snap when you bite. A firm blueberry lasts longer in the fridge and does not crush when packed. Firmness depends on the ripeness at which it is picked.',
          ],
        },
        {
          h2: 'Bloom',
          paragraphs: [
            'The natural white coating on the skin. It protects the fruit from moisture and dehydration. If the bloom is intact, the fruit was well handled from the farm onward.',
          ],
        },
        {
          h2: 'Brix degrees',
          paragraphs: [
            'They measure the fruit\u2019s sugar. A good-quality blueberry sits in a sugar range you notice when you eat it, not just sweetness.',
          ],
        },
        {
          h2: 'Intense flavor',
          paragraphs: [
            'A blueberry can have high Brix and still taste only of sugar and water. Intense flavor comes from balancing sugar and acidity, and from picking at the right point. It is what we aim for every week.',
          ],
        },
      ],
      cta: 'Order a box and judge for yourself',
    },
  },
  {
    path: '/arandanos-colombianos-o-importados',
    es: {
      title: 'Arándanos colombianos o importados: qué cambia | Fresh Pick',
      description: 'Qué cambia entre arándanos de la finca en Colombia y arándanos importados: días de viaje, frescura, pruina y sabor.',
      h1: 'Arándanos colombianos o importados: qué cambia en el plato',
      lead: 'La diferencia se nota antes de probarlos: en la capa blanca, en la firmeza y en el olor. Cuanto más viaja una fruta, menos le queda de las tres.',
      sections: [
        {
          h2: 'El tiempo de viaje',
          paragraphs: [
            'Un arándano importado puede pasar días en un camión, un avión y un depósito antes de llegar al supermercado. Un arándano de la finca llega a Bogotá pocos días después de la cosecha, empacado en la finca.',
          ],
        },
        {
          h2: 'Qué le pasa a la fruta en el camino',
          paragraphs: [
            'Con cada día de viaje, la fruta pierde humedad y pruina, y se ablanda. Por eso algunas fruta importada llega firme pero sin sabor: se cosechó antes de tiempo para aguantar el viaje.',
          ],
        },
        {
          h2: 'Cómo reconocer frescura en el mercado',
          paragraphs: [
            'Mira la pruina: debe ser blanca y pareja. Revisa la firmeza sin apretar. Huele el estuche: un arándano fresco huele a fruta, no a cartón ni a humedad.',
          ],
        },
        {
          h2: 'La temporada',
          paragraphs: [
            'La fruta de la finca sigue su propio calendario de cosecha. Cuando la fruta importada llega de otro hemisferio, la de Colombia se cosecha en la temporada local.',
          ],
        },
      ],
      cta: 'Pide arándanos de la finca con entrega en Bogotá',
    },
    en: {
      title: 'Colombian or imported blueberries: what changes | Fresh Pick',
      description: 'What changes between farm-grown Colombian blueberries and imported ones: travel days, freshness, bloom and flavor.',
      h1: 'Colombian or imported blueberries: what changes on the plate',
      lead: 'The difference shows before you taste them: in the white coating, in the firmness and in the smell. The longer a fruit travels, the less it keeps of all three.',
      sections: [
        {
          h2: 'Travel time',
          paragraphs: [
            'An imported blueberry can spend days in a truck, a plane and a warehouse before it reaches the supermarket. A farm blueberry reaches Bogotá a few days after harvest, packed at the farm.',
          ],
        },
        {
          h2: 'What happens to the fruit on the way',
          paragraphs: [
            'With each travel day, the fruit loses moisture and bloom and softens. That is why some imported fruit arrives firm but without flavor: it was picked early so it could survive the trip.',
          ],
        },
        {
          h2: 'How to recognize freshness in the market',
          paragraphs: [
            'Look at the bloom: it should be white and even. Check firmness without squeezing. Smell the box: a fresh blueberry smells of fruit, not of cardboard or damp.',
          ],
        },
        {
          h2: 'The season',
          paragraphs: [
            'Farm fruit follows its own harvest calendar. While imported fruit arrives from the other hemisphere, Colombian fruit is harvested in the local season.',
          ],
        },
      ],
      cta: 'Order farm blueberries delivered in Bogotá',
    },
  },
  {
    path: '/como-pedir',
    es: {
      title: 'Cómo pedir arándanos a domicilio en Bogotá | Fresh Pick',
      description: 'Pasos para pedir arándanos de la finca a domicilio en Bogotá: formato, dirección, día de entrega, pago y confirmación.',
      h1: 'Cómo pedir arándanos a domicilio en Bogotá, paso a paso',
      lead: 'Eliges el formato, nos das tu dirección, escoges el martes o el miércoles que te sirve y pagas por transferencia, Bre-B o tarjeta. Te llega entre las 8 de la mañana y las 3 de la tarde.',
      sections: [
        {
          h2: 'Los pasos',
          paragraphs: [
            'Sigue este orden. Cada paso tiene un solo objetivo.',
          ],
          items: [
            '1. Elige el formato: estuche de 125 g, 250 g o 500 g. El pedido mínimo es de 500 g en total.',
            '2. Revisa el carrito: verás el subtotal, el domicilio de $7.000 y el total.',
            '3. Llena tus datos de entrega: nombre, celular, correo y dirección en Bogotá.',
            '4. Elige forma de pago: transferencia, Bre-B o pago en línea con tarjeta, PSE o Nequi. El pago en línea tiene una comisión del 6%.',
            '5. Acepta las condiciones de entrega y confirma el pedido.',
          ],
        },
        {
          h2: 'Zona y días de entrega',
          paragraphs: [
            'Entregamos solo en Bogotá D.C., los martes y miércoles de 8:00 a.m. a 3:00 p.m. La primera fecha disponible es 8 días después de hacer el pedido, según tu dirección y la ruta del domiciliario.',
            'No hacemos entregas el mismo día. Estaremos cerrados el 24, 25 y 31 de diciembre y el 1 de enero.',
          ],
        },
        {
          h2: 'Si tienes dudas',
          paragraphs: [
            'Si tu dirección queda fuera de la zona o tienes una pregunta antes de pagar, escríbenos por WhatsApp. Te respondemos antes de cobrarte.',
          ],
        },
      ],
      cta: 'Empezar mi pedido',
    },
    en: {
      title: 'How to order blueberries for delivery in Bogotá | Fresh Pick',
      description: 'Steps to order farm blueberries for home delivery in Bogotá: size, address, delivery day, payment and confirmation.',
      h1: 'How to order blueberries for delivery in Bogotá, step by step',
      lead: 'You choose the size, give us your address, pick the Tuesday or Wednesday that suits you and pay by bank transfer, Bre-B or card. It arrives between 8 a.m. and 3 p.m.',
      sections: [
        {
          h2: 'The steps',
          paragraphs: [
            'Follow this order. Each step has one purpose.',
          ],
          items: [
            '1. Choose the size: a 125 g, 250 g or 500 g box. The minimum order is 500 g in total.',
            '2. Review the cart: you will see the subtotal, the COP 7,000 delivery fee and the total.',
            '3. Fill in your delivery details: name, mobile, email and address in Bogotá.',
            '4. Choose a payment method: bank transfer, Bre-B, or online payment by card, PSE or Nequi. Online payment carries a 6% fee.',
            '5. Accept the delivery terms and confirm the order.',
          ],
        },
        {
          h2: 'Area and delivery days',
          paragraphs: [
            'We deliver only in Bogotá D.C., on Tuesdays and Wednesdays from 8:00 a.m. to 3:00 p.m. The first available date is 8 days after you place the order, depending on your address and the courier\u2019s route.',
            'We do not deliver the same day. We will be closed on December 24, 25 and 31 and on January 1.',
          ],
        },
        {
          h2: 'If you have questions',
          paragraphs: [
            'If your address is outside the area or you have a question before paying, write to us on WhatsApp. We will answer before we charge you.',
          ],
        },
      ],
      cta: 'Start my order',
    },
  },
  {
    path: '/suscripcion',
    es: {
      title: 'Suscripción mensual de arándanos | Fresh Pick',
      description: 'Cómo funcionan los planes mensuales de arándanos a domicilio en Bogotá: entregas semanales o quincenales, pausa y cancelación por WhatsApp.',
      h1: 'Cómo funciona un mes de arándanos',
      lead: 'Cuatro planes mensuales de 2.000 g, con entregas semanales o quincenales, desde $132.000 al mes. Sin contrato de permanencia.',
      sections: [
        {
          h2: 'Los planes',
          paragraphs: [
            'Plan Mensual Fresco: 2.000 g al mes en 4 entregas de 500 g, por $144.000. Para el consumo semanal de un hogar.',
            'Plan Mensual Salud: 2.000 g al mes en 2 entregas de 1.000 g, por $132.000. Para familias con entregas quincenales.',
            'Plan Mensual Flexible Fresco: 2.000 g al mes en 8 entregas de 250 g, por $152.000. Para personas solas o parejas que quieren fruta cada semana.',
          ],
        },
        {
          h2: 'Cómo se activa',
          paragraphs: [
            'Escoges el plan y lo activamos contigo por WhatsApp, con tu dirección principal. Hoy la activación es manual, una por una, para confirmar la zona y las fechas de cada entrega.',
          ],
        },
        {
          h2: 'Pausar o cancelar',
          paragraphs: [
            'Puedes pausar o cancelar cuando quieras, escribiéndonos por WhatsApp. No hay contrato de permanencia.',
          ],
        },
        {
          h2: 'Festivos y Navidad',
          paragraphs: [
            'Las entregas se hacen los martes y miércoles de 8:00 a.m. a 3:00 p.m. Si una entrega cae en un día que no atendemos, la movemos al siguiente día de entrega disponible.',
            'En Navidad y Año Nuevo estaremos cerrados el 24, 25 y 31 de diciembre y el 1 de enero. Esas entregas se reprograman al día de entrega siguiente.',
          ],
        },
      ],
      cta: 'Quiero activar mi plan por WhatsApp',
    },
    en: {
      title: 'Monthly blueberry subscription | Fresh Pick',
      description: 'How the monthly blueberry plans for home delivery in Bogotá work: weekly or bi-weekly deliveries, pause and cancel on WhatsApp.',
      h1: 'How a month of blueberries works',
      lead: 'Four monthly plans of 2,000 g, with weekly or bi-weekly deliveries, from COP 132,000 a month. No long-term contract.',
      sections: [
        {
          h2: 'The plans',
          paragraphs: [
            'Fresh Monthly Plan: 2,000 g a month in 4 deliveries of 500 g, for COP 144,000. For a household\u2019s weekly use.',
            'Health Monthly Plan: 2,000 g a month in 2 deliveries of 1,000 g, for COP 132,000. For families who prefer bi-weekly deliveries.',
            'Flexible Fresh Monthly Plan: 2,000 g a month in 8 deliveries of 250 g, for COP 152,000. For single people or couples who want fruit every week.',
          ],
        },
        {
          h2: 'How it starts',
          paragraphs: [
            'You choose a plan and we activate it with you on WhatsApp, using your main address. Activation is manual today, one by one, so we can confirm the area and the date of each delivery.',
          ],
        },
        {
          h2: 'Pausing or cancelling',
          paragraphs: [
            'You can pause or cancel any time by writing to us on WhatsApp. There is no long-term contract.',
          ],
        },
        {
          h2: 'Holidays and Christmas',
          paragraphs: [
            'Deliveries are made on Tuesdays and Wednesdays from 8 a.m. to 3 p.m. If a delivery falls on a day we do not operate, we move it to the next available delivery day.',
            'At Christmas and New Year we are closed on December 24, 25 and 31 and on January 1. Those deliveries are rescheduled to the next delivery day.',
          ],
        },
      ],
      cta: 'I want to activate my plan on WhatsApp',
    },
  },
  {
    path: '/garantia',
    es: {
      title: 'Garantía de frescura | Fresh Pick',
      description: 'Qué pasa si la fruta no llega en buen estado: reemplazo o reembolso, cómo pedirlo por WhatsApp y en cuánto tiempo respondemos.',
      h1: 'Si la fruta no llega como esperas',
      lead: 'Garantizamos arándanos frescos o te los reemplazamos. Si al recibir tu pedido la fruta no cumple el estándar de calidad que prometemos, escríbenos y lo resolvemos.',
      sections: [
        {
          h2: 'Qué cubre',
          paragraphs: [
            'Cubrimos la fruta que al abrir el estuche no está firme, no tiene la pruina intacta o no sabe como debería.',
          ],
        },
        {
          h2: 'Qué no cubre',
          paragraphs: [
            'No cubrimos fruta que se guardó más de dos semanas fuera de la nevera, ni fruta que se mojó o se maltrató después de la entrega.',
          ],
        },
        {
          h2: 'Cómo se pide',
          paragraphs: [
            'Escríbenos por WhatsApp con el número de tu pedido y una foto del estuche. Lo revisamos y te decimos el paso siguiente.',
          ],
        },
        {
          h2: 'Qué te ofrecemos',
          paragraphs: [
            'Reemplazamos la fruta en la siguiente ruta de entrega, o te devolvemos el dinero según prefieras. Te confirmamos el plazo al revisar tu caso.',
          ],
        },
      ],
      cta: 'Escríbenos por WhatsApp si tu pedido llegó mal',
    },
    en: {
      title: 'Freshness guarantee | Fresh Pick',
      description: 'What happens if the fruit does not arrive in good condition: replacement or refund, how to ask on WhatsApp and how fast we reply.',
      h1: 'If the fruit does not arrive the way you expect',
      lead: 'We guarantee fresh blueberries or we replace them. If the fruit does not meet the quality standard we promise when your order arrives, write to us and we will sort it out.',
      sections: [
        {
          h2: 'What it covers',
          paragraphs: [
            'We cover fruit that, when you open the box, is not firm, does not have its bloom intact or does not taste as it should.',
          ],
        },
        {
          h2: 'What it does not cover',
          paragraphs: [
            'We do not cover fruit that was kept more than two weeks outside the fridge, or fruit that got wet or was damaged after delivery.',
          ],
        },
        {
          h2: 'How to ask',
          paragraphs: [
            'Write to us on WhatsApp with your order number and a photo of the box. We review it and tell you the next step.',
          ],
        },
        {
          h2: 'What we offer',
          paragraphs: [
            'We replace the fruit on the next delivery route, or refund you, whichever you prefer. We confirm the timing when we review your case.',
          ],
        },
      ],
      cta: 'Write to us on WhatsApp if your order arrived badly',
    },
  },
  {
    path: '/que-hacer-con-500-gramos',
    es: {
      title: 'Qué hacer con 500 gramos de arándanos en una semana | Fresh Pick',
      description: 'Un plan de siete días para usar un estuche de 500 g de arándanos: desayunos, batidos, compota y cómo conservarlos.',
      h1: 'Qué hacer con 500 gramos de arándanos en una semana',
      lead: 'Abrir un estuche de 500 gramos es abrir cinco desayunos y una merienda. Este plan reparte la fruta para que no se pierda ni un arándano.',
      sections: [
        {
          h2: 'Plan de la semana',
          paragraphs: [
            'Lunes: un bowl con yogur natural, unos arándanos y avena.',
            'Miércoles: un batido de arándanos con plátano y leche o bebida de avena.',
            'Viernes: si queda fruta, una compota para el fin de semana, o congela lo que te sobre.',
          ],
        },
        {
          h2: 'Para que dure toda la semana',
          paragraphs: [
            'Guarda el estuche en la nevera, sin lavarlo, hasta el momento de usarlo. Lava solo la porción que vas a comer. Lo que no vayas a usar en los primeros días, congélalo siguiendo la guía de conservación.',
          ],
        },
        {
          h2: 'Ideas para seguir',
          paragraphs: [
            'Revisa las recetas del sitio para más ideas: bowl de yogur, batido de avena, compota y muffins de arándanos.',
          ],
        },
      ],
      cta: 'Pide tu estuche de 500 g',
    },
    en: {
      title: 'What to do with 500 grams of blueberries in a week | Fresh Pick',
      description: 'A seven-day plan for a 500 g box of blueberries: breakfasts, smoothies, compote and how to store them.',
      h1: 'What to do with 500 grams of blueberries in a week',
      lead: 'Opening a 500-gram box means five breakfasts and a snack. This plan spreads the fruit out so that not one blueberry goes to waste.',
      sections: [
        {
          h2: 'The week plan',
          paragraphs: [
            'Monday: a bowl with plain yogurt, some blueberries and oats.',
            'Wednesday: a blueberry smoothie with banana and milk or oat drink.',
            'Friday: if fruit is left, a compote for the weekend, or freeze what remains.',
          ],
        },
        {
          h2: 'To make it last the whole week',
          paragraphs: [
            'Keep the box in the fridge, unwashed, until you use it. Wash only the portion you are going to eat. Freeze what you will not use in the first days, following the storage guide.',
          ],
        },
        {
          h2: 'More ideas',
          paragraphs: [
            'Browse the recipes on the site for more ideas: yogurt bowl, oat smoothie, compote and blueberry muffins.',
          ],
        },
      ],
      cta: 'Order your 500 g box',
    },
  },
];

export const GUIDE_PATHS = GUIDES.map(g => g.path);
