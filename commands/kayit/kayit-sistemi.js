const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kayit-sistemi")
    .setDescription("Kayıt sistemini ayarlar.")
    .addChannelOption(o => o.setName("kanal").setDescription("Kayıt kanalı").setRequired(true))
    .addRoleOption(o => o.setName("rol").setDescription("Kayıt sonrası verilecek rol").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    config.kayitKanalId = interaction.options.getChannel("kanal").id;
    config.kayitRolId = interaction.options.getRole("rol").id;
    config.kayitSistemiAcik = true;
    interaction.reply({ content: `✅ Kayıt sistemi ayarlandı.\nKanal: <#${config.kayitKanalId}>\nRol: <@&${config.kayitRolId}>`, ephemeral: true });
  },
};
