# 🧊 App de Congeladas a Domicilio

App web para que tus vecinos hagan pedidos de congeladas y te llegue una notificación a WhatsApp.

---

## ¿Cómo funciona?

1. El vecino abre la app en su celular
2. Elige el/los sabores, la cantidad y ve el total
3. Escribe su nombre y número de casa
4. Le da "Pedir ahora"
5. **A ti te llega un mensaje de WhatsApp** con todos los datos del pedido
6. El vecino ve una pantalla de confirmación y espera que llegues

---

## Configuración inicial (solo una vez)

### 1. Instalar Node.js
Descárgalo desde https://nodejs.org (versión LTS)

### 2. Instalar dependencias
Abre una terminal en la carpeta `congeladas-app` y ejecuta:
```
npm install
```

### 3. Activar CallMeBot para WhatsApp (GRATIS)
Para recibir los pedidos en tu WhatsApp personal:

1. Agrega el número **+34 644 38 94 60** a tus contactos con el nombre "CallMeBot"
2. Manda este mensaje por WhatsApp a ese número:
   ```
   I allow callmebot to send me messages
   ```
3. En unos segundos recibirás tu **API Key** (un número de 7 dígitos)
4. Abre el archivo `.env` y rellena:
   ```
   WHATSAPP_PHONE=521XXXXXXXXXX   ← tu número con código de país (México = 52, luego el 10 dígitos)
   CALLMEBOT_APIKEY=1234567        ← la API key que te mandaron
   ```

### 4. Iniciar la app
```
npm start
```

La app queda corriendo en `http://localhost:3000`

---

## Compartir con tus vecinos

Para que tus vecinos puedan acceder desde su celular necesitas compartir tu IP local:

1. Abre una terminal y escribe `ipconfig` (Windows) o `ifconfig` (Mac/Linux)
2. Busca tu dirección IPv4, algo como `192.168.1.X`
3. Comparte este link por WhatsApp o en el grupo del vecindario:
   ```
   http://192.168.1.X:3000
   ```
   *(Reemplaza la X con tu número real)*

> **Nota:** Tanto tu teléfono como los de tus vecinos deben estar en la misma red WiFi para usar la IP local. Si quieres que funcione desde cualquier red, necesitas desplegarlo en internet (ver sección abajo).

---

## Ejemplo de notificación que recibirás

```
🧊 NUEVO PEDIDO 🧊
👤 Cliente: María García
🏠 Casa/Depa: Casa 14
🍧 Sabor(es): Fresa, Limón
🔢 Cantidad: 2 unidades
💵 Total: $50 pesos
🕐 Hora: 04:30 PM
```

---

## Desplegar en internet (opcional)

Si quieres que funcione desde cualquier lugar sin depender de la WiFi, puedes subirlo gratis a **Railway**:

1. Crea cuenta en https://railway.app
2. Conecta tu repositorio de GitHub
3. Agrega las variables de entorno (`WHATSAPP_PHONE`, `CALLMEBOT_APIKEY`) en el panel de Railway
4. Railway te dará un link público que puedes compartir con todos

---

## Archivos del proyecto

```
congeladas-app/
├── public/
│   ├── index.html        ← Página que ven los vecinos
│   └── confirmacion.html ← Pantalla de pedido enviado
├── src/
│   └── server.js         ← Servidor Node.js
├── .env                  ← Tu configuración privada (no compartir)
├── package.json
└── README.md
```
