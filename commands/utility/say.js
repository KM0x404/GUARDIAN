const { SlashCommandBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("say").setDescription("Üye sayısını gösterir."),
  async execute(interaction) {
    interaction.reply(`👥 **${interaction.guild.name}** — **${interaction.guild.memberCount}** üye`);
  },
};
