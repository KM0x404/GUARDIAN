const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("giris-cikis-kapat")
    .setDescription("Giriş çıkış sistemini kapatır.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    config.girisAcik = false;
    interaction.reply({ content: "✅ Giriş/çıkış sistemi kapatıldı.", ephemeral: true });
  },
};
