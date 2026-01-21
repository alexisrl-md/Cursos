const express = require('express');
const app = express();
const PORT = 3000;
const API_URL = 'https://api.escuelajs.co/api/v1/products';

// Única ruta - Lista de productos
app.get('/', async (req, res) => {
  // Fetch productos desde la API
  const response = await fetch(API_URL);
  const products = await response.json();

  // Genera HTML en el servidor
  const html = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SSR Demo</title>
  <style>
    body { font-family: sans-serif; padding: 2rem; background: #f5f5f5; }
    .container { max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; }
    h1 { color: #333; }
    .product { padding: 1rem; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; }
    .price { color: #667eea; font-weight: bold; }
    .badge { background: #667eea; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Productos <span class="badge">SSR</span></h1>
    ${products.map(p => `
      <div class="product">
        <span>${p.title}</span>
        <span class="price">$${p.price}</span>
      </div>
    `).join('')}
    <p style="margin-top: 1rem; color: #888; font-size: 0.875rem;">
      Renderizado: ${new Date().toISOString()}
    </p>
  </div>
</body>
</html>
  `;

  res.send(html);
});

app.listen(PORT, () => {
  console.log(`Servidor SSR en http://localhost:${PORT}`);
});
