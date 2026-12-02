const { logGenel } = require("../systems/logger");

module.exports = {
  name: "guildBanRemove",
  async execute(ban) {
    await logGenel(
      ban.guild,
      "✅ Ban Kaldırıldı",
      `**Kullanıcı:** ${ban.user.tag} (${ban.user.id})`,
      0x57f287
    );
  },
};
