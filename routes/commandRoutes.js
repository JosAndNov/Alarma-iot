const express = require("express");
const {
  getCommand,
  clearCommand,
} = require("../services/commandStore");

function createCommandRoutes() {
  const router = express.Router();

  router.get("/command", (req, res) => {
    return res.json({
      ok: true,
      command: getCommand(),
    });
  });

  router.post("/command/clear", (req, res) => {
    clearCommand();
    return res.json({
      ok: true,
      message: "Comando limpiado",
    });
  });

  return router;
}

module.exports = { createCommandRoutes };