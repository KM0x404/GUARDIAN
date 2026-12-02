const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder().setName("sunucu-bilgi").setDescription("Sunucu bilgilerini gösterir."),
  async execute(interaction) {
    const g = interaction.guild;
    const embed = new EmbedBuilder()
      .setTitle(`🏠 ${g.name}`)
      .setThumbnail(g.iconURL({ size: 256 }))
      .addFields(
        { name: "Sahip", value: `<@${g.ownerId}>`, inline: true },
        { name: "Üye", value: `${g.memberCount}`, inline: true },
        { name: "Kanal", value: `${g.channels.cache.size}`, inline: true },
        { name: "Rol", value: `${g.roles.cache.size}`, inline: true },
        { name: "Boost", value: `${g.premiumSubscriptionCount}`, inline: true },
        { name: "Kuruluş", value: `<t:${Math.floor(g.createdTimestamp / 1000)}:R>`, inline: true }
      )
      .setColor(0x5865f2);
    interaction.reply({ embeds: [embed] });
  },
};
