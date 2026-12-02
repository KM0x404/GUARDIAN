const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("unban")
    .setDescription("Bir üyenin yasağını kaldırır.")
    .addStringOption(o => o.setName("userid").setDescription("Kullanıcı ID").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const userId = interaction.options.getString("userid");
    await interaction.guild.members.unban(userId).catch(() => {});
    const embed = new EmbedBuilder().setTitle("✅ Unban").addFields(
      { name: "ID", value: userId, inline: true },
      { name: "Yetkili", value: interaction.user.tag, inline: true }
    ).setColor(0x57f287).setTimestamp();
    const log = interaction.guild.channels.cache.get(config.logChannelId);
    if (log) log.send({ embeds: [embed] });
    interaction.reply({ embeds: [embed] });
  },
};
