# Rutiva — Sistema de diseño para las nuevas secciones

## Producto y audiencia

Rutiva es una plataforma de descubrimiento y planificación de viajes en Piura, Perú, con visión de expandirse a todo el país. La audiencia principal son viajeros locales y nacionales que buscan destinos, rutas, experiencias y servicios de forma sencilla, confiable y cercana. El tono es cálido, editorial, aventurero y confiable; no es una app de turbo o de moda joven, sino una guía local con personalidad.

## Dirección visual

- **Concepto:** bosque y cielo piurano. Una interfaz ligera y legible sobre una paleta verde profunda, naranja cálido, crema y acentos cielo/morado/esmeralda. Las fotos de destino mandan; la interfaz las acompaña.
- **Color principal:** fondo crema `#FBF9F2`, superficie blanca `#FFFFFF`, texto `#1B1C18`, texto secundario `#414847`, borde `#C1C8C7`.
- **Verde:** `#031D1A` (profundo), `#062726` (base), `#173534` (contenedor), `#C8E9E7` (texto sobre verde), `#1B7A5E` (esmeralda).
- **Amarillo/naranja:** `#F28C18` (vivido), `#F5A623` (dorado). Se usan para acciones principales, badges y detalles, no para inundar la pantalla.
- **Acentos:** cielo `#2B9EE0`, morado `#7C3AED`, crema cálida `#D9C3A3`.
- **Tipografía:** Playfair Display 700 (incluida cursiva) para títulos editoriales; Poppins 400/500/600/700 para UI, etiquetas y cuerpo. Sin otras familias.
- **Espaciado:** base 4 px. Ritmos comunes 16, 24, 32, 48 y 64 px. Contenido máximo ~1200 px; márgenes de 24 px en escritorio y 16 px en móvil.
- **Radios y bordes:** tarjetas 24 px, botones y chips 999 px, campos 14–16 px. Bordes de 1 px `#C1C8C7`; sombras suaves y bajas (`0 12px 32px rgba(3,29,26,0.08)`), nunca duras.
- **Iconografía:** SVG inline, trazo 1.75, 24 px, lenguaje lineal actual. Sin emojis ni iconos de otra familia.
- **Imágenes:** fotos reales o referenciales de Piura y Perú (costa, sierra, calle, gastronomía, motivos andinos). Encuadres cálidos y naturales; degradados bosque al final para legibilidad. Sin ilustraciones aleatorias ni capturas de otro país.

## Layout responsive

- **Escritorio (1280 px+):** sidebar fijo oscuro de 240 px, topbar de 56 px, contenido con máximo ~1200 px. Grid de 3 o 4 columnas para tarjetas; fichas de 2 columnas con detalle a la derecha.
- **Tablet (768–1279 px):** sidebar colapsable u oculto; topbar con menú; grillas de 2 columnas.
- **Móvil (390 px):** topbar 56 px, contenido con 16 px de gutter, bottom tab bar de 5 pestañas de 64 px, grillas de 1 columna, carruseles horizontales con scroll interno. Objetos táctiles mínimos de 44 px.
- **Navegación:** el sidebar y la barra móvil comparten los mismos ítems y estados. La página activa se marca con dorado y una pista visual.

## Componentes base

- **PageHeader:** eyebrow en mayúsculas con tracking, título grande en Playfair/Poppins 700, descripción de máximo 2 líneas y acciones a la derecha en escritorio.
- **SectionHeader:** título con icono opcional, descripción breve y acción “Ver toda” a la derecha.
- **Tarjeta de ruta:** imagen o ilustración, chips de categoría/transporte, nombre, paradas, duración, precio estimado, rating y acción “Ver ruta”.
- **Tarjeta de favorito:** tipo de ítem (destino, ruta, negocio, álbum), imagen o portada, nombre, ubicación, acción quitar y enlace al detalle.
- **Tarjeta de transporte:** icono, nombre, para quién es, costo aproximado, tiempo, ventajas y advertencias. Estados seleccionado/no seleccionado.
- **Tarjeta de negocio:** categoría, nombre, rating, servicios, horario, ubicación, botón “Contactar” y “Listar mi negocio”.
- **FAQ:** acordeón por categoría, preguntas claras, respuesta breve y enlace a contacto.
- **Formularios:** campos con etiqueta visible, mensaje de ayuda, error claro y estado de carga. Nunca pedir datos sensibles sin necesidad.
- **Auth:** pantalla dividida; izquierda con marca, imagen y propuesta; derecha con inicio de sesión/registro. Onboarding como pasos 1–3 con progreso y resumen.
- **Badges de datos:** `Verificado`, `Aportado por usuarios`, `Estimado`. Los precios y tiempos estimados deben mostrar su naturaleza.

## Reglas de contenido y accuratez

- Los precios son estimaciones de ejemplo y deben decirlo; nunca se presentan como tarifas oficiales.
- No inventar estadísticas, reseñas, horarios ni disponibilidad real.
- La ubicación del usuario es opcional y requiere permiso; para sitios sensibles, usar referencias generales.
- Los textos de ejemplo pueden ser ficticios, pero deben parecer realistas y estar marcados como mock en el código.
- Accesibilidad: contraste suficiente, foco visible, orden lógico, labels asociados, navegación por teclado y texto alternativo en imágenes.

## Pantallas a generar

1. **Rutas / Itinerarios:** descubrimiento de rutas, filtros por transporte/duración/presupuesto/intereses, tarjetas de ruta y un panel de detalle con paradas, costos y guardar en planificador.
2. **Favoritos:** resumen y grilla de destinos, rutas, negocios y álbumes guardados; filtros por tipo, estado vacío y acciones de quitar/compartir.
3. **Cómo moverte:** modos de transporte en tarjetas, comparación, consejos de seguridad y ejemplo de ruta; CTA al planificador.
4. **Para negocios:** propuesta para negocios turísticos, beneficios, tipos de registro, cómo funciona y formulario de interés.
5. **Ayuda / FAQ / Contacto:** buscador de ayuda, categorías, acordeón de preguntas, formulario de contacto y reporte de contenido.
6. **Auth / Onboarding:** inicio de sesión/registro y primer onboarding con preferencias; pantalla dividida, pasos y recordatorios de privacidad.