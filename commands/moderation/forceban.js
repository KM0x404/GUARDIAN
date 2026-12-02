const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("forceban")
    .setDescription("ID ile kullanıcı banlar (sunucuda olmasa da).")
    .addStringOption(o => o.setName("userid").setDescription("Kullanıcı ID").setRequired(true))
    .addStringOption(o => o.setName("sebep").setDescription("Sebep"))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const userId = interaction.options.getString("userid");
    const reason = interaction.options.getString("sebep") ?? "Belirtilmedi";
    await interaction.guild.bans.create(userId, { reason }).catch(() => {});
    const embed = new EmbedBuilder().setTitle("🔨 Force Ban").addFields(
      { name: "ID", value: userId, inline: true },
      { name: "Yetkili", value: interaction.user.tag, inline: true },
      { name: "Sebep", value: reason }
    ).setColor(0xff0000).setTimestamp();
    const log = interaction.guild.channels.cache.get(config.logChannelId);
    if (log) log.send({ embeds: [embed] });
    interaction.reply({ embeds: [embed] });
  },
};
