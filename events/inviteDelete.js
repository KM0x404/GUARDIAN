const { logInvite } = require("../systems/logger");

module.exports = {
  name: "inviteDelete",
  async execute(invite) {
    await logInvite(
      invite.guild,
      "❌ Invite Silindi",
      `**Kod:** discord.gg/${invite.code}\n**Kanal:** ${invite.channel?.toString() ?? "?"}`,
      0xff6b6b
    );
  },
};
