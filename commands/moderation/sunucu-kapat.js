const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { logGenel } = require("../../systems/logger");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("sunucu-kapat")
    .setDescription("Sunucuyu kilitler — @everyone mesaj gönderemez.")
    .addStringOption(o => o.setName("sebep").setDescription("Sebep"))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const reason = interaction.options.getString("sebep") ?? "Belirtilmedi";
    const everyoneRole = interaction.guild.roles.everyone;
    const channels = interaction.guild.channels.cache.filter(c => c.isTextBased());
    let count = 0;
    for (const [, ch] of channels) {
      await ch.permissionOverwrites.edit(everyoneRole, { SendMessages: false }).catch(() => {});
      count++;
    }
    await logGenel(interaction.guild, "🔒 Sunucu Kapatıldı", `**Yetkili:** ${interaction.user.tag}\n**Sebep:** ${reason}\n**Etkilenen:** ${count} kanal`, 0xff0000);
    interaction.reply(`🔒 Sunucu kilitlendi. (${count} kanal) — Sebep: ${reason}`);
  },
};
