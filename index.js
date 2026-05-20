require("dotenv").config();

const express = require("express");
const { initTelegramBot } = require("./bot/telegramBot");
const { createAlertRoutes } = require("./routes/alertRoutes");
const { createCommandRoutes } = require("./routes/commandRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!TOKEN) {
  console.error("Falta TELEGRAM_BOT_TOKEN en el archivo .env");
  process.exit(1);
}

app.use(express.json());

const bot = initTelegramBot(TOKEN);

app.use("/api", createAlertRoutes(bot));
app.use("/api", createCommandRoutes());

app.get("/", (req, res) => {
  res.send("API de alarma IoT con Telegram funcionando");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});