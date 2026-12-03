# Traspaso de sesión – Fresh Pick Fruits (3 de diciembre de 2026)

Repositorio: `freshpickfrutas-v1/Freshpickfruits` · Proyecto Vercel: `freshpickfruits` (equipo `fresh-pick-fruits`).
Rama de trabajo: `claude/nice-meitner-kl0vja` (hay cambios subidos **sin PR**).

## 1. Estado de la lista original

### Hecho
| # | Qué | Detalle |
|---|---|---|
| 1 | `BOLD_TEST_MODE` | Solo existe en Preview, no en Producción. |
| 3 | Video diario | Decidido: **activo** (crons 11:30 y 12:30 hora Colombia en `vercel.json`). |
| 10 | PRs #64, #65, #66, #68 | Ya estaban fusionados. |
| 23 | Afirmaciones de salud | Revisadas; correcciones fusionadas en PR #83. |
| 2 | Variables de Gmail | `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN` creadas en Producción como *sensitive*, con redeploy. **Falta confirmar que funcionan** (ver sección 3). |

### Hecho en código, falta PR
Rama `claude/nice-meitner-kl0vja` (commits `9996344` y `ce66da0`):
- Días de entrega pasan de martes y miércoles a **miércoles y jueves** (8:00 a.m.–3:00 p.m.) en 28 archivos: páginas, Términos (es/en), correos, `llms.txt`, datos estructurados, formulario de pedido, tableros y validación del servidor (`api/_lib/orderTotal.ts`).
- Pedidos creados antes del 4 dic 2026 conservan su fecha de martes (compatibilidad).
- Fechas cerradas que no se ofrecen ni aceptan: **24, 25 y 31 dic 2026 y 1 ene 2027** (`CLOSED_DATES` en `src/lib/pricing.ts`).
- Aviso de Navidad en la página de Bogotá (se oculta solo el 2 ene 2027).
- Datos estructurados: nombre **Fresh Pick Fruits**, horario de atención y sin coordenadas exactas de la finca.
- Sitemap: `lastmod` de portada y Bogotá a 2026-12-03.
- `tsc` sin errores; `npm run build` y prerender (430 páginas) OK.
- **Falta:** que el usuario diga "abre el PR", fusionarlo y esperar el despliegue.

## 2. Decisiones ya tomadas
- Video diario: activo.
- Dirección de la finca: **oculta** en la Ficha de Google (negocio de área de servicio, zona Bogotá D.C.).
- Nombre de marca: **Fresh Pick Fruits**.
- **Horario de atención y ventas:** lunes 7:00–11:00 a.m.; martes a viernes 7:00 a.m.–3:00 p.m.; sábado 7:00–11:00 a.m.; domingo cerrado.
- **Entregas únicamente miércoles y jueves**, 8:00 a.m.–3:00 p.m., primera fecha 8 días después del pedido, domicilio $7.000, solo Bogotá D.C.
- Cierres: 24, 25 y 31 de diciembre y 1 de enero.

## 3. Pendientes inmediatos
1. **Abrir el PR** de la rama `claude/nice-meitner-kl0vja` cuando el usuario lo pida.
2. **Confirmar Gmail/video diario:** tras la ejecución del 3 dic (11:30 y 12:30 hora Colombia), revisar los registros de Vercel de `/api/cron/video-diario` (errores como "Google rechazó el acceso al correo" o "Faltan variables"; ver si el video se subió y se publicó en Facebook e Instagram).
3. **Pregunta abierta, 22 y 29 de dic:** son martes y el usuario los listó como entregas en el punto 7. Con la regla nueva no son días de entrega. Confirmar si son excepciones de diciembre.
4. **Pregunta abierta:** ¿qué proveedor tiene `info@freshpickfruits.com`? (para la verificación en dos pasos).
5. **Search Console** (el usuario pidió hacerlo después de las fechas): enviar `sitemap.xml` en la propiedad `www.freshpickfruits.com`; solicitar indexación de `/` y `/arandanos-a-domicilio-bogota` (mejor **después** del despliegue del PR); opcional `/en/arandanos-a-domicilio-bogota`. Cuenta: `freshpickfrutas@gmail.com`.

## 4. Pendientes del lado del usuario (no los puede hacer Claude)
- **#5 Ficha de Google:** aplicar el borrador. Nombre `Fresh Pick Fruits`; sitio web `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota`; teléfono +57 317 893 1026; dirección oculta y zona de servicio Bogotá D.C.; horario y cierres de arriba; categoría (p. ej. tienda de frutas y verduras); 8–10 fotos reales. **Descripción** (ajustada a miércoles y jueves):
  > Arándanos frescos de alta montaña, cosechados a mano en nuestra finca en Guasca (Cundinamarca), a más de 2.800 m.s.n.m., y entregados en Bogotá D.C. Venta directa del productor en estuches de 125 g, 250 g y 500 g. Hacemos entregas a domicilio los miércoles y jueves de 8:00 a.m. a 3:00 p.m.; la primera fecha disponible es 8 días después de hacer el pedido. Domicilio: $7.000. Pedidos por WhatsApp o en nuestro sitio web.
- **#6 Reseñas:** enviar el mensaje de reseñas (2 o 3 por semana, sin incentivos ni filtrar clientes) y reportar la reseña de ANDEAN FRUIT COMPANY SAS (los dueños no pueden borrarla).
- **#8 Verificación en dos pasos** en `info@freshpickfruits.com` y `freshpickfrutas@gmail.com` (guardar códigos de respaldo; no cambiar contraseñas, para no revocar el acceso de Gmail del video diario).
- **#7** Confirmar entregas y cierres de diciembre (ver pregunta 3 de la sección 3).

## 5. Prioridad media y decisiones (sin empezar)
- **#9** Regla de Firestore `content_social_pieces`: está en `firestore.rules`; falta confirmar que esté publicada en Firebase.
- **#11** Medición: `VITE_GA4_ID` ya existe; **falta `VITE_META_PIXEL_ID`** en Vercel y revisar eventos `whatsapp_click`, `generate_lead` y `purchase`.
- **#12** Directorios (3 a 5) · **#13** PageSpeed móvil · **#14** Bing Webmaster · **#15** Línea base de IA · **#16** Cargos de Google Cloud (desde el 19 nov).
- **#17–#21** Decisiones: publicaciones por hora, línea "de nuestro archivo", endulzantes en horneados, posts de Plantago y compuestos fenólicos, `YOUTUBE_API_KEY` en GitHub y publicar en X por API (tiene costo).
- **#24** Enlace a reseñas de Google (cuando haya reseñas independientes) · **#25** Campo "¿cómo nos conoció?" · **#26** 404 real y Firebase bajo demanda · **#27** Seguridad menor (Juan o el usuario).

## 6. Notas técnicas
- Dominio principal: `www.freshpickfruits.com`. Correos del sitio: `info@freshpickfruits.com`.
- `CRON_SECRET` es secreto; Claude no debe verlo. Los crons de Vercel (versión "Legacy") no tienen botón "Run".
- `npm ci` ya se puede ejecutar para compilar localmente (`npm run build`).
- Las variables de Vercel con valor ya existentes (GA4, IDs de Meta) se listan sin secretos; no pegar tokens en el chat.

## 7. Recordatorios programados (OJO)
Se programaron para hoy, 3 dic (hora Colombia): **7:30** Search Console, **9:00** fechas del punto 7, **12:45** revisión del video diario y de Gmail. Están ligados a la **sesión anterior**: si se abre un chat nuevo, es probable que no lleguen. En el chat nuevo, pedir de nuevo la revisión del video diario después de las 12:45.
