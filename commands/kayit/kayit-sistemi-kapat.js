const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kayit-sistemi-kapat")
    .setDescription("Kayıt sistemini devre dışı bırakır.")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    config.kayitSistemiAcik = false;
    interaction.reply({ content: "✅ Kayıt sistemi kapatıldı.", ephemeral: true });
  },
};
