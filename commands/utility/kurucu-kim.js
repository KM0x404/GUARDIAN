const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("kurucu-kim").setDescription("Sunucu kurucusunu gösterir."),
  async execute(interaction) {
    const owner = await interaction.guild.fetchOwner();
    interaction.reply({ embeds: [new EmbedBuilder()
      .setTitle("👑 Kurucu")
      .setThumbnail(owner.user.displayAvatarURL({ size: 256 }))
      .addFields(
        { name: "Kullanıcı", value: owner.user.tag, inline: true },
        { name: "ID", value: owner.user.id, inline: true }
      ).setColor(0xfee75c)] });
  },
};
