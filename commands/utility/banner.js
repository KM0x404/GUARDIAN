const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("banner")
    .setDescription("Bannera bakar.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef")),
  async execute(interaction) {
    const user = await (interaction.options.getUser("kullanici") ?? interaction.user).fetch();
    const bannerUrl = user.bannerURL({ size: 1024 });
    if (!bannerUrl) return interaction.reply({ content: "❌ Bu kullanıcının banneri yok.", ephemeral: true });
    const embed = new EmbedBuilder()
      .setTitle(`🖼️ ${user.tag} — Banner`)
      .setImage(bannerUrl)
      .setColor(0x5865f2);
    interaction.reply({ embeds: [embed] });
  },
};
