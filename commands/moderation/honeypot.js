const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("honeypot")
    .setDescription("Honeypot kanalını ayarlar veya kapatır.")
    .addStringOption(o => o.setName("durum").setDescription("aç / kapat").setRequired(true).addChoices(
      { name: "Aç", value: "ac" }, { name: "Kapat", value: "kapat" }
    ))
    .addChannelOption(o => o.setName("kanal").setDescription("Honeypot kanalı (açarken gerekli)"))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const durum = interaction.options.getString("durum");
    if (durum === "ac") {
      const kanal = interaction.options.getChannel("kanal");
      if (!kanal) return interaction.reply({ content: "❌ Kanal belirt.", ephemeral: true });
      config.honeypotKanalId = kanal.id;
      config.honeypotAcik = true;
      interaction.reply({ content: `✅ Honeypot kanalı <#${kanal.id}> olarak ayarlandı. O kanala yazan herkes otomatik banlanır.`, ephemeral: true });
    } else {
      config.honeypotAcik = false;
      config.honeypotKanalId = null;
      interaction.reply({ content: "✅ Honeypot kapatıldı.", ephemeral: true });
    }
  },
};
