const db = require("../systems/db");
const { kontrol } = require("../systems/koruma");
const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const config = require("../config");

module.exports = {
  name: "messageCreate",
  async execute(message, client) {
    if (!message.guild) return;

    // koruma sistemi
    await kontrol(message, client);

    if (message.author.bot) return;

    // honeypot
    const honeypotKanalId = db.get("honeypotKanalId");
    if (db.get("honeypotAcik") && honeypotKanalId && message.channel.id === honeypotKanalId) {
      await message.delete().catch(() => {});
      await message.member?.ban({ reason: "Honeypot kanalına mesaj attı." }).catch(() => {});
      const { logMod } = require("../systems/logger");
      await logMod(message.guild, "🍯 Honeypot Ban",
        `> <@${message.author.id}> danger-zone kanalına mesaj attı — otomatik banlandı.`,
        0xff0000, [
          { name: "👤 Kullanıcı", value: `${message.author.tag}\n\`${message.author.id}\``, inline: true },
          { name: "💬 Mesaj",     value: message.content?.slice(0, 300) || "*[dosya]*",     inline: false },
        ]
      );
      return;
    }

    // medya kanalı
    const mediaKanalId = db.get("mediaKanalId");
    if (db.get("mediaAcik") && mediaKanalId && message.channel.id === mediaKanalId) {
      if (message.attachments.size === 0 && !message.content.startsWith("http")) {
        await message.delete().catch(() => {});
      }
    }

    // .yardım
    if (message.content.toLowerCase() === ".yardım" || message.content.toLowerCase() === ".yardim") {
      const modEmbed = new EmbedBuilder()
        .setTitle("🛡️ Moderasyon")
        .setColor(0x5865f2)
        .setDescription([
          "`/ban` `/unban` `/forceban` `/ban-list`",
          "`/kick` `/mute` `/unmute` `/warn`",
          "`/clear` `/rol-al`",
          "`/kanal-aciklama` `/oylama`",
          "`/giris-cikis` `/giris-cikis-kapat` `/giris-cikis-mesaj`",
          "`/sunucu-kapat` `/sunucu-ac` `/sunucu-kur`",
          "`/oto-rol` `/oto-rol-kapat` `/oto-tag` `/oto-tag-kapat`",
          "`/medya-kanali` `/kufur-engel` `/reklam-engel`",
          "`/timeout-sistemi` `/timeout-sistemi-sifirla`",
          "`/honeypot` `/log-ayar`",
        ].join("\n"));

      const kayitEmbed = new EmbedBuilder()
        .setTitle("📝 Kayıt & Ticket")
        .setColor(0x57f287)
        .setDescription([
          "`/kayit-sistemi` `/kayit-sistemi-kapat` `/kayit`",
          "`/ticket-kur` `/destek-sistemi` `/destek-sistemi-sifirla`",
        ].join("\n"));

      const korumEmbed = new EmbedBuilder()
        .setTitle("🔒 Koruma")
        .setColor(0xff9900)
        .setDescription([
          "`/koruma link` — link engeli",
          "`/koruma invite` — harici davet engeli",
          "`/koruma caps` — büyük harf engeli",
          "`/koruma mention` — mention spam engeli",
          "`/koruma flood` — mesaj flood engeli",
          "`/koruma bot` — harici bot engeli",
          "`/koruma ip` — IP engeli",
          "`/koruma durum` — sistem durumu",
        ].join("\n"));

      const kulEmbed = new EmbedBuilder()
        .setTitle("👤 Kullanıcı")
        .setColor(0xfee75c)
        .setDescription([
          "`/avatar` `/banner` `/kullanici-bilgi`",
          "`/sunucu-bilgi` `/sunucupp` `/kurucu-kim`",
          "`/ping` `/istatistik` `/say` `/davet`",
        ].join("\n"));

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setLabel("Destek").setStyle(ButtonStyle.Link).setURL(config.destekSunucusu ?? "https://discord.gg/").setEmoji("🔗"),
        new ButtonBuilder().setLabel("Davet").setStyle(ButtonStyle.Link).setURL(`https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&permissions=8&scope=bot%20applications.commands`).setEmoji("➕")
      );

      await message.reply({ embeds: [modEmbed, kayitEmbed, korumEmbed, kulEmbed], components: [row] });
    }
  },
};
