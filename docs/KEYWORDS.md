# Palabras clave (SEO) y dónde se usan

Mapa de las palabras clave de la estrategia y la página que responde a cada una. Cada página trabaja un grupo, para que no compitan entre sí.

## 1. Compra directa y domicilio → `/arandanos-a-domicilio-bogota` y portada
arándanos bogotá · arándanos a domicilio bogotá · comprar arándanos frescos bogotá · venta de arándanos en bogotá · pedir arándanos online bogotá · arándanos frescos precio bogotá · domicilio de frutas bogotá arándanos · arándanos directos del productor bogotá

Dónde: título, descripción, H1 y subtítulo de la página de Bogotá; preguntas frecuentes ("¿Dónde comprar…?", "¿Cuánto cuesta una caja de 500 g?"); subtítulo de la portada ("directos del productor").

## 2. Diferenciación y calidad → portada, Bogotá, "Nosotros"
arándanos sin químicos · arándanos premium colombia · arándanos de alta montaña · arándanos frescos de guasca · arándanos dulces y crocantes · arándanos certificados global gap colombia

Dónde: preguntas frecuentes (faq-7 dulces y crocantes, faq-11 certificaciones, pregunta de ceras y residuos en Bogotá); textos de producto y de la finca.

## 3. Formatos y suscripciones → portada (sección de planes) y Bogotá
suscripción de frutas a domicilio bogotá · planes mensuales de arándanos · caja de arándanos 500 g precio · estuche de arándanos 250 g / 125 g · arándanos por libra o kilo bogotá

Dónde: título de la sección de planes; tabla de precios por formato y precio por kilo en Bogotá; pregunta del estuche de 500 g (aprox. una libra).

## 4. Venta al por mayor (B2B) → `/mayoristas`
arándanos al por mayor · proveedores de arándanos en colombia · arándanos para repostería y restaurantes · exportadores de arándanos · cultivo de arándanos cundinamarca

Dónde: título, descripción, H1 y subtítulo de `/mayoristas` (restaurantes, reposterías, cafeterías, distribuidores; registro ICA de predio exportador).

## 5. Informacionales → recetas y noticias
recetas saludables con arándanos frescos · beneficios de comer arándanos todos los días · cómo conservar arándanos frescos por más tiempo · smoothie de arándanos y avena

Dónde: ya existen recetas de smoothies y avena. Pendiente de escribir (ideas para la cola de contenido): "Cómo conservar arándanos frescos por más tiempo" y "Beneficios de comer arándanos todos los días". Las noticias se generan desde fuentes externas, así que estos dos conviene redactarlos como artículos propios.

## Lo que NO se usa a propósito
- **"Arbusto"**: decisión de marca. Siempre **"planta"** ("de la planta a tu mesa", "nuestras plantas de arándano"). Los textos generados con IA lo aplican solos (`src/lib/vocabulario.mjs`: regla en cada prompt y cambio automático si se cuela).
- **"Arándanos orgánicos"** y **"sin pesticidas"**: la finca no tiene sello orgánico, y afirmarlo sin certificado es publicidad engañosa (SIC). Se usan las frases que sí se pueden sostener: "polinización 100% natural", "sin ceras artificiales", "sin residuos químicos" y las certificaciones GLOBALG.A.P. y GRASP. Se quitó "arándanos orgánicos Colombia" de la etiqueta `keywords` de `index.html` por la misma razón.
- **Testimonios**: los textos de relleno de la sección de testimonios no se publican en los datos de Google (marcados `pendiente`). Cuando haya reseñas reales (con permiso del cliente), reemplázalos en `src/data/mockData.ts`.

## Recomendaciones que quedan pendientes
- Página propia de "Planes mensuales": hoy es una sección de la portada (`/#planes-mensuales`). Una URL propia permitiría posicionar "suscripción de frutas a domicilio bogotá" por separado.
- Pedir reseñas reales que mencionen la puntualidad en Bogotá y el sabor.
