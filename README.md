# ShowMeWhere · Sitio Web Institucional (React + TypeScript)

Rediseño moderno, rápido y bilingüe (**ES / EN**) de la página web institucional de **ShowMeWhere**, consultora especializada en **Teledetección Avanzada (Remote Sensing)**, **Observación de la Tierra** y **Ciencia de Datos Geoespaciales** para soluciones basadas en la naturaleza y gestión sostenible del territorio.

---

## Características Principales

- **Soporte Bilingüe (ES / EN):** Selector instantáneo de idioma en la barra de navegación con persistencia en `localStorage` y actualización automática del atributo `<html lang>`.
- **Identidad Visual Fiel a ShowMeWhere:** Mantiene la paleta distintiva de la web original (`showmewhere.com`), modernizada con transiciones fluidas, grillas geoespaciales sutiles y alto contraste.
- **Ultra Rápida y Liviana:** Construida con Vite 8 + Tailwind CSS v4 (bundle de producción comprimido de ~6.8 kB de CSS y ~90 kB de JS).
- **Diseño 100% Responsivo y Accesible:** Menú adaptable para móviles, navegación por teclado (`Escape` para cerrar modales), atributos ARIA en tabs, acordeones y diálogos.
- **Experiencias Interactivas:**
  - **Portafolio filtrable** por categoría (*Todos*, *Carbono Forestal*, *Inundaciones*, *Cobertura*, *Incendios*) con **modal de Caso de Estudio** (metodología, impacto ambiental y stack de sensores).
  - **Lector modal de Artículos (Blog):** Permite leer los artículos completos sin salir de la página ni enlaces rotos.
  - **Acordeón técnico de Preguntas Frecuentes (FAQ).**
  - **Formulario de Contacto validado** con confirmación inmediata de envío.

---

## Stack Tecnológico

| Tecnología | Uso |
| :--- | :--- |
| **React 19** | Construcción de interfaz modular basada en componentes |
| **TypeScript** | Tipado estricto para datos bilingües y props |
| **Vite 8** | Servidor de desarrollo instantáneo y empaquetado de producción |
| **Tailwind CSS v4** | Sistema de diseño utility-first y tokens personalizados |
| **Lucide React** | Iconografía técnica y geoespacial |
| **Google Fonts** | `Karla` (títulos display) + `Inconsolata` (cuerpo técnico monoespaciado) |

---

## Paleta de Colores e Identidad Visual

| Token | Hex | Uso principal |
| :--- | :--- | :--- |
| `--color-teal-primary` | `#1a5354` | Header y bandas alternas principales |
| `--color-teal-deep` | `#062122` | Fondo base oscuro y secciones de contraste |
| `--color-cream` | `#F4E0D9` | Tipografía principal y bordes finos de `1px` |
| `--color-lime-primary` | `#9EFF34` | Acento neón, logo satelital y botones CTA |
| `--color-lime-soft` | `#B6FF67` | Etiquetas técnicas, métricas y estados activos |

---

## Estructura del Proyecto

```text
showmewhere-web/
├── public/
│   ├── favicon.svg                      # Logo satelital SVG de ShowMeWhere
│   └── images/                          # Imágenes satelitales de alta resolución
│       ├── portfolio-flood-carbon.jpg   # Cuenca fluvial y dosel tropical (Hero y Carbono)
│       ├── earth-globe.jpg              # Globo terrestre desde órbita baja
│       └── coastal-mangroves.jpg        # Delta costero y manglares
├── src/
│   ├── components/
│   │   ├── Navbar.tsx                   # Barra fija, logo SVG, menú móvil y selector ES/EN
│   │   ├── Hero.tsx                     # Portada satelital full-bleed y barra de telemetría
│   │   ├── SolutionsAndServices.tsx     # Soluciones, 4 servicios core y propuesta de valor
│   │   ├── PortfolioSection.tsx         # Grilla filtrable + modal de Caso de Estudio
│   │   ├── TeamAndBlog.tsx              # Equipo (4 especialistas) + Blog con lector modal
│   │   └── ResourcesAndContact.tsx      # FAQ en acordeón, formulario de contacto y footer
│   ├── data/
│   │   └── content.ts                   # Contenido tipado completo en Español e Inglés
│   ├── App.tsx                          # Orquestación de secciones y estado de idioma
│   ├── index.css                        # Tokens de tema Tailwind v4 y animaciones
│   └── main.tsx                         # Punto de entrada React
├── index.html                           # Metadatos y carga de fuentes Karla + Inconsolata
├── vite.config.ts                       # Configuración de Vite + Tailwind v4
└── package.json                         # Dependencias y scripts
```

---

## Secciones Incluidas

1. **Inicio (Hero):** Encabezado de alto impacto sobre imagen satelital, accesos rápidos a Servicios y Portafolio, y barra inferior de telemetría (*Constelaciones*, *Especialidad*, *Cobertura*).
2. **01 / Soluciones de Observación Terrestre:** Resumen de capacidades y vista orbital terrestre con retícula geoespacial (`WGS84 · EPSG:4326`).
3. **02 / Capacidades Principales (Servicios):**
   - `SRV-01` Mapeo de Uso y Cobertura del Suelo (LULC)
   - `SRV-02` Mapeo de Carbono Forestal (REDD+, ARR, NDC MRV)
   - `SRV-03` Mapeo y Análisis de Incendios (dNBR / VIIRS / Sentinel-2)
   - `SRV-04` Mapeo de Inundaciones y Riesgo Hídrico (Sentinel-1 SAR)
4. **03 / Propuesta de Valor:** Especialistas en Soluciones Basadas en la Naturaleza, mapeo multitemporal de 10m–30m y análisis todo-clima SAR + óptico.
5. **04 / Portafolio:** Proyectos destacados interactivos con filtros y modal técnico detallado.
6. **05 / Equipo:** Perfiles de **Carlos Giménez**, **Cecilia Nuñez**, **Alicia Knapps** y **Diego Fernando Gómez Duarte**, incluyendo enlaces directos a LinkedIn y stack de herramientas.
7. **06 / Blog:** Artículos técnicos sobre manglares en Indonesia y clasificaciones LULC con vista de lectura en modal.
8. **07 / Recursos y FAQ:** Acordeón con respuestas sobre precisión cartográfica, sensores, monitoreo bajo nubosidad y formatos de entrega (`COG`, `GeoPackage`, `GEE`, `Power BI`).
9. **08 / Contacto y Footer:** Formulario validado (*Nombre*, *Correo*, *Asunto*, *Mensaje*) y pie de página con navegación rápida.

---

## Instalación y Uso Local

Requiere **Node.js 18+** instalado.

```bash
# 1. Clonar el repositorio
git clone https://github.com/Maurgl27/Showmeweb_1.0.git
cd Showmeweb_1.0

# 2. Instalar dependencias
npm install

# 3. Ejecutar servidor de desarrollo
npm run dev
```

La aplicación quedará disponible en `http://localhost:5173`.

### Scripts Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor local de desarrollo con recarga rápida (HMR) |
| `npm run build` | Ejecuta validación de tipos (`tsc -b`) y genera el build optimizado en `dist/` |
| `npm run preview` | Previsualiza localmente el build de producción |
| `npm run lint` | Verifica reglas de código y estilo |

---

## Registro de Actualizaciones (Changelog)

### `v1.0.0` — Lanzamiento Inicial
- Migración completa desde WordPress hacia **React 19 + TypeScript + Vite + Tailwind CSS v4**.
- Implementación de identidad visual inspirada en `showmewhere.com` (`#1a5354`, `#062122`, `#F4E0D9`, `#9EFF34`).
- Traducción integral y soporte bilingüe **ES / EN** con guardado automático de preferencia.
- Generación e integración de imágenes satelitales locales de alta resolución (cero enlaces externos rotos).
- Incorporación de filtros y modales interactivos en **Portafolio** y **Blog** (reemplazando enlaces `/blog` que devolvían 404 en el sitio anterior).
- Corrección de enlaces de **LinkedIn** del equipo (unificados desde `/about/` y `/team/`).
- Auditoría visual y funcional en navegador: 0 errores de consola, 9/9 imágenes cargadas correctamente y compilación limpia en producción.
- Documentación completa del proyecto en español (`README.md`).

---

## Próximos Pasos Sugeridos

- Conectar el formulario de contacto a un backend o servicio de envíos (por ejemplo, **Formspree**, **Resend**, **EmailJS** o **Supabase Edge Functions**).
- Incorporar las fotografías reales de los integrantes del equipo en `public/images/team/`.
- Desplegar automáticamente en **Vercel**, **Netlify** o **GitHub Pages** conectado a la rama `main`.
