const { logDetayli } = require("../systems/logger");

module.exports = {
  name: "messageUpdate",
  async execute(oldMsg, newMsg) {
    if (!newMsg.guild || newMsg.author?.bot) return;
    if (oldMsg.content === newMsg.content) return;
    await logDetayli(
      newMsg.guild,
      "✏️ Mesaj Düzenlendi",
      `**Kanal:** <#${newMsg.channel.id}>\n**Kullanıcı:** ${newMsg.author?.tag}\n[Mesaja git](${newMsg.url})`,
      0xffa500,
      [
        { name: "Eski", value: oldMsg.content?.slice(0, 400) || "*boş*" },
        { name: "Yeni", value: newMsg.content?.slice(0, 400) || "*boş*" },
      ]
    );
  },
};
