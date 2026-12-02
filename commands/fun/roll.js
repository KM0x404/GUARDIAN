const { SlashCommandBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder()
    .setName("roll").setDescription("Zar atar.")
    .addIntegerOption(o => o.setName("max").setDescription("Maksimum (default 100)")),
  async execute(interaction) {
    const max = interaction.options.getInteger("max") ?? 100;
    interaction.reply({ content: `🎲 **${Math.floor(Math.random() * max) + 1}** / ${max}` });
  },
};
