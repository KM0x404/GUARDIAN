const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("unmute")
    .setDescription("Timeout kaldırır.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const target = interaction.options.getMember("kullanici");
    await target.timeout(null);
    const embed = new EmbedBuilder().setTitle("🔊 Unmute").addFields(
      { name: "Kullanıcı", value: target.user.tag, inline: true },
      { name: "Yetkili", value: interaction.user.tag, inline: true }
    ).setColor(0x57f287).setTimestamp();
    const log = interaction.guild.channels.cache.get(config.logChannelId);
    if (log) log.send({ embeds: [embed] });
    interaction.reply({ embeds: [embed] });
  },
};
