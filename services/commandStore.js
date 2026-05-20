let pendingCommand = "none";

function setCommand(command) {
  pendingCommand = command;
}

function getCommand() {
  return pendingCommand;
}

function clearCommand() {
  pendingCommand = "none";
}

module.exports = {
  setCommand,
  getCommand,
  clearCommand,
};