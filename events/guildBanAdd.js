const { AuditLogEvent } = require("discord.js");
const { logMod, getAuditYetkili } = require("../systems/logger");

module.exports = {
  name: "guildBanAdd",
  async execute(ban) {
    const yetkili = await getAuditYetkili(ban.guild, AuditLogEvent.MemberBan, ban.user.id);
    await logMod(
      ban.guild,
      "🔨 Kullanıcı Banlandı",
      `> <@${ban.user.id}> sunucudan **kalıcı olarak** uzaklaştırıldı.`,
      0xff0000,
      [
        { name: "👤 Kullanıcı",    value: `${ban.user.tag}\n\`${ban.user.id}\``,                      inline: true  },
        { name: "🛡️ Yetkili",     value: yetkili ? `${yetkili.tag}\n<@${yetkili.id}>` : "Bilinmiyor", inline: true  },
        { name: "📝 Sebep",        value: ban.reason ?? "Belirtilmedi",                                inline: false },
        { name: "📅 Tarih",        value: `<t:${Math.floor(Date.now()/1000)}:F>`,                     inline: true  },
      ],
      ban.user.displayAvatarURL()
    );
  },
};
