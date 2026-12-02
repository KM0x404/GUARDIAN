const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("sunucupp").setDescription("Sunucu avatarını gösterir."),
  async execute(interaction) {
    const icon = interaction.guild.iconURL({ size: 1024 });
    if (!icon) return interaction.reply({ content: "❌ Sunucunun avatarı yok.", ephemeral: true });
    interaction.reply({ embeds: [new EmbedBuilder().setTitle(`🖼️ ${interaction.guild.name}`).setImage(icon).setColor(0x5865f2)] });
  },
};
