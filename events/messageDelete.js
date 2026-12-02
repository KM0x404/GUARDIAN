const { logDetayli } = require("../systems/logger");

module.exports = {
  name: "messageDelete",
  async execute(message) {
    if (!message.guild || message.author?.bot) return;
    await logDetayli(
      message.guild,
      "🗑️ Mesaj Silindi",
      `**Kanal:** <#${message.channel.id}>\n**Kullanıcı:** ${message.author?.tag ?? "Bilinmiyor"}\n**İçerik:** ${message.content || "*[dosya/embed]*"}`,
      0xff6b6b,
      [{ name: "Kullanıcı ID", value: message.author?.id ?? "?", inline: true }]
    );
  },
};
