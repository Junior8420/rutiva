# Auth / Onboarding — diseño Stitch

- **Sección:** Auth / Onboarding
- **Página:** `frontend/app/auth/page.tsx` y `frontend/app/onboarding/page.tsx`
- **Datos mock:** `frontend/lib/rutivaData.ts` (`ONBOARDING_STEPS`, `AUTH_SOCIALS`)
- **Navegación:** Sidebar y menú móvil: “Cuenta” → `/auth`; desde `/auth` se enlaza a `/onboarding`
- **Stitch:** Auth y onboarding — Rutiva
- **Screen ID:** `57bd5a50b9144c98bdc2b2d2e8951084`
- **Dimensiones:** 2560 × 2236
- **Diseño:** Rutiva Editorial (`assets/64ff6db6c95044dbbc6dc308e053830c`)
- **Registro JSON:** `stitch/auth-onboarding.json`

## Qué incluye

Pantalla dividida de inicio de sesión/creación de cuenta con panel de marca, pasos de onboarding, intereses y resumen del plan inicial; la página `/onboarding` muestra el flujo de tres pasos.

- Login y registro en pestañas con validación simulada.
- Inicio de sesión social con botones de ejemplo.
- Panel izquierdo con marca, propuesta de valor y pasos de onboarding.
- Chips de intereses y resumen “Tu plan inicial”.
- Página `/onboarding` con progreso, preferencias y finalización.

## Implementación

La página nueva se construye con los componentes y clases del proyecto (`PageHeader`, `SectionHeader`, `Button`, `Badge`, `Rating`, `StatCard`, `Icon`) y usa los datos mock de `lib/rutivaData.ts`. La navegación se actualiza en `AppSidebar`, `MobileMenu` y `MobileTabBar`; el menú de usuario del topbar también incluye el acceso.

## Prompt usado

<details>
<summary>Ver prompt completo</summary>

Diseña la pantalla de alta fidelidad "Auth y onboarding" para Rutiva, una web de turismo y exploración en Piura, Perú.
Usa un layout dividido (split-screen) de página completa, cálido, editorial, aventurero, confiable y cercano, manteniendo la paleta y tipografía de Rutiva Editorial (Playfair Display para titulares, sans-serif limpia para cuerpo y etiquetas).

PANEL IZQUIERDO (oscuro forest-deep #031D1A, texto crema):
- Marca Rutiva en la parte superior con su isotipo y subtítulo "Piura, Perú".
- Propuesta de valor destacada en titular editorial: "Descubre Piura con rutas y compañeros".
- Imagen o ilustración evocadora de Piura (costa, cerros y calle tradicional).
- Vista previa interactiva de onboarding con 3 pasos numerados:
  1. Crea tu perfil
  2. Elige tus intereses
  3. Listo para explorar
- Chips de intereses seleccionables (con estado seleccionado y hover, área táctil mínima 44px): Naturaleza, Cultura, Gastronomía, Playas, Fotografía, Motero.
- Un pequeño resumen titulado "Tu plan inicial" junto a una tarjeta de ruta ilustrada de ejemplo (ej. "Aventura Cultural en Catacaos" o similar de Piura, con datos mock).
- Nota breve de privacidad al pie del panel.

PANEL DERECHO (sobre fondo crema #FBF9F2):
- Pestañas claras en la parte superior del formulario: "Iniciar sesión" y "Crear cuenta" (mostrando la vista de registro/creación de cuenta o alternancia clara entre ambas).
- Formulario con campos con etiqueta, mensaje de ayuda y estados hover, foco, seleccionado y disabled (áreas táctiles de 44px):
  - En modo registro: Nombre, Correo, Contraseña, y casilla de verificación de términos y condiciones.
  - Enlace "Olvidé mi contraseña" y enlaces a Privacidad y Términos.
  - Botón primario en amber-vivid #F28C18.
- Separador "o continúa con" y botones sociales con iconos (Google, Facebook).
- Nota clara al pie indicando que los datos son de ejemplo (mock) y que no se envían credenciales reales.

RESPONSIVE (390px móvil):
- En móvil, el panel izquierdo se convierte en una cabecera compacta con la marca Rutiva, la propuesta de marca y los pasos resumidos, mientras el formulario ocupa el resto de la pantalla.

RESTRICCIONES:
- Todo el texto en español.
- No incluir credenciales reales, confirmaciones de cuenta enviadas ni promesas de seguridad imprecisas. Los datos deben leerse claramente como ejemplo.

</details>

## Nota de export

El diseño está generado en el proyecto Stitch `17988550829546362783`. La API devuelve la especificación y el tema del diseño; en este entorno no expone el PNG/HTML para descarga. El registro JSON guardado incluye el prompt, el tema y las referencias del diseño para que se pueda reconstruir o exportar desde Stitch.
