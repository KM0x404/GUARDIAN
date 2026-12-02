// Node.js, discord.js v14 — gelişmiş log sistemi
const { EmbedBuilder } = require("discord.js");
const db = require("./db");

async function sendLog(guild, kanalKey, embed) {
  const id = db.get(kanalKey);
  if (!id) return;
  const ch = guild.channels.cache.get(id);
  if (ch) await ch.send({ embeds: [embed] }).catch(() => {});
}

async function getAuditYetkili(guild, tip, hedefId) {
  try {
    const { AuditLogEvent } = require("discord.js");
    const logs = await guild.fetchAuditLogs({ type: tip, limit: 1 });
    const entry = logs.entries.first();
    if (!entry) return null;
    if (hedefId && entry.target?.id !== hedefId) return null;
    if (Date.now() - entry.createdTimestamp > 5000) return null;
    return entry.executor;
  } catch { return null; }
}

// ── MOD LOG — ban/kick/warn/mute/rol ──────────────────────────
async function logMod(guild, baslik, aciklama, renk = 0xff0000, fields = [], thumbnail = null) {
  const embed = new EmbedBuilder()
    .setTitle(baslik)
    .setDescription(aciklama)
    .setColor(renk)
    .setTimestamp()
    .setFooter({ text: guild.name, iconURL: guild.iconURL() ?? undefined });
  if (fields.length) embed.addFields(fields);
  if (thumbnail) embed.setThumbnail(thumbnail);
  await sendLog(guild, "modLogKanalId", embed);
}

// ── TÜM LOGLAR — mesaj/ses/invite/nick ───────────────────────
async function logTum(guild, baslik, aciklama, renk = 0x5865f2, fields = [], thumbnail = null) {
  const embed = new EmbedBuilder()
    .setTitle(baslik)
    .setDescription(aciklama)
    .setColor(renk)
    .setTimestamp()
    .setFooter({ text: guild.name, iconURL: guild.iconURL() ?? undefined });
  if (fields.length) embed.addFields(fields);
  if (thumbnail) embed.setThumbnail(thumbnail);
  await sendLog(guild, "tumLogKanalId", embed);
}

async function logInvite(guild, baslik, aciklama, renk, fields = []) {
  await logTum(guild, baslik, aciklama, renk ?? 0xfee75c, fields);
}
async function logKlup(guild, baslik, aciklama, renk, fields = []) {
  await logTum(guild, baslik, aciklama, renk ?? 0x57f287, fields);
}
// eski API uyumluluğu
async function logGenel(guild, b, a, r, f) { await logMod(guild, b, a, r, f ?? []); }
async function logDetayli(guild, b, a, r, f) { await logTum(guild, b, a, r, f ?? []); }

module.exports = { logMod, logTum, logGenel, logDetayli, logInvite, logKlup, getAuditYetkili };
