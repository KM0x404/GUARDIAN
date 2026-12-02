const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("avatar")
    .setDescription("Avatara bakar.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef")),
  async execute(interaction) {
    const user = interaction.options.getUser("kullanici") ?? interaction.user;
    const embed = new EmbedBuilder()
      .setTitle(`🖼️ ${user.tag} — Avatar`)
      .setImage(user.displayAvatarURL({ size: 1024 }))
      .setColor(0x5865f2);
    interaction.reply({ embeds: [embed] });
  },
};
