// Node.js, discord.js v14 — gelişmiş koruma sistemi
// link, harici bot, mention spam, caps, flood, raid, harici sunucu daveti
const db = require("./db");
const { logMod } = require("./logger");

// spam takip
const mesajGecmisi = new Map(); // uid → [{time}]
const uyariSayaci  = new Map(); // uid → count

const LINK_REGEX    = /https?:\/\/[^\s]+/gi;
const DISCORD_REGEX = /discord\.gg\/[a-zA-Z0-9]+|discord\.com\/invite\/[a-zA-Z0-9]+/gi;
const IP_REGEX      = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g;

function getAyar(key, def) {
  const v = db.get(key);
  return v === null ? def : v;
}

async function uyar(message, sebep, otoBan = false) {
  const uid = message.author.id;
  const count = (uyariSayaci.get(uid) ?? 0) + 1;
  uyariSayaci.set(uid, count);

  await message.delete().catch(() => {});

  const uyariMsg = await message.channel.send(
    `⚠️ <@${uid}> **${sebep}** | Uyarı: **${count}/3**`
  );
  setTimeout(() => uyariMsg.delete().catch(() => {}), 7000);

  await logMod(
    message.guild,
    "🛡️ Koruma Sistemi",
    `> <@${uid}> **${sebep}** nedeniyle uyarıldı.`,
    0xff9900,
    [
      { name: "👤 Kullanıcı", value: `${message.author.tag}\n\`${message.author.id}\``, inline: true },
      { name: "📍 Kanal",     value: `<#${message.channel.id}>`,                        inline: true },
      { name: "⚠️ Uyarı",    value: `${count}/3`,                                       inline: true },
      { name: "💬 Mesaj",     value: message.content?.slice(0, 300) || "*[dosya]*",      inline: false },
    ]
  );

  // 3 uyarıda timeout
  if (count >= 3) {
    await message.member?.timeout(10 * 60 * 1000, sebep).catch(() => {});
    uyariSayaci.set(uid, 0);
    await logMod(
      message.guild,
      "🔇 Otomatik Timeout",
      `> <@${uid}> 3 uyarı limitine ulaştı — **10 dakika** timeout.`,
      0xff0000,
      [{ name: "👤 Kullanıcı", value: `${message.author.tag}`, inline: true }]
    );
  }
}

async function kontrol(message, client) {
  if (!message.guild || message.author.bot) return;
  const member = message.member;
  if (!member) return;

  // yetkililer muaf
  const muafRoller = [
    db.get("ownerRolId"), db.get("adminRolId"),
    db.get("modRolId"),   db.get("yetkiliRolId"),
  ].filter(Boolean);
  if (muafRoller.some(id => member.roles.cache.has(id))) return;

  const icerik = message.content;

  // ── LİNK KORUMA ───────────────────────────────────────────
  if (getAyar("koruma_link", false)) {
    if (LINK_REGEX.test(icerik) && !DISCORD_REGEX.test(icerik)) {
      return uyar(message, "Link paylaşımı yasak");
    }
  }

  // ── HARİCİ SUNUCU DAVETİ KORUMA ──────────────────────────
  if (getAyar("koruma_invite", true)) {
    if (DISCORD_REGEX.test(icerik)) {
      return uyar(message, "Harici sunucu daveti yasak");
    }
  }

  // ── IP KORUMA ─────────────────────────────────────────────
  if (getAyar("koruma_ip", true)) {
    if (IP_REGEX.test(icerik)) {
      return uyar(message, "IP adresi paylaşımı yasak");
    }
  }

  // ── CAPS KORUMA (% 70+ büyük harf, 10+ karakter) ─────────
  if (getAyar("koruma_caps", true)) {
    if (icerik.length >= 10) {
      const buyuk = icerik.replace(/[^A-ZÇŞĞÜÖİ]/g, "").length;
      const oran  = buyuk / icerik.replace(/\s/g, "").length;
      if (oran > 0.7) return uyar(message, "Aşırı büyük harf kullanımı yasak");
    }
  }

  // ── MENTION SPAM (5+ mention) ─────────────────────────────
  if (getAyar("koruma_mention", true)) {
    const mentionSayisi = (message.mentions.users.size + message.mentions.roles.size);
    if (mentionSayisi >= 5) return uyar(message, "Mention spam yasak");
  }

  // ── FLOOD KORUMA (5 saniyede 5+ mesaj) ───────────────────
  if (getAyar("koruma_flood", true)) {
    const uid  = message.author.id;
    const now  = Date.now();
    const list = (mesajGecmisi.get(uid) ?? []).filter(t => now - t < 5000);
    list.push(now);
    mesajGecmisi.set(uid, list);
    if (list.length >= 5) {
      mesajGecmisi.set(uid, []);
      return uyar(message, "Mesaj spamı yasak");
    }
  }

  // ── HARİCİ BOT KORUMA ─────────────────────────────────────
  if (getAyar("koruma_bot", true) && message.author.bot) {
    const izinliBot = db.get("izinliBotlar") ?? [];
    if (!izinliBot.includes(message.author.id)) {
      await message.delete().catch(() => {});
    }
  }
}

module.exports = { kontrol };
