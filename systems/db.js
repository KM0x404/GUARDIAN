// Node.js — JSON tabanlı kalıcı config storage
// bot yeniden başlasa da ID'ler kaybolmaz
const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "../data/config.json");

function load() {
  try {
    if (!fs.existsSync(DB_PATH)) return {};
    return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
  } catch { return {}; }
}

function save(data) {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

function get(key) {
  return load()[key] ?? null;
}

function set(key, value) {
  const data = load();
  data[key] = value;
  save(data);
}

function setMany(obj) {
  const data = load();
  Object.assign(data, obj);
  save(data);
}

function getAll() {
  return load();
}

module.exports = { get, set, setMany, getAll };
