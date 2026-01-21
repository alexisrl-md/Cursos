const express = require('express');
const app = express();
const PORT = 3000;

// Datos de ejemplo
const products = [
  { id: 1, name: 'MacBook Pro', price: 1999 },
  { id: 2, name: 'iPhone 15', price: 999 },
  { id: 3, name: 'AirPods Pro', price: 249 },
];

// Única ruta - Lista de productos
app.get('/', async (req, res) => {
  // Simula consulta a DB
  await new Promise(resolve => setTimeout(resolve, 500));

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
  </style>
</head>
<body>
  <div class="container">
    <h1>Productos</h1>
    ${products.map(p => `
      <div class="product">
        <span>${p.name}</span>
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
