const fs = require('fs');
const path = require('path');

const API_URL = 'https://api.escuelajs.co/api/v1/products';
const OUTPUT_DIR = path.join(__dirname, 'dist');

async function build() {
  console.log('🔨 Iniciando build SSG...');

  // Crear carpeta dist si no existe
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Fetch productos desde la API (solo una vez en build time)
  console.log('📡 Obteniendo datos de la API...');
  const response = await fetch(API_URL);
  const products = await response.json();

  // Genera HTML estático
  const html = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SSG Demo</title>
  <style>
    body { font-family: sans-serif; padding: 2rem; background: #f5f5f5; }
    .container { max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; }
    h1 { color: #333; }
    .product { padding: 1rem; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; }
    .price { color: #10b981; font-weight: bold; }
    .badge { background: #10b981; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Productos <span class="badge">SSG</span></h1>
    ${products.map(p => `
      <div class="product">
        <span>${p.title}</span>
        <span class="price">$${p.price}</span>
      </div>
    `).join('')}
    <p style="margin-top: 1rem; color: #888; font-size: 0.875rem;">
      Generado en build: ${new Date().toISOString()}
    </p>
  </div>
</body>
</html>
  `.trim();

  // Guardar como archivo estático
  const outputPath = path.join(OUTPUT_DIR, 'index.html');
  fs.writeFileSync(outputPath, html);

  console.log(`✅ Build completado: ${outputPath}`);
  console.log(`📂 Ahora puedes servir la carpeta 'dist' con cualquier servidor estático`);
}

build().catch(console.error);
