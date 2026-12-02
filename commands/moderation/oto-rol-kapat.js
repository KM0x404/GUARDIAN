const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("oto-rol-kapat")
    .setDescription("Oto rol sistemini kapatır.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),
  async execute(interaction) {
    config.otoRolId = null;
    interaction.reply({ content: "✅ Oto-rol kapatıldı.", ephemeral: true });
  },
};
