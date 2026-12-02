const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder()
    .setName("ask-olcer").setDescription("Aşkınızı ölçer!")
    .addUserOption(o => o.setName("kullanici").setDescription("Sevgili adayı").setRequired(true)),
  async execute(interaction) {
    const user = interaction.options.getUser("kullanici");
    const oran = Math.floor(Math.random() * 101);
    const bar = "❤️".repeat(Math.floor(oran/10)) + "🖤".repeat(10 - Math.floor(oran/10));
    const embed = new EmbedBuilder()
      .setTitle("💘 Aşk Ölçer")
      .setDescription(`**${interaction.user.username}** ❤️ **${user.username}**\n\n${bar}\n\n**%${oran}** uyum!`)
      .setColor(oran >= 50 ? 0xff69b4 : 0x5865f2);
    interaction.reply({ embeds: [embed] });
  },
};
