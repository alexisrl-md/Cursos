# Web Rendering & Performance - Platzi

Repositorio educativo que demuestra las diferentes estrategias de rendering web y métricas de rendimiento (Core Web Vitals).

## Contenido

- [Estrategias de Rendering](#estrategias-de-rendering)
- [Métricas de Rendimiento](#métricas-de-rendimiento)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Cómo Ejecutar](#cómo-ejecutar)
- [Ejemplos de Landing Pages](#ejemplos-de-landing-pages)

## Estrategias de Rendering

Este proyecto incluye implementaciones prácticas de las tres principales estrategias de rendering:

| Aspecto | **SSR** | **SSG** | **CSR** |
|---------|---------|---------|---------|
| **¿Dónde se hace el fetch?** | Servidor (cada request) | Servidor (build time) | Navegador |
| **¿Dónde se genera el HTML?** | Servidor | Servidor | Navegador |
| **¿Cuándo?** | En cada visita | Una vez al hacer build | Cuando carga la página |
| **HTML inicial** | Completo | Completo | Vacío (solo "Cargando...") |
| **SEO** | Excelente | Excelente | Problemático |
| **TTFB** | Lento (espera API) | Muy rápido | Rápido |
| **Datos frescos** | Siempre actualizados | Del momento del build | Siempre actualizados |
| **Carga del servidor** | Alta | Mínima | Mínima |

### SSR (Server-Side Rendering)

El HTML se genera en el servidor en cada petición. Ideal para contenido dinámico que necesita SEO.

```
rendering/ssr/
├── ssr-server.js   # Servidor Express que renderiza HTML
└── package.json
```

### SSG (Static Site Generation)

El HTML se genera una vez durante el build. Perfecto para contenido que no cambia frecuentemente.

```
rendering/ssg/
├── ssg-build.js    # Script de build que genera HTML estático
├── dist/           # Carpeta con archivos generados
└── package.json
```

### CSR (Client-Side Rendering)

El HTML se genera en el navegador con JavaScript. Útil para aplicaciones interactivas.

```
rendering/csr/
├── index.html      # HTML con JavaScript que renderiza en cliente
└── package.json
```

## Métricas de Rendimiento

Core Web Vitals y otras métricas importantes:

| Métrica | Nombre | Descripción |
|---------|--------|-------------|
| **FCP** | First Contentful Paint | Primer contenido visible en pantalla |
| **LCP** | Largest Contentful Paint | El elemento más grande visible |
| **CLS** | Cumulative Layout Shift | Estabilidad visual (¿se mueve todo?) |
| **INP** | Interaction to Next Paint | Tiempo de respuesta a interacciones |
| **TTFB** | Time to First Byte | Tiempo hasta primer byte del servidor |

## Estructura del Proyecto

```
monorepo/
├── rendering/
│   ├── csr/              # Demo Client-Side Rendering
│   ├── ssr/              # Demo Server-Side Rendering
│   └── ssg/              # Demo Static Site Generation
├── examples/
│   ├── landing.html      # Landing optimizada para FCP
│   ├── landing_bad.html  # Landing sin optimizar
│   └── landing_compress.html
├── imgs/                 # Imágenes explicativas
│   ├── csr.png
│   ├── ssr.png
│   ├── ssg.png
│   └── metrics.png
└── NOTES.md              # Notas de referencia
```

## Cómo Ejecutar

### SSR (Server-Side Rendering)

```bash
cd rendering/ssr
npm install
npm run serve
# Abre http://localhost:3000
```

### SSG (Static Site Generation)

```bash
cd rendering/ssg
npm run build
npm run serve
# Abre http://localhost:3001
```

### CSR (Client-Side Rendering)

```bash
cd rendering/csr
npm run serve
# Abre http://localhost:3002
```

## Ejemplos de Landing Pages

La carpeta `examples/` contiene demos de optimización de Core Web Vitals:

- **landing.html**: Landing page optimizada con:
  - CSS crítico inline
  - Preconnect para Google Fonts
  - Carga no bloqueante de fuentes
  - Diseño responsivo

- **landing_bad.html**: Versión sin optimizar para comparación

### Probar con Lighthouse

1. Abre el archivo HTML en Chrome
2. Presiona `F12` o `Cmd+Opt+I`
3. Ve a la pestaña "Lighthouse"
4. Selecciona "Performance"
5. Clic en "Analyze page load"

## API Utilizada

Todos los ejemplos utilizan la [Fake Store API de Platzi](https://api.escuelajs.co/api/v1/products) para obtener datos de productos.

## Recursos Adicionales

- [Core Web Vitals - web.dev](https://web.dev/vitals/)
- [First Contentful Paint](https://web.dev/articles/fcp)
- [Largest Contentful Paint](https://web.dev/articles/lcp)
- [Cumulative Layout Shift](https://web.dev/articles/cls)

---

Creado para el curso de [Platzi](https://platzi.com)
