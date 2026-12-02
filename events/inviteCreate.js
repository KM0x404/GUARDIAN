const { logInvite } = require("../systems/logger");

module.exports = {
  name: "inviteCreate",
  async execute(invite) {
    await logInvite(
      invite.guild,
      "🔗 Invite Oluşturuldu",
      `**Kod:** discord.gg/${invite.code}\n**Oluşturan:** ${invite.inviter?.tag ?? "Bilinmiyor"}`,
      0x57f287,
      [
        { name: "Kanal", value: invite.channel?.toString() ?? "?", inline: true },
        { name: "Maks Kullanım", value: invite.maxUses ? `${invite.maxUses}` : "Sınırsız", inline: true },
        { name: "Süre", value: invite.maxAge ? `${invite.maxAge / 3600}s` : "Kalıcı", inline: true },
      ]
    );
  },
};
