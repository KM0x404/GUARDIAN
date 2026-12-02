const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("log-ayar")
    .setDescription("Log kanallarını ayarlar.")
    .addStringOption(o => o.setName("tur").setDescription("Hangi log?").setRequired(true).addChoices(
      { name: "Mod Log (ban/kick/warn/rol)", value: "modLogKanalId" },
      { name: "Tüm Loglar (mesaj/ses/invite/nick)", value: "tumLogKanalId" },
      { name: "Invite Log", value: "inviteLogKanalId" },
      { name: "Ses (Klup) Log", value: "klupLogKanalId" },
    ))
    .addChannelOption(o => o.setName("kanal").setDescription("Kanal").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const tur = interaction.options.getString("tur");
    const kanal = interaction.options.getChannel("kanal");
    config[tur] = kanal.id;
    const isimler = {
      modLogKanalId: "Mod Log",
      tumLogKanalId: "Tüm Loglar",
      inviteLogKanalId: "Invite Log",
      klupLogKanalId: "Ses (Klup) Log",
    };
    interaction.reply({ content: `✅ **${isimler[tur]}** → <#${kanal.id}>`, ephemeral: true });
  },
};
