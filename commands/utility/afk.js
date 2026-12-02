const { SlashCommandBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder()
    .setName("afk").setDescription("AFK moduna girer.")
    .addStringOption(o => o.setName("sebep").setDescription("AFK sebebi")),
  async execute(interaction, client) {
    const reason = interaction.options.getString("sebep") ?? "Sebep belirtilmedi";
    if (!client.afkUsers) client.afkUsers = new Map();
    client.afkUsers.set(interaction.user.id, { reason, time: new Date().toLocaleTimeString("tr-TR") });
    interaction.reply(`💤 **${interaction.user.username}** AFK moduna girdi: ${reason}`);
  },
};
