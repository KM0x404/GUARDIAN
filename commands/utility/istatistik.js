const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const os = require("os");

module.exports = {
  data: new SlashCommandBuilder().setName("istatistik").setDescription("Bot istatistiklerini gösterir."),
  async execute(interaction) {
    const uptime = process.uptime();
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);
    const mem = process.memoryUsage();
    const embed = new EmbedBuilder()
      .setTitle("📊 Bot İstatistikleri")
      .addFields(
        { name: "Sunucu", value: `${interaction.client.guilds.cache.size}`, inline: true },
        { name: "Kullanıcı", value: `${interaction.client.users.cache.size}`, inline: true },
        { name: "Komut", value: `${interaction.client.commands.size}`, inline: true },
        { name: "Uptime", value: `${hours}s ${minutes}dk ${seconds}sn`, inline: true },
        { name: "RAM", value: `${(mem.heapUsed / 1024 / 1024).toFixed(1)} MB`, inline: true },
        { name: "Ping", value: `${interaction.client.ws.ping}ms`, inline: true },
        { name: "Node.js", value: process.version, inline: true },
        { name: "discord.js", value: require("discord.js").version, inline: true }
      )
      .setColor(0x5865f2)
      .setTimestamp();
    interaction.reply({ embeds: [embed] });
  },
};
