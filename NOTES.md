**Las métricas que existen:**

| Métrica | ¿Qué mide? | Descripción |
|---------|------------|-------------|
| **FCP** | First Contentful Paint | Primer contenido visible en pantalla |
| **LCP** | Largest Contentful Paint | El elemento más grande visible |
| **CLS** | Cumulative Layout Shift | Estabilidad visual (¿se mueve todo?) |
| **INP** | Interaction to Next Paint | Tiempo de respuesta a interacciones |
| **FID** | First Input Delay | Tiempo hasta primera interacción (deprecado) |
| **TTFB** | Time to First Byte | Tiempo hasta primer byte del servidor |

---

**Estrategias de Rendering:**

| | **SSR** | **SSG** | **CSR** |
|---|---------|---------|---------|
| **¿Dónde se hace el fetch?** | Servidor (cada request) | Servidor (build time) | Navegador |
| **¿Dónde se genera el HTML?** | Servidor | Servidor | Navegador |
| **¿Cuándo?** | En cada visita | Una vez al hacer build | Cuando carga la página |
| **HTML inicial** | Completo | Completo | Vacío (solo "Cargando...") |
| **SEO** | ✅ Bueno | ✅ Bueno | ❌ Malo |
| **TTFB** | Lento (espera API) | Rápido | Rápido |
| **Datos frescos** | ✅ Siempre | ❌ Del build | ✅ Siempre |

**Tabla técnica de referencia:**

| Aspecto | **SSR** | **SSG** | **CSR** |
|---------|---------|---------|---------|
| **¿Dónde se hace el fetch?** | Servidor (cada request) | Servidor (build time) | Navegador |
| **¿Dónde se genera el HTML?** | Servidor | Servidor | Navegador |
| **¿Cuándo?** | En cada visita | Una vez al hacer build | Cuando carga la página |
| **HTML inicial** | ✅ Completo | ✅ Completo | ❌ Vacío (solo "Cargando...") |
| **SEO** | ✅ Excelente | ✅ Excelente | ❌ Problemático |
| **TTFB** | ⚠️ Lento (espera API) | ✅ Muy rápido | ✅ Rápido |
| **Datos frescos** | ✅ Siempre actualizados | ❌ Del momento del build | ✅ Siempre actualizados |
| **Carga del servidor** | ⚠️ Alta | ✅ Mínima | ✅ Mínima |
