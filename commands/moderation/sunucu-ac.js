const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { logGenel } = require("../../systems/logger");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("sunucu-ac")
    .setDescription("Sunucu kilidini açar — @everyone tekrar yazabilir.")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const everyoneRole = interaction.guild.roles.everyone;
    const channels = interaction.guild.channels.cache.filter(c => c.isTextBased());
    let count = 0;
    for (const [, ch] of channels) {
      await ch.permissionOverwrites.edit(everyoneRole, { SendMessages: null }).catch(() => {});
      count++;
    }
    await logGenel(interaction.guild, "🔓 Sunucu Açıldı", `**Yetkili:** ${interaction.user.tag}\n**Etkilenen:** ${count} kanal`, 0x57f287);
    interaction.reply(`🔓 Sunucu açıldı. (${count} kanal)`);
  },
};
