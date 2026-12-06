# Diseño sistema Stitch — Rutiva Editorial

Proyecto Stitch: `17988550829546362783`  
Asset de diseño: `assets/64ff6db6c95044dbbc6dc308e053830c`  
Nombre: **Rutiva Editorial**

Este archivo contiene las directrices visuales del sistema de diseño usado para los seis diseños nuevos. Están tomadas del proyecto Stitch y se guardan junto con los registros JSON de cada pantalla en `stitch/`.

## Brand & Style

Este sistema de diseño da forma a **Rutiva**, una plataforma de turismo y exploración enfocada en Piura, Perú, dirigida a viajeros peruanos y nacionales que buscan descubrir rutas auténticas, gastronomía local y paisajes costeros o serranos con información confiable.

La personalidad de la marca combina un espíritu **editorial, aventurero, confiable y cercano**. La interfaz debe evocar la calidez de una guía de viaje impresa contemporánea: invita a explorar con calma, transmite seguridad en la planificación y celebra la identidad regional sin caer en clichés turísticos.

El estilo visual fusiona **Minimalismo Editorial** con **Moderno Corporativo**:
- **Minimalismo Editorial:** Amplio espacio negativo sobre fondos crema cálidos, tipografía con serifa de alto contraste para titulares que narran historias y jerarquías claras de lectura.
- **Moderno Corporativo:** Estructura funcional con barra lateral oscura de alto contraste, tarjetas limpias con bordes definidos, iconografía lineal uniforme y estados interactivos accesibles que garantizan una navegación fluida en cualquier dispositivo.

## Layout & Spacing

El sistema utiliza una **cuadrícula fluida de 12 columnas** que se adapta al área de contenido principal junto a la barra lateral de navegación fija en escritorio.

### Ritmo y adaptación por dispositivo
- **Escritorio (>= 1024 px):** Barra lateral fija a la izquierda (`forest-deep`) y cuadrícula fluida de 12 columnas con canaletas (`gutter`) de `1.5rem` (24 px) y márgenes exteriores (`margin`) de `2rem` (32 px). Las tarjetas de rutas suelen ocupar 4 o 6 columnas.
- **Tableta (768 px - 1023 px):** La barra lateral se colapsa en un cajón deslizable (drawer) o barra compacta. La cuadrícula pasa a 8 columnas manteniendo `gutter` de `1.5rem` y `margin` de `1.5rem`.
- **Móvil (< 768 px):** Navegación superior compacta o barra inferior. Cuadrícula de 4 columnas con `gutter` de `1rem` (16 px) y `margin` de `1rem` (16 px). Las tarjetas se apilan en una sola columna de ancho completo.

### Escala de espaciado
- `space-xs` (`0.25rem` / 4 px): Separación mínima entre iconos y texto en insignias o chips.
- `space-sm` (`0.5rem` / 8 px): Espacio entre elementos relacionados dentro de un mismo grupo (ej. título y subtítulo).
- `space-md` (`1rem` / 16 px): Relleno interno estándar de botones, campos de texto y separación entre elementos de lista.
- `space-lg` (`1.5rem` / 24 px): Relleno interno de tarjetas y separación entre bloques de contenido.
- `space-xl` (`2rem` / 32 px): Separación entre secciones editoriales principales.

## Elevation & Depth

La jerarquía visual se construye mediante **superficies tonales contrastadas**, **bordes sutiles de 1 px** y **sombras ambientales suaves** que aportan ligereza sin recargar la estética editorial.

- **Nivel 0 (Lienzo):** Fondo `cream` (`#FBF9F2`) sin sombras.
- **Nivel 1 (Tarjetas y Contenedores):** Superficie `white` (`#FFFFFF`) con borde de 1 px sólido en `border` (`#C1C8C7`) y sombra ambiental difusa (`0 4px 16px rgba(3, 29, 26, 0.06)`).
- **Nivel 2 (Elementos interactivos en hover / Menús desplegables):** La sombra se intensifica ligeramente (`0 8px 24px rgba(3, 29, 26, 0.10)`) manteniendo el borde definido.
- **Nivel 3 (Modales y Cajones de navegación):** Sombra profunda (`0 16px 40px rgba(3, 29, 26, 0.16)`) acompañada de un velo translúcido sobre el contenido inferior.

## Components

Todos los componentes deben cumplir con un **área táctil mínima de 44 × 44 px**, utilizar **iconografía SVG lineal con trazo de 1.75 px** (`stroke-linecap="round"`, `stroke-linejoin="round"`) y presentar estados accesibles claros:
- **Hover:** Cambio sutil de tono o elevación.
- **Foco visible (`:focus-visible`):** Anillo exterior de 2 px sólido en `amber-vivid` (`#F28C18`) con desplazamiento de 2 px.
- **Seleccionado:** Fondo `primary-container` (`#173534`) en barra lateral o borde `amber-vivid` en tarjetas/chips.
- **Deshabilitado:** Opacidad al 45 %, cursor `not-allowed` y sin respuesta al puntero.

### Componentes principales
- **Botones:**
  - *Primario:* Fondo `amber-vivid` (`#F28C18`), texto `ink` (`#1B1C18`) en `label-lg` (Poppins 600), altura mínima 44 px, radio 12 px. Hover en `amber-gold` (`#F5A623`).
  - *Secundario:* Fondo `white`, borde 1 px `border` (`#C1C8C7`), texto `forest-base` (`#062726`).
  - *Terciario / Ghost:* Sin fondo ni borde, texto `forest-base` con subrayado sutil o fondo `cream` en hover.
- **Tarjetas de Destino y Ruta:** Superficie `white`, radio de **24 px**, borde 1 px `border` (`#C1C8C7`), sombra suave y relleno interno `space-lg` (24 px). Incluyen imagen superior recortada al radio de la tarjeta, título en `Playfair Display 700` (`headline-md`), metadatos en `muted` y chip de categoría.
- **Chips de Categoría y Filtro:** Altura mínima 36 px (con área táctil de 44 px), forma de píldora, borde 1 px `border`. En estado seleccionado utilizan `forest-base` (`#062726`) con texto `white`, o colores semánticos (`emerald`, `sky`, `purple`) en variantes informativas.
- **Campos de Entrada (Inputs):** Fondo `white`, borde 1 px `border` (`#C1C8C7`), altura mínima 44 px, radio 12 px, texto `ink` y placeholder en `muted`. En foco muestran borde `forest-base` y anillo `amber-vivid`.
- **Checkboxes y Radio Buttons:** Área táctil de 44 × 44 px centrada sobre el control visual de 20 × 20 px. Borde 1.5 px en `border`, estado marcado en `amber-vivid` o `forest-base` con icono de verificación blanco.
- **Listas y Barra Lateral:** Ítems de navegación en la barra lateral (`forest-deep` `#031D1A`) con altura mínima 44 px, icono lineal de 1.75 px y texto en `white`. El ítem activo se destaca con fondo `primary-container` (`#173534`) e indicador lateral en `amber-vivid`.
