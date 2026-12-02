// Node.js, discord.js v14 — tek komutla tüm koruma ayarları
const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const db = require("../../systems/db");

const AYARLAR = {
  link:    { key: "koruma_link",    isim: "🔗 Link Koruma",           aciklama: "HTTP/HTTPS link paylaşımını engeller"       },
  invite:  { key: "koruma_invite",  isim: "📨 Harici Davet Koruma",   aciklama: "discord.gg davetlerini engeller"            },
  caps:    { key: "koruma_caps",    isim: "🔤 Caps Koruma",           aciklama: "%70+ büyük harf mesajları engeller"         },
  mention: { key: "koruma_mention", isim: "📢 Mention Spam Koruma",   aciklama: "5+ mention içeren mesajları engeller"       },
  flood:   { key: "koruma_flood",   isim: "💬 Flood Koruma",          aciklama: "5 saniyede 5+ mesajı engeller"              },
  bot:     { key: "koruma_bot",     isim: "🤖 Harici Bot Koruma",     aciklama: "İzinsiz bot mesajlarını siler"              },
  ip:      { key: "koruma_ip",      isim: "🌐 IP Koruma",             aciklama: "IP adresi paylaşımını engeller"             },
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName("koruma")
    .setDescription("Koruma sistemini yönetir.")
    .addStringOption(o => o.setName("tur").setDescription("Koruma türü").setRequired(true).addChoices(
      { name: "🔗 Link Koruma",          value: "link"    },
      { name: "📨 Harici Davet Koruma",  value: "invite"  },
      { name: "🔤 Caps Koruma",          value: "caps"    },
      { name: "📢 Mention Spam Koruma",  value: "mention" },
      { name: "💬 Flood Koruma",         value: "flood"   },
      { name: "🤖 Harici Bot Koruma",    value: "bot"     },
      { name: "🌐 IP Koruma",            value: "ip"      },
      { name: "📊 Durum",                value: "durum"   },
    ))
    .addStringOption(o => o.setName("durum").setDescription("Aç veya kapat").addChoices(
      { name: "✅ Aç",   value: "ac"    },
      { name: "❌ Kapat", value: "kapat" },
    ))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    const tur   = interaction.options.getString("tur");
    const durum = interaction.options.getString("durum");

    // durum göster
    if (tur === "durum" || !durum) {
      const satirlar = Object.entries(AYARLAR).map(([k, v]) => {
        const aktif = db.get(v.key) ?? (k === "invite" || k === "caps" || k === "mention" || k === "flood" || k === "bot" || k === "ip");
        return `${aktif ? "✅" : "❌"} **${v.isim}** — ${v.aciklama}`;
      });
      const embed = new EmbedBuilder()
        .setTitle("🛡️ Koruma Sistemi Durumu")
        .setDescription(satirlar.join("\n"))
        .setColor(0x5865f2)
        .setTimestamp()
        .setFooter({ text: interaction.guild.name });
      return interaction.reply({ embeds: [embed], ephemeral: true });
    }

    const ayar = AYARLAR[tur];
    if (!ayar) return interaction.reply({ content: "❌ Geçersiz tür.", ephemeral: true });

    const yeniDurum = durum === "ac";
    db.set(ayar.key, yeniDurum);

    const embed = new EmbedBuilder()
      .setTitle(`${yeniDurum ? "✅" : "❌"} ${ayar.isim}`)
      .setDescription(`**${ayar.isim}** ${yeniDurum ? "**açıldı**" : "**kapatıldı**"}.\n${ayar.aciklama}`)
      .setColor(yeniDurum ? 0x57f287 : 0xff6b6b)
      .setTimestamp();

    interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
