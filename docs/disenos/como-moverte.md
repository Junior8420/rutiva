# Como / Moverte — diseño Stitch

- **Sección:** Cómo moverte
- **Página:** `frontend/app/como-moverte/page.tsx`
- **Datos mock:** `frontend/lib/rutivaData.ts` (`TRANSPORT_MODES`, `TRANSPORT_COMPARISON`, `TRANSPORT_ROUTES`)
- **Navegación:** Sidebar y menú móvil: “Cómo moverte” → `/como-moverte`
- **Stitch:** Cómo moverte — Rutiva
- **Screen ID:** `1c9a7538c94c4742b0825646fb522cfd`
- **Dimensiones:** 2560 × 6364
- **Diseño:** Rutiva Editorial (`assets/64ff6db6c95044dbbc6dc308e053830c`)
- **Registro JSON:** `stitch/como-moverte.json`

## Qué incluye

Comparación de moto, auto, caminata, turismo y transporte público con tarjetas, tabla comparativa, tres recorridos de ejemplo, consejos de seguridad y CTA al planificador.

- Cinco modos de transporte con ideal para, costo aproximado, tiempo, ventajas y advertencias.
- Tabla comparativa responsive y nota de estimaciones.
- Tres recorridos de ejemplo: costa en moto, Morropón en auto y Chabé a pie.
- Consejos de clima, calzado, equipo, transporte público y presupuesto.
- Panel final para elegir un modo o ir al planificador.

## Implementación

La página nueva se construye con los componentes y clases del proyecto (`PageHeader`, `SectionHeader`, `Button`, `Badge`, `Rating`, `StatCard`, `Icon`) y usa los datos mock de `lib/rutivaData.ts`. La navegación se actualiza en `AppSidebar`, `MobileMenu` y `MobileTabBar`; el menú de usuario del topbar también incluye el acceso.

## Prompt usado

<details>
<summary>Ver prompt completo</summary>

Diseña la pantalla "Cómo moverte" para Rutiva, una web de turismo y exploración en Piura, Perú.
Usa el mismo shell visual que las otras pantallas de Rutiva:
- Sidebar oscuro verde profundo (#031D1A / #062726) a la izquierda (240 px) con el logo de Rutiva ("Rutiva / Piura, Perú") y navegación: Inicio, Explorar, Mapa, Rutas, Exploradores, Mi Álbum, Stickers, Comunidad, Empresas y Perfil.
- Topbar de 56 px en fondo crema (#FBF9F2) con ubicación "Piura", icono de notificaciones y avatar de perfil.
- Contenido principal sobre fondo crema #FBF9F2, ancho máximo 1200 px, márgenes de 24 px.
- Paleta: forest-deep #031D1A, forest-base #062726, primary-container #173534, amber-vivid #F28C18, amber-gold #F5A623, sky #2B9EE0, purple #7C3AED, emerald #1B7A5E, cream #FBF9F2, white #FFFFFF, ink #1B1C18, muted #414847, border #C1C8C7.
- Tipografía: Playfair Display 700 para títulos; Poppins 400/500/600/700 para interfaz.
- Tarjetas de 24 px de radio, bordes de 1 px #C1C8C7 y sombras suaves. Iconos SVG lineales con trazo 1.75.

Estructura y contenido exacto en español:
1. Header:
   - Eyebrow: "MOVERTE"
   - Título: "Cómo moverte" en Playfair Display 700
   - Descripción: "Compara moto, auto, caminata, turismo y transporte público. Elige según tiempo, presupuesto, seguridad y tipo de recorrido."
   - Acciones: botón secundario "Ver tabla comparativa" y botón primario (#F28C18) "Crear mi itinerario".

2. Cinco tarjetas de modo de transporte (grid responsivo, en desktop 3 columnas arriba y 2 abajo o similar, con áreas táctiles de 44 px, estados hover/foco):
   - Motero: icono de moto, "Ideal para" recorridos costeros y trayectos ágiles en ciudad. Costo aprox.: "S/ 15–40 por viaje", Tiempo: "15–40 min en ciudad". Ventajas y advertencias breves. Botones: "Ver ejemplo" y "Agregar al planificador".
   - Auto: icono de auto, "Ideal para" viajes en grupo, familia o rutas a la sierra como Morropón. Costo aprox.: "S/ 60–150 por ruta", Tiempo: "30–90 min". Ventajas y advertencias breves. Botones: "Ver ejemplo" y "Agregar al planificador".
   - Caminante: icono de caminata, "Ideal para" centros históricos, miradores y senderos cortos. Costo aprox.: "Gratis", Tiempo: "1–4 h según recorrido". Ventajas y advertencias breves. Botones: "Ver ejemplo" y "Agregar al planificador".
   - Turismo: icono de bus turístico/guía, "Ideal para" experiencias guiadas sin preocuparte por la logística. Costo aprox.: "S/ 150–350 por tour", Tiempo: "Medio día o día completo". Ventajas y advertencias breves. Botones: "Ver ejemplo" y "Agregar al planificador".
   - Transporte público: icono de bus/combi, "Ideal para" moverte entre distritos con presupuesto bajo. Costo aprox.: "S/ 3–15", Tiempo: "Frecuencia variable". Ventajas y advertencias breves. Botones: "Ver ejemplo" y "Agregar al planificador".

3. Tabla comparativa:
   - Título de sección: "Tabla comparativa"
   - Columnas: Modo, Para qué sirve, Costo aprox., Tiempo, Confort, Seguridad, Cobertura.
   - Filas para los 5 modos (Motero, Auto, Caminante, Turismo, Transporte público) con datos de ejemplo coherentes.
   - Nota al pie de la tabla: "Precios y frecuencias son estimaciones; confirma con el local o el conductor."

4. Sección "Un recorrido por modo" con tres tarjetas de ejemplo (con fotografía realista de Piura/costa/sierra, paradas, duración, costo aproximado y botón "Ver ruta"):
   - "Ruta costera en moto": paradas (miradores, almuerzo, regreso), duración y costo aproximado.
   - "Catarata de Morropón en auto": paradas (salida temprana, caminata, almuerzo), duración y costo aproximado.
   - "Ruta del Chabé a pie": paradas (paradas, fotos, regreso), duración y costo aproximado.

5. Sección "Consejos y seguridad":
   - Tarjetas informativas claras sobre: Clima y agua, Calzado, Equipo de protección, Transporte público, Conversar con el local, Horarios y presupuesto.
   - Recordatorio visible: los precios y tiempos son estimaciones referenciales.

6. Panel final:
   - Fondo oscuro forest-deep (#031D1A) o forest-base (#062726) con texto claro.
   - Título: "No estás seguro de qué modo elegir"
   - CTA primario (#F28C18) hacia el planificador ("Ir al planificador" / "Crear mi itinerario").
   - Nota de accesibilidad: "Si necesitas apoyo, elige el modo que mejor se adapte a tu movilidad y consulta el recorrido."

Diseño responsivo: en móvil (390 px) el sidebar se colapsa, las tarjetas pasan a 1 columna, la tabla se adapta a tarjetas apiladas o scroll horizontal, y se incluye bottom tab bar de 5 pestañas. Todos los datos son mock de ejemplo para Piura, Perú.

</details>

## Nota de export

El diseño está generado en el proyecto Stitch `17988550829546362783`. La API devuelve la especificación y el tema del diseño; en este entorno no expone el PNG/HTML para descarga. El registro JSON guardado incluye el prompt, el tema y las referencias del diseño para que se pueda reconstruir o exportar desde Stitch.
