const TelegramBot = require("node-telegram-bot-api");
const { setCommand, getCommand } = require("../services/commandStore");

function initTelegramBot(token) {
  const bot = new TelegramBot(token, { polling: true });

 bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "Bot de alarma IoT activo.\n\nComandos disponibles:\n/estado\n/apagar"
  );
});

  bot.onText(/\/estado/, (msg) => {
    const command = getCommand();
    bot.sendMessage(
      msg.chat.id,
      `Estado del sistema:\nComando pendiente: ${command}`
    );
  });

  bot.onText(/\/apagar/, (msg) => {
    setCommand("alarm_off");
    bot.sendMessage(
      msg.chat.id,
      "Comando registrado: apagar alarma."
    );
  });

  return bot;
}

module.exports = { initTelegramBot };