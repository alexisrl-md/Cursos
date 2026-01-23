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

**Las diferencias clave que afectan rendimiento, SEO y experiencia de usuario:**

| Aspecto | **SSR** | **SSG** | **CSR** |
|---------|---------|---------|---------|
| **¿Dónde se hace el fetch?** | Servidor (cada request) | Servidor (build time) | Navegador |
| **¿Dónde se genera el HTML?** | Servidor | Servidor | Navegador |
| **¿Cuándo?** | En cada visita | Una vez al hacer build | Cuando carga la página |
| **HTML inicial** | ✅ Completo | ✅ Completo | ❌ Vacío (solo "Cargando...") |
| **SEO** | ✅ Excelente | ✅ Excelente | ❌ Problemático |
| **TTFB** | ⚠️ Lento (espera API) | ✅✅ Muy rápido | ✅ Rápido |
| **Datos frescos** | ✅ Siempre actualizados | ❌ Del momento del build | ✅ Siempre actualizados |
| **Interactividad** | ⚠️ Requiere hidratación | ⚠️ Requiere hidratación | ✅ Nativa |
| **Costo servidor** | ⚠️ Alto | ✅ Mínimo | ✅ Bajo |
| **Mejor para** | E-commerce, noticias | Blogs, docs, landing | Apps internas, SaaS |


```
¿Necesitas SEO?
├── NO → ¿Es muy interactivo?
│        ├── SÍ → CSR (dashboard, SaaS)
│        └── NO → SSG (admin interno)
└── SÍ → ¿Los datos cambian frecuentemente?
         ├── SÍ → SSR (e-commerce, noticias)
         └── NO → SSG (blog, docs, landing)
```

**Casos de uso reales:**

| Proyecto | Estrategia | Por qué |
|----------|------------|---------|
| **Blog personal** | SSG | Contenido estático, SEO importante, máxima velocidad |
| **E-commerce** | SSR | Precios/stock actualizados, SEO para productos |
| **Dashboard interno** | CSR | Sin SEO, alta interactividad, usuarios autenticados |
| **Documentación** | SSG | Miles de páginas estáticas, SEO, velocidad |
| **Red social** | SSR | Contenido personalizado, SEO para perfiles públicos |
| **App tipo Figma** | CSR | Interactividad extrema, sin necesidad de SEO |

**Ejemplo de arquitectura híbrida:**
```
mi-ecommerce/
├── /              → SSG (landing page estática, máxima velocidad)
├── /blog          → SSG (artículos que no cambian)
├── /productos     → SSR, CSR (precios y stock actualizados)
├── /carrito       → CSR (interactividad, no necesita SEO)
└── /dashboard     → CSR (panel de usuario, autenticado)
```


```astro
---
// Fetch en build time (SSG) - solo se ejecuta una vez al construir
const API_URL = 'https://api.escuelajs.co/api/v1/products';
const response = await fetch(API_URL);
const products = await response.json();
const buildDate = new Date().toISOString();
---

<!doctype html>
<html lang="en">
	<head>
		<title>Astro Basics</title>
	</head>
	<body>
		<div class="container">
			<h1>Productos <span class="badge">SSG</span></h1>
			{products.map((p: any) => (
			  <div class="product">
				<span>{p.title}</span>
				<span class="price">${p.price}</span>
			  </div>
			))}
			<p class="build-info">
			  Generado en build: {buildDate}
			</p>
		  </div>
	</body>
</html>


<style>
    body { font-family: sans-serif; padding: 2rem; background: #f5f5f5; }
    .container { max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; }
    h1 { color: #333; }
    .product { padding: 1rem; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; }
    .price { color: #10b981; font-weight: bold; }
    .badge { background: #10b981; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
  </style>
```