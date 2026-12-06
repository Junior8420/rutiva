# Ayuda — diseño Stitch

- **Sección:** Ayuda / FAQ / Contacto
- **Página:** `frontend/app/ayuda/page.tsx`
- **Datos mock:** `frontend/lib/rutivaData.ts` (`FAQ_ITEMS`, `HELP_CATEGORIES`, `CONTACT_CHANNELS`)
- **Navegación:** Sidebar y menú móvil: “Ayuda” → `/ayuda`
- **Stitch:** Ayuda y contacto — Rutiva
- **Screen ID:** `9c86a88883fd4b9990cbb1fc12144eed`
- **Dimensiones:** 2560 × 4840
- **Diseño:** Rutiva Editorial (`assets/64ff6db6c95044dbbc6dc308e053830c`)
- **Registro JSON:** `stitch/ayuda.json`

## Qué incluye

Centro de ayuda con búsqueda, categorías, acordeón de preguntas frecuentes, formulario de contacto, canales de atención y enlaces de privacidad/accesibilidad.

- Buscador con sugerencias rápidas y cinco categorías.
- Ocho preguntas frecuentes con respuestas breves y enlaces de acción.
- Formulario de contacto con asunto, mensaje y consentimiento.
- Canales de chat, correo y WhatsApp con horarios simulados.
- Nota de demo y enlaces a privacidad, términos, accesibilidad y reporte.

## Implementación

La página nueva se construye con los componentes y clases del proyecto (`PageHeader`, `SectionHeader`, `Button`, `Badge`, `Rating`, `StatCard`, `Icon`) y usa los datos mock de `lib/rutivaData.ts`. La navegación se actualiza en `AppSidebar`, `MobileMenu` y `MobileTabBar`; el menú de usuario del topbar también incluye el acceso.

## Prompt usado

<details>
<summary>Ver prompt completo</summary>

Diseña la pantalla de alta fidelidad «Ayuda, FAQ y contacto» para Rutiva, una web de turismo y exploración en Piura, Perú. Tono cálido, editorial, aventurero, confiable y cercano.

Estructura y shell visual:
- Sidebar oscuro verde profundo (#031D1A / #062726) a la izquierda (240 px) con el isotipo y marca Rutiva (Piura, Perú) y navegación: Inicio, Explorar, Mapa, Rutas, Exploradores, Mi Álbum, Stickers, Comunidad, Empresas y Perfil.
- Topbar de 56 px en crema (#FBF9F2) con indicador «Piura», notificaciones y avatar de perfil.
- Contenido sobre fondo crema #FBF9F2, ancho máximo 1200 px, márgenes de 24 px.
- En móvil (390 px), el sidebar se colapsa, las categorías y el formulario pasan a una sola columna, y aparece una bottom tab bar de 5 pestañas (Inicio, Explorar, Mapa, Rutas, Perfil). Áreas táctiles mínimas de 44 px y estados claros de hover, foco, selección y disabled.
- Tarjetas blancas (#FFFFFF) con radio de 24 px, bordes de 1 px #C1C8C7 y sombras suaves. Tipografía: Playfair Display 700 para títulos; Poppins 400/500/600/700 para interfaz. Iconos SVG lineales con trazo 1.75.

Secciones del contenido:
1. Header:
   - Eyebrow «AYUDA» en mayúsculas.
   - Título «Ayuda y contacto» en Playfair Display 700.
   - Descripción: «Encuentra respuestas sobre cuentas, viajes, precios y contenido. Si no encuentras lo que buscas, escríbenos.»
   - Acciones a la derecha: botón secundario «Reportar contenido» y botón primario naranja ámbar (#F28C18) «Escríbenos».

2. Barra de búsqueda de ayuda:
   - Input con icono de lupa, placeholder «Busca una pregunta o tema» y botón de envío.
   - Debajo, chips de sugerencias rápidas: «Cómo guardar un favorito», «Cambiar mi transporte», «Precios estimados», «Publicar un negocio».

3. Fila de categorías (5 tarjetas en grid):
   - «Cuenta y acceso» (con icono de usuario/llave y cantidad de preguntas, ej. 6 preguntas)
   - «Viajes e itinerarios» (con icono de ruta/mapa y cantidad de preguntas, ej. 8 preguntas)
   - «Pagos y precios» (con icono de etiqueta/moneda y cantidad de preguntas, ej. 5 preguntas)
   - «Contenido y comunidad» (con icono de mensaje/álbum y cantidad de preguntas, ej. 7 preguntas)
   - «Accesibilidad y privacidad» (con icono de escudo/accesibilidad y cantidad de preguntas, ej. 4 preguntas)

4. FAQ con acordeón por categoría (al menos 8 preguntas realistas, con una o dos abiertas por defecto mostrando su respuesta breve y un enlace «Ver más» o «Contactar»):
   - «¿Cómo guardo un destino o ruta?»
   - «¿Los precios son oficiales?»
   - «¿Puedo publicar un negocio?»
   - «¿Cómo solicito acceso como negocio?»
   - «¿Cómo comparto un álbum?»
   - «¿Qué hago si mi reserva cambia?»
   - «¿Están disponibles los idiomas?»
   - «¿Cómo reporto contenido inapropiado?»
   (Respuestas breves de ejemplo que no afirmen políticas reales de la empresa).

5. Sección de contacto (2 columnas en desktop: formulario a la izquierda, canales de atención a la derecha):
   - Formulario: Nombre, Correo, Asunto (select), Mensaje (textarea), checkbox de consentimiento y botón primario «Enviar mensaje». Incluir nota visible: «Este es un ejemplo; los datos no se envían a un servidor real en esta demo.»
   - Canales de atención: tarjetas para Chat en línea, Correo y WhatsApp, con horarios de atención simulados (ej. Lunes a viernes, 9:00–18:00).

6. Sección «Información útil» y tarjeta de estado al final:
   - Enlaces claros a Privacidad, Términos, Accesibilidad y Reporte de contenido.
   - Tarjeta de estado destacada: «Equipo de soporte: disponible de lunes a viernes, 9:00–18:00 (ejemplo)».

Todo el texto debe estar en español, con datos mock claramente indicados como ejemplo.

</details>

## Nota de export

El diseño está generado en el proyecto Stitch `17988550829546362783`. La API devuelve la especificación y el tema del diseño; en este entorno no expone el PNG/HTML para descarga. El registro JSON guardado incluye el prompt, el tema y las referencias del diseño para que se pueda reconstruir o exportar desde Stitch.
