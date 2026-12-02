const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("giris-cikis-mesaj")
    .setDescription("Giriş/çıkış mesajını ayarlar. Kullan: {user}, {server}, {count}")
    .addStringOption(o => o.setName("tur").setDescription("Giriş mi çıkış mı?").setRequired(true).addChoices(
      { name: "Giriş", value: "giris" }, { name: "Çıkış", value: "cikis" }
    ))
    .addStringOption(o => o.setName("mesaj").setDescription("Mesaj").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction) {
    const tur = interaction.options.getString("tur");
    const mesaj = interaction.options.getString("mesaj");
    if (tur === "giris") config.girisMesaji = mesaj;
    else config.cikisMesaji = mesaj;
    interaction.reply({ content: `✅ ${tur === "giris" ? "Giriş" : "Çıkış"} mesajı ayarlandı.`, ephemeral: true });
  },
};
