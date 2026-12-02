const { SlashCommandBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("coinflip").setDescription("Yazı mı tura mı?"),
  async execute(interaction) {
    interaction.reply({ content: Math.random() < 0.5 ? "🪙 **Yazı!**" : "🪙 **Tura!**" });
  },
};
