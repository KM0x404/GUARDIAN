const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ban-list")
    .setDescription("Banlı kullanıcıları gösterir.")
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    await interaction.deferReply();
    const bans = await interaction.guild.bans.fetch();
    if (bans.size === 0) return interaction.editReply("✅ Banlı kullanıcı yok.");
    const list = bans.map(b => `• **${b.user.tag}** (${b.user.id}) — ${b.reason ?? "Sebep yok"}`).slice(0, 20).join("\n");
    const embed = new EmbedBuilder().setTitle(`🔨 Banlı Kullanıcılar (${bans.size})`).setDescription(list).setColor(0xff0000);
    interaction.editReply({ embeds: [embed] });
  },
};
