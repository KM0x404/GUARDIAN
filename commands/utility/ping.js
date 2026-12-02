const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder().setName("ping").setDescription("Botun pingini gösterir."),
  async execute(interaction) {
    const sent = await interaction.reply({ content: "📡 Ölçülüyor...", fetchReply: true });
    interaction.editReply(`🏓 Pong! Gecikme: **${sent.createdTimestamp - interaction.createdTimestamp}ms** | API: **${interaction.client.ws.ping}ms**`);
  },
};
