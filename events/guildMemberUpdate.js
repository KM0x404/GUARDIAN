const { AuditLogEvent } = require("discord.js");
const { logMod, logTum, getAuditYetkili } = require("../systems/logger");

module.exports = {
  name: "guildMemberUpdate",
  async execute(oldMember, newMember) {
    // nick
    if (oldMember.nickname !== newMember.nickname) {
      const yetkili = await getAuditYetkili(newMember.guild, AuditLogEvent.MemberUpdate, newMember.id);
      await logTum(
        newMember.guild, "📝 Nickname Değişti",
        `**Kullanıcı:** ${newMember.user.tag} (<@${newMember.id}>)`,
        0x5865f2,
        [
          { name: "Eski", value: oldMember.nickname || "*yok*", inline: true },
          { name: "Yeni", value: newMember.nickname || "*yok*", inline: true },
          { name: "Yetkili", value: yetkili ? `${yetkili.tag}` : "Bilinmiyor", inline: true },
        ]
      );
    }

    // rol eklendi
    const eklenen = newMember.roles.cache.filter(r => !oldMember.roles.cache.has(r.id));
    const kaldirilan = oldMember.roles.cache.filter(r => !newMember.roles.cache.has(r.id));

    if (eklenen.size > 0) {
      const yetkili = await getAuditYetkili(newMember.guild, AuditLogEvent.MemberRoleUpdate, newMember.id);
      await logMod(
        newMember.guild, "➕ Rol Eklendi",
        `**Kullanıcı:** ${newMember.user.tag} (<@${newMember.id}>)\n**Eklenen:** ${eklenen.map(r => r.toString()).join(", ")}`,
        0x57f287,
        [{ name: "Kim Ekledi", value: yetkili ? `${yetkili.tag} (<@${yetkili.id}>)` : "Bilinmiyor (oto-rol?)" }]
      );
    }
    if (kaldirilan.size > 0) {
      const yetkili = await getAuditYetkili(newMember.guild, AuditLogEvent.MemberRoleUpdate, newMember.id);
      await logMod(
        newMember.guild, "➖ Rol Kaldırıldı",
        `**Kullanıcı:** ${newMember.user.tag} (<@${newMember.id}>)\n**Kaldırılan:** ${kaldirilan.map(r => r.toString()).join(", ")}`,
        0xff6b6b,
        [{ name: "Kim Kaldırdı", value: yetkili ? `${yetkili.tag} (<@${yetkili.id}>)` : "Bilinmiyor" }]
      );
    }
  },
};
