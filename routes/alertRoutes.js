const express = require("express");

function createAlertRoutes(bot) {
  const router = express.Router();
  const defaultChatId = process.env.TELEGRAM_CHAT_ID;

  router.post("/alert", async (req, res) => {
    try {
      const { event } = req.body;

      if (!defaultChatId || !event) {
        return res.status(400).json({
          ok: false,
          error: "Falta TELEGRAM_CHAT_ID o event",
        });
      }

      let message = "Evento recibido.";
      if (event === "motion") {
        message = "Movimiento detectado. Alarma activada.";
      }

      await bot.sendMessage(defaultChatId, message);

      return res.json({
        ok: true,
        message: "Alerta enviada correctamente",
      });
    } catch (error) {
      return res.status(500).json({
        ok: false,
        error: error.message,
      });
    }
  });

  return router;
}

module.exports = { createAlertRoutes };