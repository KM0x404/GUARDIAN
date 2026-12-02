const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("davet").setDescription("Botun davet linkini gösterir."),
  async execute(interaction) {
    const link = `https://discord.com/api/oauth2/authorize?client_id=${interaction.client.user.id}&permissions=8&scope=bot%20applications.commands`;
    interaction.reply({ embeds: [new EmbedBuilder().setTitle("🔗 Davet").setDescription(`[Botu ekle](${link})`).setColor(0x5865f2)] });
  },
};
