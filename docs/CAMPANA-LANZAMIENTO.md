# Campaña de lanzamiento: tienda en línea Fresh Pick Fruits

**"Arándanos Premium de Sabor Intenso"** · 8 de diciembre de 2026 – 3 de enero de 2027 · Bogotá D.C. · sin pauta pagada

> Resumen: dar a conocer que ya se pueden pedir arándanos de alta montaña de Guasca, directos del productor, en línea y con entrega a domicilio en Bogotá, y convertir esa atención en los primeros pedidos usando solo canales propios, comunidad y alianzas.

---

## 1. Resumen de la campaña

| | |
|---|---|
| **Eslogan** | **Arándanos Premium de Sabor Intenso** (el de la marca, ya en la portada del sitio). Va en todas las piezas: cierre de reels, banner, tarjetas con QR y firma de los mensajes. |
| **Objetivo principal** | **40 pedidos pagados de clientes nuevos** entre el 8 dic y el 3 ene. |
| **Objetivos secundarios** | 15 clientes que repiten en la ventana · 10 reseñas reales en Google · 300 contactos nuevos en la lista de difusión de WhatsApp · 5 solicitudes de plan mensual. |
| **Código de campaña (UTM)** | `utm_campaign=lanzamiento-2026` |

La meta de 40 es una base razonable sin pauta (≈10 por semana). Antes de arrancar, ajustarla con: (a) los pedidos de las últimas 4 semanas en `/admin` y (b) cuántos kilos puede alistar poscosecha por miércoles y jueves.

### Fechas que mandan la campaña

Con las reglas actuales (`src/lib/pricing.ts`: entrega mínimo 8 días hábiles después, solo miércoles y jueves, cerrado 24, 25 y 31 dic y 1 ene):

| Pedido hecho | Primera entrega posible |
|---|---|
| hasta el **martes 15 dic** | miércoles 23 dic (última antes de Navidad) |
| 16 – 22 dic | miércoles 30 dic (última del año) |
| 23 dic – 29 dic | miércoles 6 / jueves 7 ene |

Esto quiere decir que **el mensaje de "arándanos para Navidad" solo sirve hasta el 15 de diciembre**. Desde el 16 el mensaje pasa a "fin de año" y desde el 23 a "propósitos de año nuevo". (Si se decide abrir los martes 22 y 29 dic como excepción, pendiente del traspaso, cambia esta tabla.)

---

## 2. Público

Los arándanos los consumen todas las edades, y en especial **niños y adultos mayores**. La campaña habla a cuatro públicos; los dos primeros son los que más pesan.

### 2.1 Familias con niños (principal)
> Mamás y papás de 28 a 45 años, estratos 4 a 6 (Chapinero, Usaquén, Cedritos, Salitre, Suba alta, Teusaquillo, Modelia), que buscan una fruta que a los niños les guste, que se coma sin pelar ni picar y que sirva para la lonchera, el desayuno y la merienda. Ya compran arándanos en el supermercado. Se enteran por Instagram, grupos de WhatsApp del conjunto y del colegio, y por recomendación de otras mamás.

- **Lo que les importa:** que al niño le guste (sabor dulce, sin acidez), que sea práctica (lista para lavar y comer) y saber de dónde viene.
- **Ángulo:** "La merienda que los niños sí se comen" · loncheras · recetas fáciles con niños (smoothies, avena, yogur con arándanos; ya están en la biblioteca de recetas).
- **Piezas propias:** reel de niños comiendo arándanos (solo con autorización escrita de los padres; mejor manos y lonchera que caras), carrusel "5 ideas de lonchera con arándanos".
- **Cuidado obligatorio:** en menores de 4 años los arándanos enteros pueden causar atragantamiento. Toda pieza dirigida a niños pequeños debe mostrarlos **cortados por la mitad o aplastados**, y nunca un niño pequeño comiendo arándanos enteros solo.

### 2.2 Adultos mayores y quienes les compran (principal)
Aquí hay **dos públicos distintos**:

**a) El adulto mayor que compra para sí (60+ años)**
> Personas de 60 años o más, en casa entre semana, que ya incluyen arándanos en su alimentación diaria (a menudo por recomendación de su médico o nutricionista) y los compran con frecuencia. Prefieren llamar o escribir por WhatsApp antes que comprar en un sitio web. Se informan por Facebook, WhatsApp (familia, parroquia, grupos del barrio) y radio.

**b) Los hijos que les compran (35 a 55 años)**
> Hijos e hijas que hacen el mercado o los pedidos de sus papás, muchas veces desde otra parte de la ciudad. Les importa que llegue sin que el papá o la mamá tenga que salir, y poder pagar en línea por ellos.

- **Lo que les importa:** fruta fresca y suave de buen sabor, entrega a la puerta, trato amable, poder pedir por WhatsApp o teléfono, que se cobre bien y sin complicaciones.
- **Ventaja natural:** las entregas son **miércoles y jueves de 8:00 a.m. a 3:00 p.m.**, cuando la mayoría de los adultos mayores está en casa.
- **Ángulo:** "Fruta fresca de la finca, sin salir de casa" · "Pídeselos a tus papás y llegan a su puerta" (para los hijos: la dirección de entrega puede ser distinta a la de quien paga).
- **Canales propios:** WhatsApp con atención por mensaje o llamada (pedido asistido: el equipo lo crea como pedido manual en `/admin`), Facebook (más que Instagram), grupos de parroquia, clubes y centros de día del adulto mayor, cajas de compensación, consultorios de nutricionistas y geriatras (tarjeta con QR y número de WhatsApp).
- **Formato de las piezas:** letra grande, el número de WhatsApp visible, pocos pasos y sin jerga ("pago en línea" → "puede pagar con tarjeta, PSE, Nequi o transferencia").
- **Producto que encaja:** estuche de 500 g o 1 kg semanal, y luego un **plan mensual** (se adapta bien a quien come arándanos a diario).
- **Lo que no se dice:** nada de "previene", "mejora la memoria", "controla el azúcar" ni otras promesas de salud. Se puede decir que "muchos los incluyen en su desayuno diario" o que "son una fruta fresca y fácil de comer"; lo que recomiende un médico lo dice el médico, no la marca.

### 2.3 Quien regala en diciembre (secundario)
> Personas y pequeñas empresas que buscan un detalle saludable y local para Navidad (canasta de fique, estuches, miel y mermelada). Incluye a **hijos y nietos que regalan a los abuelos**.

### 2.4 Gente con propósito saludable (para enero)
Deportistas, gimnasios, yoga y pacientes de nutricionistas.

### Qué les preocupa y cómo responde Fresh Pick

| Dolor / motivación | Público | Cómo responde Fresh Pick |
|---|---|---|
| "En el súper están blandos o vienen de lejos" | Todos | Cosechados a mano en Guasca y entregados en días, no semanas. |
| "No sé de dónde viene la fruta" | Todos | Venta directa del productor, con nombre y finca. |
| "Al niño no le gusta la fruta" / "necesito algo para la lonchera" | Familias | Arándanos dulces, sin pelar ni picar, listos para la lonchera. |
| "Ya no salgo tanto a mercar" / "comprar por internet me complica" | Adultos mayores | Pedido por WhatsApp o llamada, entrega a la puerta entre semana en horario de día. |
| "Mis papás viven lejos y quiero que coman bien" | Hijos de adultos mayores | Pides y pagas tú; llega a la dirección de ellos. |
| "No tengo tiempo de ir a comprar" | Familias, hijos | Pedido en línea, pago con tarjeta, PSE o Nequi, entrega a domicilio. |
| "Quiero regalar algo distinto" | Regalos | Canasta artesanal de fique y productos de la finca. |

Etapa: la mayoría está en **conocimiento** (no sabe que la marca existe). Por eso la campaña combina dar a conocer (semana 1) con un llamado directo a pedir en cada pieza. Los adultos mayores que ya consumen arándanos a diario son los más cercanos a **comprar de forma recurrente**: son el mejor público para los planes mensuales en la semana 4.

---

## 3. Mensajes

**Eslogan:** Arándanos Premium de Sabor Intenso.

**Mensaje central** (lo que explica el eslogan):
> Arándanos de alta montaña, cosechados a mano en nuestra finca de Guasca y llevados a tu puerta en Bogotá. Ya puedes pedirlos en línea.

| Mensaje de apoyo | Prueba |
|---|---|
| **Frescos de verdad:** del arbusto a tu casa en pocos días. | Fotos y videos de la cosecha (video diario ya activo); fecha de cosecha en la publicación. |
| **Directo del productor:** sin intermediarios, precio justo. | 500 g a $30.000 COP ($60/g); tabla de precios en `/arandanos-a-domicilio-bogota`. |
| **Cultivados con estándares:** a más de 2.800 m.s.n.m., polinización natural, sin ceras artificiales. | Certificaciones GLOBALG.A.P., GRASP e ICA (mostrar el certificado o número). |
| **Fácil de pedir:** en línea, pago seguro y entrega miércoles o jueves. | Recorrido de pedido en 3 pasos (video de pantalla). |

**Llamado a la acción:** "Haz tu pedido en freshpickfruits.com" (o "Escríbenos por WhatsApp").

**Lo que NO se dice** (ver `docs/KEYWORDS.md`): "orgánicos", "sin pesticidas", promesas de salud o médicas ("cura", "previene"), ni testimonios inventados. "Sin residuos químicos" solo si hay análisis que lo respalde.

### Tono por canal
- **WhatsApp:** cercano y personal, en primera persona ("Somos la familia de Fresh Pick…"). Corto, un solo enlace.
- **Instagram / Facebook / TikTok:** visual, finca y manos, texto mínimo en pantalla.
- **Google (Ficha y sitio):** informativo: precio, zona, días de entrega.
- **Correo a empresas y aliados:** formal y breve, con propuesta concreta.

---

## 4. Canales (sin pauta)

| Canal | Por qué | Formatos | Esfuerzo |
|---|---|---|---|
| **WhatsApp** (contactos propios, lista de difusión, estados) | Es donde está la primera ola de clientes: conocidos y recomendados. Convierte mejor que cualquier red. | Mensaje de lanzamiento personal, estados diarios, catálogo de WhatsApp Business, respuesta automática con enlace. | Bajo |
| **Grupos de conjuntos residenciales y del barrio** | La fruta a domicilio se recomienda entre vecinos. | Mensaje de un vecino o cliente (no spam), oferta de "pedido de conjunto" el mismo día de entrega. | Medio |
| **Instagram + Facebook orgánico** | Muestra la finca y genera confianza. El video diario ya se publica solo. | 3 reels/semana, historias diarias, 1 carrusel/semana, colaboraciones ("Collab") con aliados. | Medio |
| **Ficha de Google + reseñas** | Quien busca "arándanos a domicilio Bogotá" decide por reseñas y mapa. | Ficha completa, fotos reales, publicaciones semanales, pedido de reseña tras cada entrega. | Bajo |
| **Sitio y SEO** (ya trabajado) | Página de Bogotá, recetas y noticias ya posicionan. | Banner de lanzamiento, aviso de fechas, 2 artículos propios. | Bajo |
| **Alianzas locales** (cafés, panaderías, gimnasios, estudios de yoga, nutricionistas) | Prestan su audiencia a cambio de producto o comisión, sin pagar pauta. | Degustación, código o enlace con UTM del aliado, publicación conjunta. | Alto |
| **Microcreadores por canje** (2–5k a 30k seguidores, cocina/bienestar en Bogotá) | Alcance y prueba social a cambio de producto. | 1 reel o 3 historias con enlace. Deben marcar #publicidad o "colaboración". | Medio |
| **Prensa local y comunitaria** | Historia de una finca de Guasca que vende directo en Bogotá. | Nota de prensa a medios locales de Cundinamarca y Bogotá, emisoras comunitarias, boletines de barrio. | Medio |
| **Ferias y mercados de Navidad** (opcional) | Prueba en persona y venta de regalos. | Stand con degustación y QR al sitio. | Alto |

**Oferta de lanzamiento (sin gastar en pauta):** la regla del sitio es que **no hay domicilio gratis** ($7.000 siempre, `src/lib/pricing.ts`). Por eso la oferta recomendada es **un regalo en el primer pedido de 1 kg o más** (mermelada o miel de la finca), que se agrega a mano al alistar. No requiere cambios en el sitio ni en el cobro.

**Referidos:** "Comparte con un vecino: si pide, tu próximo pedido lleva un regalo de la finca." Se controla con el campo "¿Cómo nos conociste?" → "Recomendación" y el nombre de quien recomendó en las notas.

---

## 4b. Herramientas y material con que contamos

Hay **gran variedad de fotos y videos reales** de la finca. Esto es la principal ventaja de la campaña sin pauta: lo real (manos, cosecha, paisaje de Guasca) genera más confianza que cualquier imagen generada.

| Herramienta | Para qué usarla en esta campaña |
|---|---|
| **Pomelli** (Google Labs) | Darle la URL `www.freshpickfruits.com` para que arme el "ADN de marca" (colores, tono, logo) y genere publicaciones y piezas de campaña **a partir de nuestras fotos reales**. Ideal para las piezas de la sección 6: banner, carrusel "Cómo pedir", recordatorios de fecha límite y canasta de regalo. Revisar cada texto con la lista "Lo que NO se dice". |
| **Gemini** | Variaciones de textos (5 versiones de cada mensaje de WhatsApp o pie de foto), guiones de reels de 30–45 s, adaptar textos a inglés si hace falta, y respuestas rápidas a preguntas de clientes. |
| **NotebookLM** | Cargar este documento, `PROYECTO.md`, `docs/KEYWORDS.md` y la lista de precios. Sirve como "manual de la campaña" que el equipo consulta ("¿hasta cuándo se puede pedir para Navidad?", "¿qué no podemos decir?") y para crear un resumen en audio para quien atiende WhatsApp y entregas. |
| **Instinct** | Ya envía el video diario por correo y el sitio lo publica solo en la página, Facebook e Instagram (`api/cron/video-diario.ts`). **Durante la campaña cada video cierra automáticamente con el eslogan** y cuenta en GA4 como `lanzamiento-2026`. Tarea extra: pedirle a Instinct videos con los temas de la semana (familias, adultos mayores, regalos). |
| **Instagram / Facebook** (Meta Business Suite) | Canal de publicación. Las publicaciones de campaña salen desde Admin → Redes; Meta Business Suite queda para historias, respuestas automáticas por palabra clave ("precio", "domicilio", "pedido" → enlace y WhatsApp) y "Collab" con aliados. |
| **Banco de fotos y videos** | Organizar una carpeta por tema antes del 7 dic: *cosecha*, *finca/paisaje*, *empaque*, *estuches*, *canasta de regalo*, *entrega en Bogotá*, *recetas*. Elegir de ahí las 8–10 fotos para la Ficha de Google (solo fotos reales, no generadas). |

Regla para todo lo generado con IA: puede ayudar a diseñar y redactar, pero **no reemplaza fotos del producto** (la fruta que se ve debe ser la nuestra) y todo texto pasa por la revisión de afirmaciones de la sección 3.

### Cuál usar: recomendación

Con poco tiempo y sin pauta, **no hace falta usar todas**. El equipo base es:

1. **Pomelli: la herramienta principal para producir piezas.** Es la única que diseña con la identidad de la marca y con nuestras fotos, y entrega piezas listas para publicar. Ahorra más horas que las demás.
2. **Gemini: textos y guiones.** Todo lo que es palabra: mensajes de WhatsApp, pies de foto, guiones de reels, respuestas a clientes.
3. **Meta Business Suite: publicar y programar** Instagram y Facebook juntos.

**NotebookLM** es opcional: vale la pena si más de una persona atiende clientes o produce contenido (lo arma una vez y queda de consulta). Si lo hace una sola persona, se puede saltar.

### Flujo de trabajo

**Una sola vez (antes del 7 dic, unas 3 horas):**

| Paso | Herramienta | Resultado |
|---|---|---|
| 1. Ordenar fotos y videos por tema y marcar los 20 mejores | Google Drive / Google Fotos | Carpeta "Lanzamiento 2026" lista para subir |
| 2. Crear el ADN de marca con la URL del sitio; revisar colores, logo y tono; poner el eslogan **Arándanos Premium de Sabor Intenso** | Pomelli | Marca configurada: todo lo que salga ya viene con nuestra identidad |
| 3. Abrir un chat (o "Gem") de Gemini con las instrucciones fijas: eslogan, mensaje central, precios, fechas límite, lista "Lo que NO se dice" y tono por canal (sección 3) | Gemini | Asistente de textos que no hay que explicar cada vez |
| 4. (Opcional) Cargar este plan, `PROYECTO.md` y `KEYWORDS.md` | NotebookLM | Manual de consulta + resumen en audio para el equipo |

**Cada semana (lunes, unas 2–3 horas en bloque):**

| Paso | Herramienta | Qué se hace |
|---|---|---|
| 1. Revisar | `/admin` + GA4 | 20 min: pedidos de la semana, qué canal trajo más (campo "¿Cómo nos conociste?" y UTM). Decidir qué repetir. |
| 2. Escribir | Gemini | Pedirle los textos de la semana según el calendario (sección 5): 3 pies de reel, 1 carrusel, historias, mensaje de WhatsApp y recordatorios. Elegir la mejor de 3 versiones. |
| 3. Diseñar | Pomelli | Subir las fotos elegidas y generar carrusel, banner, historias y piezas de recordatorio con los textos de Gemini. Ajustar y descargar. |
| 4. Editar video | Opus Clip → CapCut | Pasar el video largo de la semana por Opus Clip, elegir 3 clips, retocarlos en CapCut con la plantilla de cierre (eslogan + "Pide en freshpickfruits.com") y programarlos en Meta Business Suite. |
| 5. Revisar | Una persona distinta a quien produjo | Lista de control: fechas correctas, precio correcto, eslogan, enlace con UTM, nada de "orgánico" ni promesas de salud. |
| 6. Programar | Meta Business Suite | Dejar programadas todas las publicaciones de IG y FB de la semana, con el enlace UTM de la sección 7. |
| 7. WhatsApp | WhatsApp Business | Dejar listos en "respuestas rápidas" los mensajes de la semana; los estados se suben a diario (5 min). |

**Cada día (15–20 min):** responder comentarios y mensajes, subir un estado de WhatsApp, y el día después de cada entrega enviar el pedido de reseña.

**Quién hace qué** (ajustar a las personas reales):

| Rol | Tareas |
|---|---|
| Responsable de campaña (dueño) | Revisión del lunes, aprobar piezas, alianzas y creadores |
| Contenido | Gemini + Pomelli + edición de reels + programación |
| Atención (WhatsApp) | Mensajes, estados, pedidos de reseña, registrar en el pedido cómo nos conoció |

### Lo que ya está automatizado

| Qué | Cómo funciona | Qué hace la persona |
|---|---|---|
| **Publicación de campaña diaria** | Cada mañana (con la tarea del video diario) **Gemini** escribe la publicación del día para Instagram, Facebook y X según el calendario: lunes familias, martes adultos mayores, miércoles frescura de la finca, jueves cómo pedir, viernes regalos, sábado recetas, domingo recordatorio. Calcula sola la fecha límite vigente y "si pides hoy, llega el…". Aplica las reglas de "Lo que NO se dice". Usa una foto real de `public/campana/fotos.json` según el tema del día. Código: `api/_lib/campana.ts`. | Revisar y pulsar **Aprobar y publicar** en Admin → Redes (2 min). X se publica a mano con el botón "Abrir en X". |
| **Video diario con eslogan** | Instinct → Gmail → sitio → Facebook e Instagram, ahora con el cierre "Arándanos Premium de Sabor Intenso. Pide en freshpickfruits.com" y UTM de la campaña. | Nada. |
| **Informe del lunes** | Cada lunes llega un correo con pedidos, ventas, clientes nuevos y que repiten, pedidos por canal y avance hacia la meta de 40, más un resumen y 2 acciones sugeridas por Gemini. Código: `api/_lib/informe.ts`. | Leerlo (5 min) y pegarlo como fuente nueva en NotebookLM. |
| **Botones manuales** | En Admin → Redes: "Preparar la de hoy" y "Enviar informe ahora". | Solo si se quiere adelantar. |

Para activar todo hace falta: (1) fusionar estos cambios a `main`; (2) que ya existan en Vercel `GEMINI_API_KEY`, `META_PAGE_TOKEN`, `META_PAGE_ID`, `META_IG_USER_ID`, `RESEND_API_KEY` y `EMAIL_FROM` (las usa el sitio hoy); (3) opcional: `INFORME_EMAILS` con los correos que reciben el informe (separados por coma); (4) **subir las fotos reales** a `public/campana/` y listarlas en `public/campana/fotos.json`:

```json
[
  { "archivo": "/campana/cosecha-01.jpg", "tema": "cosecha", "descripcion": "manos cosechando arándanos en la finca" },
  { "archivo": "/campana/lonchera-01.jpg", "tema": "lonchera", "descripcion": "lonchera con arándanos y sándwich" }
]
```

Temas que usa el calendario: `cosecha`, `finca`, `empaque`, `estuches`, `canasta`, `entrega`, `recetas`, `lonchera`. Formato JPG (lo exige Instagram), horizontal o cuadrado, menos de 8 MB. Sin fotos, la publicación sale solo en Facebook.

### Nuevo reparto de tareas por herramienta

| Herramienta | Automático | Manual (por semana) |
|---|---|---|
| **Gemini** | Publicación diaria de campaña, textos del video diario, resumen del informe del lunes. | Gem con las reglas de la campaña para: guiones de reels, respuestas a mensajes difíciles, textos para aliados y prensa. |
| **Instinct** | Video diario a la página y redes con el eslogan. | Pedirle los temas de la semana según el público (lonchera, abuelos, regalo). |
| **Pomelli** | — (no tiene conexión automática) | En **una sola sesión el lunes**: carrusel de la semana, historias de fecha límite y piezas para WhatsApp y aliados. Lo bueno que salga se guarda en `public/campana/` para que la publicación diaria lo use. |
| **NotebookLM** | — (no tiene conexión automática) | Cuaderno de la campaña: este plan + cada informe del lunes. Cada lunes: **resumen en audio** para el equipo (5 min de escucha) y preguntas como "¿qué canal trae más adultos mayores?". También sirve para preparar respuestas frecuentes de WhatsApp. |
| **Opus Clip** (60 créditos gratis al mes ≈ 60 minutos de video procesado) | Corta solo los mejores momentos de un video largo, los pone en vertical y les agrega subtítulos. | **1 video largo por semana de 10–15 min** (recorrido por la finca, cosecha contada por el productor, cómo empacamos). De cada uno salen 5–10 clips; se eligen los 3 mejores para los reels de la semana. Así los 60 créditos alcanzan para todo el mes. |
| **CapCut** | — | Retocar los clips de Opus Clip: subtítulos grandes (pensando en adultos mayores), música, y **cierre fijo de 2 s con el eslogan y "Pide en freshpickfruits.com"** guardado como plantilla. También para editar los reels hechos con fotos y videos del banco. |
| **Meta Business Suite** | Respuestas automáticas por palabra clave en Instagram y Facebook. | Historias diarias y "Collab" con aliados. |
| **WhatsApp Business** | Mensaje de bienvenida y de ausencia con el enlace y la fecha límite. | Respuestas rápidas guardadas; pedidos de reseña. |

Con esto el trabajo semanal baja a: **lunes 1,5–2 h** (leer informe, NotebookLM, sesión de Pomelli, video largo → Opus Clip → CapCut, subir fotos) + **2 min diarios** para aprobar la publicación.

---

## 5. Calendario semana a semana

| Semana | Pieza | Canal | Responsable / notas | Estado |
|---|---|---|---|---|
| **0 · 3–7 dic (preparación)** | Comprobar pago en línea en producción (Wompi o Bold) con un pedido real pequeño | Sitio | Finanzas. **Bloquea todo lo demás.** | Pendiente |
| | Ficha de Google completa (borrador en `TRASPASO.md`) + 8–10 fotos reales | Google | Dueño | Pendiente |
| | `VITE_META_PIXEL_ID` en Vercel y revisar eventos `generate_lead` y `purchase` | Medición | Equipo técnico | Pendiente |
| | Banner de lanzamiento en portada y página de Bogotá con la fecha límite de Navidad | Sitio | Equipo técnico | Pendiente |
| | Lista de contactos propios para WhatsApp (meta 300) y etiqueta "Lanzamiento" en WhatsApp Business | WhatsApp | Dueño | Pendiente |
| | Grabar material: cosecha, empaque, entrega, recorrido de pedido en el celular | Todos | Dueño / poscosecha | Pendiente |
| | Lista de 20 aliados y 10 microcreadores; primer contacto | Alianzas | Comercial | Pendiente |
| **1 · 8–14 dic: "Ya llegamos"** | **Mar 8:** mensaje personal de lanzamiento a contactos + estado | WhatsApp | Dueño | |
| | **Mar 8:** reel "De la finca a tu puerta" (cosecha → entrega) + publicación fija | IG / FB / TikTok | | |
| | Mié 9: nota de prensa a medios locales | Prensa | | |
| | Jue 10: carrusel "Cómo pedir en 3 pasos" | IG / FB | | |
| | Jue 10: pieza "Pide por WhatsApp o llámanos" en letra grande, para adultos mayores | Facebook, WhatsApp | Con número visible | |
| | Vie 11: historia con encuesta "¿Cómo te gustan los arándanos?" + enlace | IG | | |
| | Sáb 12: degustación en 1–2 aliados (café o panadería) | Alianzas | Llevar QR con UTM del aliado | |
| | Dom 13: recordatorio "Último día para Navidad: martes 15" | WhatsApp / IG | | |
| | Primeras entregas a microcreadores (canje) | Creadores | Su publicación sale semana 2 | |
| **2 · 15–21 dic: "Regala de la finca"** | **Mar 15:** "Hoy es el último día para recibir el 23" | WhatsApp, IG, banner | Cierre Navidad | |
| | Mié 16: el sitio cambia el aviso a "Entregas 30 de diciembre" | Sitio | | |
| | Reel de la canasta de fique y productos de la finca | IG / FB | | |
| | Correo a 15–20 empresas pequeñas: detalles de fin de año | Correo | Plantilla en la sección 6 | |
| | Publicaciones de microcreadores | Creadores | | |
| | Primeras entregas reales (16 y 17 dic) → pedir reseña y foto al cliente | WhatsApp / Google | Al día siguiente de entregar | |
| | Receta destacada de fin de año (de la biblioteca) | IG / sitio | | |
| | Carrusel "5 ideas de lonchera y merienda con arándanos" (cortados por la mitad para los más pequeños) | IG / FB | Familias | |
| | Mensaje para hijos: "Regálale a tus papás fruta de la finca, llega a su puerta" | WhatsApp, FB | Adultos mayores | |
| | Tarjetas con QR en 3–5 consultorios de nutrición o geriatría, parroquias y clubes del adulto mayor | Alianzas | | |
| **3 · 22–28 dic: "Para cerrar el año"** | **Mar 22:** "Último día para recibir el 30 de diciembre" | WhatsApp, IG | | |
| | Reel de clientes reales (con permiso) o "unboxing" | IG / FB | | |
| | Entregas del 23 dic → reseñas | Google | | |
| | Pausa de publicaciones el 24 y 25 (saludo de Navidad programado) | Todos | | |
| | Artículo propio "Cómo conservar arándanos frescos por más tiempo" | Sitio / IG | Pendiente de `KEYWORDS.md` | |
| **4 · 29 dic – 3 ene: "Año nuevo, buenos hábitos"** | Mensaje "Empieza enero con fruta de la finca: entregas desde el 6 de enero" | WhatsApp, IG | | |
| | Presentar los planes mensuales a quienes ya compraron (empezar por adultos mayores que compran cada semana) | WhatsApp / llamada | `/planes-mensuales` | |
| | Artículo "Ideas de desayuno con arándanos" (sin promesas de salud) | Sitio / IG | | |
| | **Dom 3 ene:** cierre, conteo de resultados y decisión de qué sigue | Interno | Ver sección 7 | |

Dependencias clave: el **pago en línea en producción** y la **Ficha de Google** deben estar listos antes del 8 dic; los creadores reciben producto en la semana 1 para publicar en la 2; las reseñas solo empiezan tras las entregas del 16–17 dic.

---

## 6. Piezas que hay que producir

| Pieza | Contenido | Prioridad | Para cuándo |
|---|---|---|---|
| Mensaje de lanzamiento por WhatsApp | Ver borrador abajo | Imprescindible | 7 dic |
| Banner del sitio | "Ya puedes pedir en línea · Para Navidad pide hasta el 15 de dic" | Imprescindible | 7 dic |
| Reel "De la finca a tu puerta" (30–45 s) | Cosecha a mano → empaque → entrega en Bogotá → pantalla del sitio | Imprescindible | 7 dic |
| Carrusel "Cómo pedir en 3 pasos" | Elegir estuche → fecha → pagar | Imprescindible | 9 dic |
| Mensaje para pedir reseña | Gracias + enlace directo a reseñas de Google | Imprescindible | 15 dic |
| Fotos reales para la Ficha de Google (8–10) | Finca, cosecha, estuches, canasta, entrega | Imprescindible | 7 dic |
| Recordatorios de fecha límite (15 y 22 dic) | Texto + historia | Imprescindible | 14 y 21 dic |
| Tarjeta con QR (UTM por aliado) | Para degustaciones y para meter en cada caja: "¿Te gustaron? Pide otra vez / recomiéndanos" | Imprescindible | 10 dic |
| Nota de prensa | Historia de la finca, lanzamiento, datos de contacto | Deseable | 8 dic |
| Propuesta para aliados y creadores | Qué damos (producto, comisión) y qué pedimos | Deseable | 5 dic |
| Correo a empresas (regalos) | Canasta de fique, pedido mínimo, fechas | Deseable | 15 dic |
| Reel de la canasta de regalo | | Deseable | 15 dic |
| 2 artículos propios (conservar arándanos; desayunos) | SEO informacional | Deseable | 28 dic / 1 ene |

### Borrador: mensaje de lanzamiento (WhatsApp)

> ¡Hola, [nombre]! 🫐 *Fresh Pick Fruits: Arándanos Premium de Sabor Intenso.* Te cuento algo que nos tiene muy contentos: ya puedes pedir nuestros arándanos de la finca en Guasca **en línea**, con entrega a domicilio en Bogotá los miércoles y jueves.
>
> Los cosechamos a mano a más de 2.800 metros y te llegan directo, sin intermediarios. El estuche de 500 g cuesta $30.000.
>
> 🎄 Si los quieres para Navidad, pide hasta el **martes 15 de diciembre** y te llegan el 23.
>
> Aquí haces el pedido: https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=whatsapp&utm_medium=mensajeria&utm_campaign=lanzamiento-2026
>
> Y si conoces a alguien a quien le gusten, ¡nos ayudas mucho compartiéndolo! 💜

### Borrador: pedido de reseña (al día siguiente de entregar)

> ¡Hola, [nombre]! Gracias por tu pedido. ¿Cómo llegaron los arándanos? Si te gustaron, nos ayudaría muchísimo una reseña corta en Google (es lo que más nos ayuda a crecer): [enlace de reseñas]. Si algo no salió bien, cuéntanos por aquí y lo resolvemos.

(Sin incentivos a cambio de la reseña y a todos los clientes, no solo a los contentos: es la política de Google.)

---

## 7. Cómo medimos

| Indicador | Meta | Dónde se ve |
|---|---|---|
| **Pedidos pagados de clientes nuevos** (principal) | 40 | `/admin` → pedidos con pago verificado, cliente sin pedidos anteriores |
| Pedidos por canal | — (para aprender) | Campo "¿Cómo nos conociste?" + UTM en las notas del pedido; GA4 evento `generate_lead` con `how_found` |
| Conversión del sitio (pedidos / visitas) | ≥ 2 % | GA4 → Adquisición de tráfico, campaña `lanzamiento-2026` |
| Clientes que repiten | 15 | `/admin` → clientes con 2+ pedidos |
| Reseñas en Google | 10 nuevas, promedio ≥ 4,7 | Perfil de empresa de Google |
| Contactos en lista de difusión | 300 | WhatsApp Business |
| Solicitudes de plan mensual | 5 | `/admin` → Suscripciones |
| Ticket promedio | ≥ $45.000 | Exportar pagos (CSV) |

**Revisión:** cada lunes, 20 minutos (pedidos de la semana, canal que más trajo, qué se repite y qué se corta). Informe final el 4 de enero.

### Enlaces con UTM de la campaña

Misma regla de `docs/ENLACES-UTM.md`, cambiando solo `utm_campaign=lanzamiento-2026`:

| Dónde | Enlace |
|---|---|
| WhatsApp (mensaje y estados) | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=whatsapp&utm_medium=mensajeria&utm_campaign=lanzamiento-2026` |
| Instagram (reels, historias) | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=instagram&utm_medium=social&utm_campaign=lanzamiento-2026` |
| Facebook | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=facebook&utm_medium=social&utm_campaign=lanzamiento-2026` |
| TikTok | `https://www.freshpickfruits.com/?utm_source=tiktok&utm_medium=social&utm_campaign=lanzamiento-2026` |
| Aliado (uno por aliado) | `https://www.freshpickfruits.com/?utm_source=nombre-del-aliado&utm_medium=referral&utm_campaign=lanzamiento-2026` |
| Creador (uno por creador) | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=nombre-del-creador&utm_medium=influencer&utm_campaign=lanzamiento-2026` |
| Nota de prensa | `https://www.freshpickfruits.com/?utm_source=prensa&utm_medium=referral&utm_campaign=lanzamiento-2026` |
| QR en la caja | `https://www.freshpickfruits.com/?utm_source=caja&utm_medium=qr&utm_campaign=lanzamiento-2026` |

---

## 8. Costos (sin pauta)

No hay dinero en anuncios; el gasto real es producto y tiempo:

| Rubro | Estimado |
|---|---|
| Regalo en primer pedido de 1 kg+ (≈ 20 × mermelada o miel, a costo) | $150.000 – $250.000 |
| Producto para microcreadores (5–8 × estuche de 500 g + extra) | $200.000 – $350.000 |
| Degustaciones en aliados (2–4 jornadas) | $150.000 – $250.000 |
| Tarjetas con QR impresas (500) | $80.000 – $150.000 |
| Imprevistos (≈ 15 %) | ≈ $120.000 |
| **Total aproximado** | **$830.000 – $1.150.000** (en producto y material, no en pauta) |

---

## 9. Riesgos y cómo manejarlos

| Riesgo | Mitigación |
|---|---|
| **El pago en línea falla o no está en producción** el día del lanzamiento | Prueba real el 7 dic; plan B visible en el sitio y en WhatsApp: transferencia o Bre-B `@9010401617`. |
| **La ventana de Navidad es corta** (solo hasta el 15 dic para el 23) | Fecha límite en el banner, en cada mensaje y recordatorio el 13 y el 15; luego cambiar el mensaje a fin de año. Decidir ya si se abren los martes 22 y 29 dic. |
| **Más pedidos de los que se pueden alistar o entregar** un miércoles | Definir cupo máximo por día de entrega antes de lanzar; si se llena, el sitio ofrece la siguiente fecha. |
| **Poco alcance sin pauta** | Apoyarse en WhatsApp y vecinos (lo que más convierte), activar referidos y aliados desde la semana 1. Si a mitad de campaña van menos de 15 pedidos, reconsiderar una pauta pequeña en Meta para Bogotá. |
| **Afirmaciones que no se pueden sostener** (salud, "orgánico") | Revisar cada pieza con la lista "Lo que NO se dice" de la sección 3. |
| **Una mala entrega en plena campaña** se vuelve reseña negativa | Mensaje de seguimiento al día siguiente de cada entrega; resolver por WhatsApp antes de pedir la reseña. |

---

## 10. Próximos pasos

1. **Hoy:** confirmar la meta (40) contra la capacidad de poscosecha y el cupo de entrega por día.
2. **Antes del 7 dic:** pago en línea probado en producción, Ficha de Google publicada, banner en el sitio, pixel de Meta.
3. **Decidir:** oferta de lanzamiento (regalo en el primer pedido) y si se abren los martes 22 y 29 dic.
4. **Aprobar:** los textos de WhatsApp y el reel de lanzamiento.
5. **8 de diciembre:** lanzar.
