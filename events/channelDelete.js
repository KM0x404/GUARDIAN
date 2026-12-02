const { logDetayli } = require("../systems/logger");

module.exports = {
  name: "channelDelete",
  async execute(channel) {
    if (!channel.guild) return;
    await logDetayli(channel.guild, "🗑️ Kanal Silindi", `**İsim:** ${channel.name}\n**Tür:** ${channel.type}`, 0xff6b6b);
  },
};
