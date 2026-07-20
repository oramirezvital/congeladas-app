const express = require('express');
const path = require('path');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// ────────────────────────────────────────────────
//  Función para enviar mensaje a WhatsApp via CallMeBot
// ────────────────────────────────────────────────
async function enviarWhatsApp(mensaje) {
  const telefono = process.env.WHATSAPP_PHONE;   // Tu número con código de país, ej: 521XXXXXXXXXX
  const apiKey   = process.env.CALLMEBOT_APIKEY; // API key de CallMeBot

  if (!telefono || !apiKey) {
    console.warn('⚠️  WhatsApp no configurado. Revisa WHATSAPP_PHONE y CALLMEBOT_APIKEY en .env');
    return;
  }

  const url = `https://api.callmebot.com/whatsapp.php?phone=${telefono}&text=${encodeURIComponent(mensaje)}&apikey=${apiKey}`;

  try {
    await axios.get(url);
    console.log('✅ WhatsApp enviado correctamente');
  } catch (err) {
    console.error('❌ Error enviando WhatsApp:', err.message);
  }
}

// ────────────────────────────────────────────────
//  Endpoint principal: recibir pedido
// ────────────────────────────────────────────────
app.post('/api/pedido', async (req, res) => {
  const { sabores, total, nombre, telefono, casa } = req.body;

  // Validación básica
  if (!sabores || Object.keys(sabores).length === 0 || !nombre || !casa) {
    return res.status(400).json({ error: 'Datos incompletos' });
  }

  // Armar el mensaje de WhatsApp
  const ahora = new Date().toLocaleString('es-MX', {
    timeZone: 'America/Mexico_City',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  let detalleSabores = '';
  let cantidadTotal = 0;
  let totalCalculado = 0;
  for (const sabor in sabores) {
    const cant = sabores[sabor];
    const subtotal = cant * 25;
    cantidadTotal += cant;
    totalCalculado += subtotal;
    detalleSabores += `   • ${sabor} x${cant} (25 pesos c/u) = ${subtotal} pesos\n`;
  }

  const mensaje =
    `🧊 *NUEVO PEDIDO* 🧊\n` +
    `👤 *Cliente:* ${nombre}\n` +
    `📱 *Tel:* ${telefono || 'No proporcionado'}\n` +
    `🏠 *Casa:* ${casa}\n` +
    `\n🍧 *Pedido:*\n${detalleSabores}\n` +
    `🔢 *Cantidad total:* ${cantidadTotal} congelada${cantidadTotal > 1 ? 's' : ''}\n` +
    `💰 *Precio unitario:* 25 pesos\n` +
    `💵 *TOTAL A COBRAR:* ${totalCalculado} pesos\n` +
    `🕐 *Hora:* ${ahora}`;

  console.log('\n📦 Pedido recibido:');
  console.log(`   Cliente: ${nombre} | Casa: ${casa}`);
  console.log(`   Detalle:`);
  for (const sabor in sabores) {
    console.log(`     • ${sabor} x${sabores[sabor]} = $${sabores[sabor] * 25}`);
  }
  console.log(`   Total: $${total}`);

  // Enviar notificación a WhatsApp
  await enviarWhatsApp(mensaje);

  res.json({ ok: true, mensaje: 'Pedido recibido correctamente' });
});

// ────────────────────────────────────────────────
//  Rutas de páginas
// ────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/confirmacion', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/confirmacion.html'));
});

// ────────────────────────────────────────────────
//  Iniciar servidor
// ────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🧊 Servidor de congeladas corriendo en http://localhost:${PORT}`);
  console.log(`   Comparte este link con tus vecinos para que hagan pedidos\n`);
});
