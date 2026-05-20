# Alarma IoT Telegram Bot

## Instalar dependencias
```bash
npm install
Configurar variables de entorno

Crear archivo .env con:

TELEGRAM_BOT_TOKEN=TU_TOKEN_AQUI
PORT=3000
Ejecutar
npm start
Endpoints
POST /api/alert
GET /api/command
POST /api/command/clear
Comandos del bot
/start
/estado
/apagar

---

# Cómo probarlo

## 1. Instalar dependencias
En la carpeta del proyecto:

```bash
npm install
2. Poner tu token en .env
3. Ejecutar
npm start
4. En Telegram

Hablas con tu bot y pruebas:

/start
/estado
/apagar
5. Probar la API

Por ejemplo en navegador o Postman:

Consultar comando
http://localhost:3000/api/command