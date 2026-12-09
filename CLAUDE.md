# CLAUDE.md — Portafolio Audiovisual Personal

## 1. Propósito del proyecto
Sitio web de portafolio personal de **Diego Fernando Galindo Noguera**, realizador audiovisual con marca propia (**Vértice Visual**). Cubre eventos y producciones de alto nivel con equipo propio (iluminación de línea cine a kits portátiles), y trabaja el detalle, el montaje, la edición de audio y la planificación de contenidos. Categorías: cobertura deportiva, hospitalidad (hoteles y gastronomía), piezas de marca y making of / *behind the scenes*.
- **Objetivo principal:** Presentar un *Showreel* protagonista y casos de estudio completos que demuestren criterio visual, ejecución técnica y capacidad narrativa.
- **Alcance:** Producción audiovisual tradicional y cinematográfica: el rodaje, la dirección y el criterio creativo son de Diego. La IA se menciona como **apoyo en su flujo de trabajo**: análisis de tendencias y métricas de contenido, optimización de piezas, tareas rutinarias de edición y creación de motion graphics. No crear secciones dedicadas a IA; mencionarla con naturalidad dentro de la bio y las capacidades.
- **Veracidad:** No inventar datos (clientes, cifras, fechas, lugares, equipo, créditos). Lo que no esté confirmado por Diego se marca con `// TODO` en `src/data/` o se oculta.

## 2. Stack técnico y despliegue
- **Framework:** Next.js 16 (App Router) + TypeScript estricto (`noUncheckedIndexedAccess`).
- **Estilos:** Tailwind CSS v4 conectado a CSS Custom Properties definidos en `src/styles/tokens.css`.
- **Alojamiento web:** GitHub + Vercel. Debe compilar limpio con `npm run build` (sin errores de tipos ni advertencias). Variable de entorno: `NEXT_PUBLIC_SITE_URL` con el dominio final.
- **Alojamiento de video:** YouTube (`youtube-nocookie.com`).

## 3. Reglas de arquitectura y código
1. **Separación de datos:** Todo el contenido vive exclusivamente en `src/data/` con interfaces TypeScript estrictas. Ningún componente debe tener textos o URLs hardcodeadas.
   - `projects.ts`: showreel y casos de estudio.
   - `profile.ts`: nombre (`name`, `nameLines` para titulares en dos líneas), bio, manifiesto, cómo trabajo, trayectoria (`milestones`), contacto y redes.
   - `gear.ts`: equipo y capacidades.
   - `clients.ts`: clientes de la cinta y cifras (`metrics`).
   - `site.ts`: navegación, textos de interfaz y metadatos SEO.
2. **Rendimiento crítico en YouTube (`LiteYouTubeEmbed`):**
   - Nunca renderizar `<iframe>` de YouTube al cargar la página.
   - Patrón *Facade*: mostrar primero el fotograma/thumbnail (`maxresdefault` → `sddefault` → `hqdefault`, o poster local en `public/`) y un botón de reproducción fino.
   - Inyectar el `<iframe>` de `https://www.youtube-nocookie.com/embed/{id}?autoplay=1&rel=0&modestbranding=1` únicamente tras la interacción del usuario. El showreel de la portada se abre en una capa modal y su iframe solo existe mientras está abierta.
3. **Estructura de cada Caso de Estudio (`src/data/projects.ts`):**
   - `slug`, `title`, `client`, `category` (`"deporte" | "hospitality" | "cine-bts" | "marca"`), `year`, `location`.
   - `youtubeId`, `aspectRatio` (`"16:9" | "9:16" | "4:5"`; los Shorts son `"9:16"`), `featured` (boolean), `isShowreel` (boolean).
   - `role`: array de roles desempeñados (ej. `["Dirección", "Cámara", "Montaje y Color"]`).
   - `summary`: resumen ejecutivo de 2 líneas.
   - `narrative`: objeto con `challenge` (contexto/reto), `approach` (decisiones visuales, cámara, luz, ritmo) y `deliverables` (piezas entregadas).
   - `stills`: galería de fotogramas propios en alta calidad, en `public/stills/<slug>/` (1920 px, JPEG). No usar los fotogramas automáticos de YouTube (480×360). Si un proyecto tiene fotogramas, uno de ellos sirve de `poster` (portada y tarjetas; en videos verticales el reproductor usa la miniatura vertical de YouTube). Las fotos verticales llevan `orientation: "vertical"`.
   - Opcionales: `format`, `duration`, `credits`, `poster`, `extraVideos` (más videos del mismo proyecto; se muestran junto al principal, cada uno con su facade).
4. **Secciones condicionales:** si una lista de datos está vacía, su sección no se muestra (`metrics` → cifras; `milestones` → trayectoria; `stills`, `credits`, `extraVideos`).

5. **Bilingüe (ES/EN):** el español es la base y vive en la raíz; el inglés vive bajo `/en`.
   - Rutas: `src/i18n/config.ts` declara cada página en ambos idiomas (`/proyectos` ↔ `/en/projects`, `/sobre-mi` ↔ `/en/about`, `/contacto` ↔ `/en/contact`, `/color` ↔ `/en/color`). Usar `href(locale, key)` y `projectHref(locale, slug)`; nunca escribir rutas a mano en componentes.
   - Textos: `getSite(locale)` (interfaz), `getProfile(locale)`, `getGear(locale)`, `getCategories(locale)` y las consultas de `projects.ts` con `locale`. Las traducciones al inglés de cada proyecto están en `projectsEn` dentro de `projects.ts`. **Todo texto nuevo debe añadirse en los dos idiomas.**
   - Estructura: dos layouts raíz (`src/app/(es)/layout.tsx` y `src/app/(en)/en/layout.tsx`, con `<html lang>` propio) que usan `views/SiteShell`. Cada página es una vista en `src/views/` (`HomeView`, `ProjectsView`, `ProjectView`, `AboutView`, `ContactView`, `ColorView`, `NotFoundView`) y los archivos de `src/app` solo la llaman con su idioma. La 404 general es `src/app/global-not-found.tsx` (bilingüe; `experimental.globalNotFound` en `next.config.ts`).
   - Selector ES/EN en `PillNav` (a la derecha en escritorio, dentro del menú en móvil); lleva a la misma página en el otro idioma. Cada página declara su alternativa con `alternates(locale, …)` (hreflang).

## 4. Dirección de arte y UI ("Elegante y fina")
- **Estética:** Minimalismo cinematográfico editorial. Mucho aire negativo, líneas divisoras finas (`1px`), ausencia de sombras pesadas o gradientes llamativos.
- **Paleta obligatoria (`src/styles/tokens.css`):**
  - `--bg-primary: #0C0C0E`
  - `--bg-elevated: #151518`
  - `--border-subtle: rgba(244, 241, 234, 0.10)`
  - `--text-primary: #F4F1EA`
  - `--text-secondary: #9E9A93`
  - `--accent-gold: #C6A972` (champán / bronce suave; con moderación en estados activos, enlaces y detalles clave)
- **Tipografía:** Instrument Serif (titulares, a menudo en itálica) + Plus Jakarta Sans (cuerpo y metadatos). `tabular-nums` en años y duraciones.
- **Animaciones:** Sutiles y fluidas (`cubic-bezier(0.22, 1, 0.36, 1)`), sin rebotes ni efectos invasivos. Respetar `prefers-reduced-motion`.
- **Lenguaje de UI** (inspirado en una referencia en video, adaptado a esta paleta):
  - Navegación en píldoras flotantes ("Menú" + "Contacto" con círculo dorado) y menú a pantalla completa (`layout/PillNav`). Al desplazarse, la barra gana un fondo carbón translúcido con desenfoque y línea de 1px.
  - Portada a sangre con el showreel (`media/ShowreelHero`), proyectos destacados en una rueda 3D que gira sin parar y adelanta la tarjeta bajo el cursor, deteniéndose (`media/ProjectWheel`, solo CSS; se repiten tarjetas si hay pocos proyectos), "Sobre mí" en dos columnas (`sections/AboutSplit`), cinta de clientes (`sections/ClientsMarquee`) y pie con el nombre a gran escala (`layout/Footer`).
  - Páginas interiores: encabezado común `layout/PageHero` (titular en serif itálica), tarjetas `rounded-[1.25rem] border border-line bg-elevated`, botón por defecto en píldora con círculo dorado (`ui/Button`, variantes `pill | line | text`).
  - Aparición al entrar en pantalla con `ui/Reveal`.

## 5. Flujo de trabajo
1. Para añadir un proyecto: nueva entrada en `src/data/projects.ts` (los enlaces `youtu.be/ID` y `youtube.com/shorts/ID` dan el `youtubeId`). La página `/proyectos/<slug>` se genera sola.
2. Cada cambio debe pasar `npx tsc --noEmit` y `npm run build` sin advertencias, y revisarse visualmente en escritorio (1440 px) y móvil (390 px) sin scroll horizontal.
3. Commits en español, descriptivos; push a la rama de trabajo para que Vercel despliegue.

## 6. Notas de implementación (estado actual)
- Next.js 16: `params` en páginas dinámicas es una `Promise` (usar `await params`).
- Tailwind v4: los tokens se exponen como utilidades en `src/app/globals.css` (`@theme inline`): `bg-bg`, `bg-elevated`, `border-line`, `text-fg`, `text-muted`, `text-accent`, `font-serif`, `font-sans`, `ease-cine`. Las clases deben ser literales (nada de `md:grid-cols-${n}`).
- Proyectos reales: Showreel, Andes Epic 2025, Turrim Dei (2 videos), Páramo de Santurbán, NIDO · Making of, Vértice Visual (3 videos). Sus textos son borradores a confirmar por Diego (ver `// TODO`). NIDO, Páramo de Santurbán, Turrim Dei y Andes Epic (10 fotos) tienen fotos propias; Vértice Visual se queda sin galería por decisión de Diego; su póster es el rombo del logo sobre carbón (`stills/vertice-visual-promocional/marca.jpg`).
- Contacto real: correo `diego.galindo.filmmaking@gmail.com`, teléfono/WhatsApp `+57 314 330 6173`, Instagram `@diego.vertice` (única red por ahora).
- Página **Color** (`/color` y `/en/color`, en el menú): encabezado editorial + el interactivo de color grading `public/color-grading/index.html` (inglés: `public/color-grading/en/index.html`, generado con `color-grading/tools/traducir-en.mjs`) dentro de un iframe que se ajusta a la altura de su contenido (`media/AutoHeightFrame`). El interactivo es autocontenido y se regenera desde `color-grading/` (ver su README); tiene estilo propio (Inter/Oswald, azul y ámbar).
- Retrato en `public/images/retrato.jpg` (`profile.portrait`), con velado superior para que la navegación se lea.
- Pendiente de datos reales: cifras (`metrics`, ocultas), texto de disponibilidad en Contacto, lista concreta de equipo.
