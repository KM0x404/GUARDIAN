const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("clear")
    .setDescription("Mesajları temizler.")
    .addIntegerOption(o => o.setName("adet").setDescription("1-100").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  async execute(interaction) {
    const amount = Math.min(interaction.options.getInteger("adet"), 100);
    await interaction.channel.bulkDelete(amount, true);
    interaction.reply({ content: `🗑️ ${amount} mesaj silindi.`, ephemeral: true });
  },
};
