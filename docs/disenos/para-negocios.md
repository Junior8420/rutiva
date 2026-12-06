# Para / Negocios — diseño Stitch

- **Sección:** Para negocios
- **Página:** `frontend/app/para-negocios/page.tsx`
- **Datos mock:** `frontend/lib/rutivaData.ts` (`BUSINESS_OFFERS`, `BUSINESS_STEPS`, `BUSINESS_CATEGORIES`)
- **Navegación:** Sidebar y menú móvil: “Para negocios” → `/para-negocios`
- **Stitch:** Para negocios — Rutiva
- **Screen ID:** `e0cf2b1f6a1a452b8671b0cd98f87f63`
- **Dimensiones:** 2560 × 5940
- **Diseño:** Rutiva Editorial (`assets/64ff6db6c95044dbbc6dc308e053830c`)
- **Registro JSON:** `stitch/para-negocios.json`

## Qué incluye

Landing para dueños de negocios turísticos con beneficios, pasos, categorías, formatos de ficha, formulario de interés simulado y CTA hacia el explorador para viajeros.

- Hero con acciones “Ver ejemplos” y “Solicitar acceso”.
- Tres beneficios y cuatro pasos de alta.
- Categorías: restaurantes, transporte, tours, alojamiento, artesanía y talleres.
- Tres formatos de ficha (básica, completa, taller/tour) sin precios oficiales.
- Formulario de interés con éxito simulado y CTA final.

## Implementación

La página nueva se construye con los componentes y clases del proyecto (`PageHeader`, `SectionHeader`, `Button`, `Badge`, `Rating`, `StatCard`, `Icon`) y usa los datos mock de `lib/rutivaData.ts`. La navegación se actualiza en `AppSidebar`, `MobileMenu` y `MobileTabBar`; el menú de usuario del topbar también incluye el acceso.

## Prompt usado

<details>
<summary>Ver prompt completo</summary>

Diseña la pantalla de alta fidelidad "Para negocios" para Rutiva, plataforma editorial de turismo y exploración en Piura, Perú.

Usa el mismo shell visual de Rutiva:
- Sidebar oscuro verde profundo (#031D1A / #062726) a la izquierda (240 px) con isotipo y título "Rutiva / Piura, Perú", y navegación: Inicio, Explorar, Mapa, Rutas, Exploradores, Mi Álbum, Stickers, Comunidad, Empresas (activa), Perfil.
- Topbar de 56 px con indicador de ubicación "Piura", icono de notificaciones y avatar de perfil.
- Contenido sobre fondo crema #FBF9F2, ancho máximo 1200 px, márgenes de 24 px.
- En móvil (390 px), el sidebar se colapsa, las tarjetas y el formulario pasan a una columna, botones a ancho completo y se muestra el BottomNavBar de 5 pestañas.
- Tarjetas blancas (#FFFFFF) con radio de 24 px, borde de 1 px #C1C8C7 y sombras suaves. Iconos SVG lineales con trazo 1.75. Tipografía Playfair Display 700 para títulos y Poppins 400/500/600/700 para interfaz.

Estructura y contenido exacto en español:
1. Header:
   - Eyebrow: "Para negocios"
   - Título (Playfair Display 700): "Haz que tu negocio sea parte de Rutiva"
   - Descripción: "Publica tu ficha, muestra tus servicios y recibe visitantes que ya están planificando su viaje por Piura."
   - Acciones: botón secundario "Ver ejemplos" y botón primario naranja (#F28C18) "Solicitar acceso".

2. Fila de tres beneficios (3 tarjetas):
   - "Ficha con tu información": icono, título y texto breve.
   - "Visitas que ya buscan": icono, título y texto breve.
   - "Sin costo para empezar": icono, título y texto breve.

3. Sección "Cómo funciona" con 4 pasos numerados:
   - 01. Crea tu perfil
   - 02. Sube fotos y servicios
   - 03. Recibe consultas
   - 04. Mejora con feedback
   Cada paso con descripción clara y una nota destacando que la ficha puede actualizarse cuando quieras.

4. Sección "Qué puedes publicar" con 6 categorías (grid de tarjetas):
   - Restaurantes (ejemplos de servicios: carta regional, reservas, horarios)
   - Transporte (ejemplos: traslados, rutas locales, tarifas referenciales)
   - Tours (ejemplos: guiados de día completo, salidas grupales)
   - Alojamiento (ejemplos: hospedajes, cabañas, disponibilidad)
   - Artesanía (ejemplos: cerámica, paja toquilla, punto de venta)
   - Talleres (ejemplos: clases vivenciales, experiencias culturales)
   Cada categoría con icono lineal y ejemplos de servicios.

5. Sección "Elige el formato que necesitas" con 3 opciones comparativas (sin precios oficiales ni cifras de retorno):
   - Ficha básica (incluidos claros + botón "Elegir este formato")
   - Ficha completa (destacada visualmente, incluidos claros + botón "Elegir este formato")
   - Taller o tour (incluidos claros + botón "Elegir este formato")

6. Formulario de interés (tarjeta editorial):
   - Campos: Nombre del negocio, Categoría (select), Correo, WhatsApp, Descripción breve (textarea), casilla de aceptación de términos.
   - Mensaje de ayuda claro.
   - Botón primario "Enviar solicitud".
   - Interactividad JS: al enviar el formulario, mostrar un mensaje de éxito simulado: "Gracias, revisaremos tu solicitud y te contactaremos."

7. CTA final (banner oscuro #031D1A):
   - "¿Ya eres viajero? Explora los negocios publicados" enlazado a /empresas, y botón/enlace "Volver a Rutiva" al inicio.

Restricciones: No incluir cifras de retorno, testimonios inventados, precios oficiales ni promesas de resultados. Áreas táctiles mínimas de 44 px y estados hover, focus, seleccionado y disabled bien definidos.

</details>

## Nota de export

El diseño está generado en el proyecto Stitch `17988550829546362783`. La API devuelve la especificación y el tema del diseño; en este entorno no expone el PNG/HTML para descarga. El registro JSON guardado incluye el prompt, el tema y las referencias del diseño para que se pueda reconstruir o exportar desde Stitch.
