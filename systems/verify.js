const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require("discord.js");
const db = require("./db");

async function sendVerifyMessage(client) {
  const guildId  = require("../config").guildId;
  const channelId = db.get("verifyChannelId");
  if (!guildId || !channelId) return;

  const guild = client.guilds.cache.get(guildId);
  if (!guild) return;
  const ch = guild.channels.cache.get(channelId);
  if (!ch) return;

  const msgs = await ch.messages.fetch({ limit: 10 });
  const old = msgs.filter(m => m.author.id === client.user.id);
  if (old.size > 0) await ch.bulkDelete(old).catch(() => {});

  const embed = new EmbedBuilder()
    .setTitle("✅ Sunucu Doğrulama")
    .setDescription("Sunucuya erişmek için aşağıdaki butona tıkla.\nButona basarak kuralları okuduğunu kabul ediyorsun.")
    .setColor(0x5865f2)
    .setFooter({ text: "Verified rolü almayanlar hiçbir kanalı göremez." });

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId("verify_button").setLabel("Doğrula ✅").setStyle(ButtonStyle.Success)
  );

  await ch.send({ embeds: [embed], components: [row] });
}

async function lockdownMember(member) {
  const channelId = db.get("verifyChannelId");
  if (!channelId) return;
  const ch = member.guild.channels.cache.get(channelId);
  if (ch) {
    const msg = await ch.send(`👋 <@${member.id}> doğrulamak için butona bas.`);
    setTimeout(() => msg.delete().catch(() => {}), 15000);
  }
}

module.exports = { sendVerifyMessage, lockdownMember };
