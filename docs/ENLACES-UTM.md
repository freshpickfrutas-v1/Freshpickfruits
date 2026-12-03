# Enlaces con UTM

Los parámetros UTM le dicen a Google Analytics (y al campo "¿Cómo nos conociste?" del pedido) de qué red o campaña llegó cada visita. **Usa siempre el enlace con UTM** cuando publiques o pongas un enlace fuera del sitio.

Reglas para que los datos no se ensucien:
- Todo en minúsculas, sin tildes ni espacios (usa guion: `video-diario`).
- `utm_source` = dónde está el enlace (instagram, facebook…); `utm_medium` = tipo (social, cpc, email…); `utm_campaign` = qué publicación o campaña.
- Para una campaña nueva, cambia solo `utm_campaign` (por ejemplo `navidad-2026`).
- Nunca pongas UTM en enlaces **dentro** del sitio: reiniciarían el origen de la visita.

| Dónde va | Enlace |
|---|---|
| Instagram: enlace del perfil (bio) | `https://www.freshpickfruits.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| Instagram: historias | `https://www.freshpickfruits.com/?utm_source=instagram&utm_medium=social&utm_campaign=historias` |
| Instagram: reel o publicación | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=instagram&utm_medium=social&utm_campaign=reel` |
| Facebook: publicación | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=facebook&utm_medium=social&utm_campaign=publicacion` |
| Facebook: página (botón del sitio) | `https://www.freshpickfruits.com/?utm_source=facebook&utm_medium=social&utm_campaign=pagina` |
| TikTok: enlace del perfil | `https://www.freshpickfruits.com/?utm_source=tiktok&utm_medium=social&utm_campaign=bio` |
| YouTube: descripción de videos | `https://www.freshpickfruits.com/?utm_source=youtube&utm_medium=social&utm_campaign=descripcion` |
| X (Twitter): perfil | `https://www.freshpickfruits.com/?utm_source=x&utm_medium=social&utm_campaign=bio` |
| WhatsApp: estado y difusión | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=whatsapp&utm_medium=mensajeria&utm_campaign=estado` |
| WhatsApp: respuesta automática o catálogo | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=whatsapp&utm_medium=mensajeria&utm_campaign=catalogo` |
| Ficha de Google (sitio web) | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=google&utm_medium=organico&utm_campaign=ficha-google` |
| Correo: firma | `https://www.freshpickfruits.com/?utm_source=correo&utm_medium=email&utm_campaign=firma` |
| Correo: boletín o campaña | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=correo&utm_medium=email&utm_campaign=boletin` |
| Anuncio en Google Ads | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=google&utm_medium=cpc&utm_campaign=busqueda-bogota` |
| Anuncio en Meta Ads (Instagram/Facebook) | `https://www.freshpickfruits.com/arandanos-a-domicilio-bogota?utm_source=meta&utm_medium=paid_social&utm_campaign=arandanos-bogota` |
| Alianzas, directorios y aliados | `https://www.freshpickfruits.com/?utm_source=directorio&utm_medium=referral&utm_campaign=nombre-del-aliado` |

## Ya automático
- El video diario que se publica en Facebook agrega solo `utm_source=facebook&utm_medium=social&utm_campaign=video-diario`.
- Los borradores de publicaciones generados con IA (`social_queue`) llevan el enlace sin UTM: al publicarlos a mano, usa la fila de la tabla que corresponda.

## Dónde verlo en GA4
Informes → Adquisición → Adquisición de tráfico, y cambia la dimensión a "Campaña de la sesión" o "Fuente / medio de la sesión". Para ver pedidos por canal, filtra por el evento `generate_lead` (lleva también el parámetro `how_found`, que registra lo que la persona eligió en "¿Cómo nos conociste?").

## En el pedido
El panel muestra en "Notas" lo que eligió la persona y el UTM con el que llegó, por ejemplo: `Cómo nos conoció: Instagram · UTM: instagram / social / reel`. El UTM se guarda 30 días en el navegador: quien llega por un reel y pide días después sigue contando para ese reel.
