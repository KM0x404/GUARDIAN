// statik config — token/clientId/guildId buraya
// geri kalan ID'ler data/config.json'a yazılır, oradan okunur
const db = require("./systems/db");

const static_config = {
  token:    "MTU3NzQzNjIzMzA3ODkzOTg0OQ.GxFQO5.cpYxfDdq-ABs46JSgBgwPKpEx1eELXDMU0SwAc",
  clientId: "1577436233078939849",
  guildId:  "1547204528951009322",
  destekSunucusu: "https://discord.gg/Z4DSWHf7Z",
  prefix: "!",
};

// db'den okunan değerleri static ile birleştir
// önce static, sonra db — db override eder
const handler = {
  get(_, key) {
    if (key in static_config) return static_config[key];
    return db.get(key);
  },
  set(_, key, value) {
    if (key in static_config) { static_config[key] = value; return true; }
    db.set(key, value);
    return true;
  }
};

module.exports = new Proxy(static_config, handler);
