const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("giris-cikis")
    .setDescription("Giriş çıkış kanalını ayarlar.")
    .addChannelOption(o => o.setName("kanal").setDescription("Kanal").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const kanal = interaction.options.getChannel("kanal");
    config.girisKanalId = kanal.id;
    config.girisAcik = true;
    interaction.reply({ content: `✅ Giriş/çıkış kanalı <#${kanal.id}> olarak ayarlandı.`, ephemeral: true });
  },
};
