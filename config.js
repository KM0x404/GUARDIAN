// statik config — token/clientId/guildId buraya
// geri kalan ID'ler data/config.json'a yazılır, oradan okunur
const db = require("./systems/db");

const static_config = {
  token:  "YOUR TOKEN",
  clientId: "",
  guildId:  "",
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
