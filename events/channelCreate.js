const { logDetayli } = require("../systems/logger");

module.exports = {
  name: "channelCreate",
  async execute(channel) {
    if (!channel.guild) return;
    await logDetayli(channel.guild, "📢 Kanal Oluşturuldu", `**İsim:** ${channel.name}\n**Tür:** ${channel.type}`, 0x57f287);
  },
};
