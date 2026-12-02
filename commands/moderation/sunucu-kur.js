// Node.js, discord.js v14 — otomatik sunucu kurulum v3
const {
  SlashCommandBuilder, PermissionFlagsBits, ChannelType,
  EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle
} = require("discord.js");
const config = require("../../config");
const db = require("../../systems/db");

const ROLLER = [
  { isim: "👑 Owner",            renk: 0xf1c40f, hoist: true,  izin: PermissionFlagsBits.Administrator },
  { isim: "⚙️ Kurucu",          renk: 0xe74c3c, hoist: true,  izin: PermissionFlagsBits.Administrator },
  { isim: "🛡️ Co-Owner",        renk: 0xe67e22, hoist: true,  izin: PermissionFlagsBits.Administrator },
  { isim: "🔱 Admin",            renk: 0x9b59b6, hoist: true,  izin: PermissionFlagsBits.ManageGuild | PermissionFlagsBits.BanMembers | PermissionFlagsBits.KickMembers | PermissionFlagsBits.ManageChannels | PermissionFlagsBits.ManageRoles | PermissionFlagsBits.ModerateMembers },
  { isim: "🔰 Moderatör",       renk: 0x3498db, hoist: true,  izin: PermissionFlagsBits.BanMembers | PermissionFlagsBits.KickMembers | PermissionFlagsBits.ModerateMembers | PermissionFlagsBits.ManageMessages },
  { isim: "🎯 Yetkili",         renk: 0x1abc9c, hoist: true,  izin: PermissionFlagsBits.KickMembers | PermissionFlagsBits.ModerateMembers | PermissionFlagsBits.ManageMessages },
  { isim: "🎖️ Sr. Moderatör",  renk: 0x2ecc71, hoist: true,  izin: PermissionFlagsBits.ModerateMembers | PermissionFlagsBits.ManageMessages },
  { isim: "🤝 Support",         renk: 0x17a589, hoist: true,  izin: PermissionFlagsBits.ManageMessages },
  { isim: "🎨 Tasarımcı",       renk: 0xf39c12, hoist: false, izin: 0n },
  { isim: "📢 Duyuru",          renk: 0xd35400, hoist: false, izin: 0n },
  { isim: "💎 VIP",             renk: 0x9b59b6, hoist: true,  izin: 0n },
  { isim: "🌟 Premium",         renk: 0xf1c40f, hoist: true,  izin: 0n },
  { isim: "🎁 Çekiliş",         renk: 0xe91e63, hoist: false, izin: 0n },
  { isim: "🤖 Bot",             renk: 0x607d8b, hoist: true,  izin: 0n },
  { isim: "🏆 Efsane",          renk: 0xff6b35, hoist: true,  izin: 0n },
  { isim: "💫 Aktif",           renk: 0x00bcd4, hoist: true,  izin: 0n },
  { isim: "✨ Üye",             renk: 0x607d8b, hoist: false, izin: 0n },
  { isim: "🎮 Oyuncu",         renk: 0x4caf50, hoist: false, izin: 0n },
  { isim: "🎵 Müzisyen",       renk: 0xe91e63, hoist: false, izin: 0n },
  { isim: "📸 İçerik Üretici", renk: 0xff5722, hoist: false, izin: 0n },
  { isim: "🔓 Bypass",         renk: 0x795548, hoist: false, izin: 0n },
  { isim: "✅ Verified",        renk: 0x4caf50, hoist: false, izin: 0n },
  { isim: "👁️ Görüntüleyici", renk: 0x9e9e9e, hoist: false, izin: 0n },
];

const YAPI = [
  {
    isim: "📢 Bilgilendirme Kanalları", verify: false,
    kanallar: [
      { isim: "📣・duyuru",           ses: false, sadece_oku: true,  key: "duyuruKanalId"   },
      { isim: "🔄・guncellemeler",    ses: false, sadece_oku: true,  key: null              },
      { isim: "⬇️・uygulama",        ses: false, sadece_oku: true,  key: null              },
      { isim: "❗・erisim-alma",      ses: false, sadece_oku: false, key: "verifyChannelId" },
      { isim: "📋・kurallar",         ses: false, sadece_oku: true,  key: null              },
      { isim: "🎮・eklenen-oyunlar",  ses: false, sadece_oku: true,  key: null              },
      { isim: "🎁・cekilis",          ses: false, sadece_oku: true,  key: null              },
      { isim: "🏷️・tag",             ses: false, sadece_oku: true,  key: null              },
      { isim: "🛡️・denuvo-list",     ses: false, sadece_oku: true,  key: null              },
      { isim: "❓・oneriler",         ses: false, sadece_oku: false, key: null              },
      { isim: "📱・app-reviews",      ses: false, sadece_oku: true,  key: null              },
      { isim: "📸・oyun-ici-gorsel",  ses: false, sadece_oku: true,  key: null              },
      { isim: "✅・dogrulama-ss",     ses: false, sadece_oku: true,  key: null              },
      { isim: "🚨・danger-zone",      ses: false, sadece_oku: false, key: "honeypotKanalId" },
    ],
  },
  {
    isim: "💬 Metin Kanalları", verify: true,
    kanallar: [
      { isim: "💬・sohbet-kanali",  ses: false, sadece_oku: false, key: "girisKanalId" },
      { isim: "📷・foto-chat",      ses: false, sadece_oku: false, key: null           },
      { isim: "🔧・error-yardim",   ses: false, sadece_oku: false, key: null           },
      { isim: "🎮・play-together",  ses: false, sadece_oku: false, key: null           },
    ],
  },
  {
    isim: "🎮 Oyun Bilgilendirmeleri", verify: true,
    kanallar: [
      { isim: "🛡️・bypass-genel-bilgilendirme", ses: false, sadece_oku: true, key: null },
      { isim: "⚠️・oyun-hatalari-cozum",        ses: false, sadece_oku: true, key: null },
    ],
  },
  {
    isim: "🔊 Sesli Sohbet Odaları", verify: true,
    kanallar: [
      { isim: "🔧 Destek",         ses: true, key: null },
      { isim: "🔊 Sohbet Odasi 1", ses: true, key: null },
      { isim: "🔊 Sohbet Odasi 2", ses: true, key: null },
      { isim: "🔊 Sohbet Odasi 3", ses: true, key: null },
    ],
  },
  {
    isim: "🎵 Müzik Kanalları", verify: true,
    kanallar: [
      { isim: "🎵 muzik", ses: true, key: null },
    ],
  },
  {
    isim: "🔒 Özel Odalar", verify: false, sadece_yetkili: true,
    kanallar: [
      { isim: "👑 OWNER",              ses: true, key: null },
      { isim: "🛡️ Ekip",              ses: true, key: null },
      { isim: "⚙️ Admin Sesli Sohbet", ses: true, key: null },
    ],
  },
  {
    isim: "🎫 TICKET", verify: false,
    kanallar: [
      { isim: "🎫・ticket", ses: false, sadece_oku: false, key: "ticketKanalId" },
    ],
  },
  {
    isim: "🛡️ Güvenlik", verify: false, sadece_yetkili: true,
    kanallar: [
      { isim: "📝・kayit",               ses: false, key: "kayitKanalId"     },
      { isim: "🔗・invite-log-kanali",   ses: false, key: "inviteLogKanalId" },
      { isim: "🎙️・klup-log",           ses: false, key: "klupLogKanalId"   },
      { isim: "🤖・bot-kontrol",         ses: false, key: "botKontrolId"     },
      { isim: "⚠️・log-kanali",          ses: false, key: "modLogKanalId"    },
      { isim: "📋・detayli-log-kanali",  ses: false, key: "tumLogKanalId"    },
    ],
  },
  {
    isim: "👥 Yönetim", verify: false, sadece_yetkili: true,
    kanallar: [
      { isim: "📣・ekip-duyuru",          ses: false, key: null },
      { isim: "💬・ekip",                 ses: false, key: null },
      { isim: "📢・support-team-duyuru",  ses: false, key: null },
      { isim: "💬・support-team-chat",    ses: false, key: null },
      { isim: "👮・staff",                ses: false, key: null },
      { isim: "⚙️・admin-sorun-cozum",   ses: false, key: null },
    ],
  },
];

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

module.exports = {
  data: new SlashCommandBuilder()
    .setName("sunucu-kur")
    .setDescription("Sunucuyu sıfırdan kurar.")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction, client) {
    const guild = interaction.guild;
    const interactionKanalId = interaction.channelId;
    const dm = await interaction.user.createDM().catch(() => null);

    const bildir = async (msg) => {
      if (dm) await dm.send(msg).catch(() => {});
      console.log("[Sunucu Kur]", msg);
    };

    await interaction.reply({ content: "✅ Kurulum başlatıldı! Adımları DM'den takip et.", ephemeral: true }).catch(() => {});

    try {
      // 1. KANALLARI SİL
      await bildir("🗑️ Kanallar siliniyor...");
      for (const [, ch] of guild.channels.cache) {
        if (ch.id === interactionKanalId) continue;
        await ch.delete().catch(() => {});
        await sleep(300);
      }
      await guild.channels.cache.get(interactionKanalId)?.delete().catch(() => {});

      // 2. ROLLERİ SİL
      await bildir("🗑️ Roller siliniyor...");
      const botRolIdleri = guild.members.me?.roles.cache.map(r => r.id) ?? [];
      for (const [, r] of guild.roles.cache) {
        if (r.managed || r.id === guild.id || botRolIdleri.includes(r.id)) continue;
        await r.delete().catch(() => {});
        await sleep(300);
      }

      // 3. ROL OLUŞTUR
      await bildir("🎨 Roller oluşturuluyor...");
      const rolMap = {};
      for (const rolDef of ROLLER) {
        const r = await guild.roles.create({
          name: rolDef.isim,
          color: rolDef.renk,
          hoist: rolDef.hoist ?? false,
          mentionable: false,
          permissions: rolDef.izin ?? 0n,
        }).catch(e => { console.error("Rol hata:", rolDef.isim, e.message); return null; });
        if (r) rolMap[rolDef.isim] = r;
        await sleep(300);
      }

      const verifiedRol = rolMap["✅ Verified"];
      const ownerRol    = rolMap["👑 Owner"];
      const adminRol    = rolMap["🔱 Admin"];
      const modRol      = rolMap["🔰 Moderatör"];
      const yetkiliRol  = rolMap["🎯 Yetkili"];
      const supportRol  = rolMap["🤝 Support"];
      const botRol      = rolMap["🤖 Bot"];
      const everyone    = guild.roles.everyone;

      // 4. KATEGORİ + KANAL OLUŞTUR
      await bildir("📁 Kategoriler ve kanallar oluşturuluyor...");
      const kanalMap = {};
      const yazilacak = {};

      for (const kat of YAPI) {
        const katIzin = [];

        if (kat.sadece_yetkili) {
          katIzin.push({ id: everyone.id, deny: [PermissionFlagsBits.ViewChannel] });
          for (const r of [ownerRol, adminRol, modRol, yetkiliRol, supportRol].filter(Boolean)) {
            katIzin.push({ id: r.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] });
          }
        } else if (kat.verify) {
          katIzin.push({ id: everyone.id, deny: [PermissionFlagsBits.ViewChannel] });
          if (verifiedRol) {
            katIzin.push({ id: verifiedRol.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] });
          }
        } else {
          katIzin.push({ id: everyone.id, allow: [PermissionFlagsBits.ViewChannel] });
        }

        const kategori = await guild.channels.create({
          name: kat.isim,
          type: ChannelType.GuildCategory,
          permissionOverwrites: katIzin,
        }).catch(e => { console.error("Kategori hata:", kat.isim, e.message); return null; });
        if (!kategori) continue;
        await sleep(300);

        for (const kanal of kat.kanallar) {
          const kanalIzin = [...katIzin];

          if (!kanal.ses && kanal.sadece_oku) {
            kanalIzin.push({ id: everyone.id, deny: [PermissionFlagsBits.SendMessages] });
            if (verifiedRol) kanalIzin.push({ id: verifiedRol.id, deny: [PermissionFlagsBits.SendMessages] });
            for (const r of [ownerRol, adminRol, modRol].filter(Boolean)) {
              kanalIzin.push({ id: r.id, allow: [PermissionFlagsBits.SendMessages] });
            }
          }

          // danger-zone — kimse yazamaz (honeypot bot yakalar)
          if (kanal.key === "honeypotKanalId") {
            kanalIzin.push({ id: everyone.id, allow: [PermissionFlagsBits.ViewChannel], deny: [PermissionFlagsBits.SendMessages] });
            if (verifiedRol) kanalIzin.push({ id: verifiedRol.id, allow: [PermissionFlagsBits.ViewChannel], deny: [PermissionFlagsBits.SendMessages] });
          }

          const ch = await guild.channels.create({
            name: kanal.isim,
            type: kanal.ses ? ChannelType.GuildVoice : ChannelType.GuildText,
            parent: kategori.id,
            permissionOverwrites: kanalIzin,
          }).catch(e => { console.error("Kanal hata:", kanal.isim, e.message); return null; });

          if (ch) {
            kanalMap[kanal.isim] = ch;
            if (kanal.key) yazilacak[kanal.key] = ch.id;
          }
          await sleep(400);
        }
      }

      // 5. ROLLER DB'YE YAZ
      if (verifiedRol) { yazilacak.verifyRoleId = verifiedRol.id; yazilacak.kayitRolId = verifiedRol.id; }
      if (ownerRol)    yazilacak.ownerRolId    = ownerRol.id;
      if (adminRol)    yazilacak.adminRolId    = adminRol.id;
      if (modRol)      yazilacak.modRolId      = modRol.id;
      if (yetkiliRol)  yazilacak.yetkiliRolId  = yetkiliRol.id;
      if (supportRol)  yazilacak.supportRolId  = supportRol.id;
      if (botRol)      yazilacak.botRolId      = botRol.id;
      if (rolMap["🔓 Bypass"]) yazilacak.bypassRolId = rolMap["🔓 Bypass"].id;
      if (rolMap["💎 VIP"])    yazilacak.vipRolId     = rolMap["💎 VIP"].id;

      // honeypot otomatik aç
      yazilacak.honeypotAcik = true;

      db.setMany(yazilacak);
      await bildir(`💾 ${Object.keys(yazilacak).length} ID kalıcı olarak kaydedildi.`);

      // 6. VERİFY MESAJI
      const erisimKey = Object.keys(kanalMap).find(k => k.includes("erisim-alma"));
      const erisimKanali = erisimKey ? kanalMap[erisimKey] : null;
      if (erisimKanali) {
        const embed = new EmbedBuilder()
          .setTitle("✅ Sunucu Doğrulama")
          .setDescription("Sunucuya erişmek için aşağıdaki butona tıkla.\nButona basarak kuralları okuduğunu kabul ediyorsun.")
          .setColor(0x5865f2)
          .setFooter({ text: guild.name });
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId("verify_button").setLabel("Doğrula ✅").setStyle(ButtonStyle.Success)
        );
        await erisimKanali.send({ embeds: [embed], components: [row] }).catch(() => {});
      }

      // 7. TİCKET MESAJI
      const ticketKey = Object.keys(kanalMap).find(k => k.includes("ticket"));
      const ticketKanali = ticketKey ? kanalMap[ticketKey] : null;
      if (ticketKanali) {
        const embed = new EmbedBuilder()
          .setTitle("🎫 Destek Sistemi")
          .setDescription("Bir sorun veya şikayetin mi var? Destek talebi oluştur.")
          .setColor(0xeb459e)
          .setFooter({ text: "Her kullanıcı yalnızca 1 ticket açabilir." });
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId("ticket_ac").setLabel("Destek Talebi Oluştur 🎫").setStyle(ButtonStyle.Primary)
        );
        await ticketKanali.send({ embeds: [embed], components: [row] }).catch(() => {});
      }

      // 8. DANGER-ZONE — honeypot uyarı mesajı
      const dangerKey = Object.keys(kanalMap).find(k => k.includes("danger-zone"));
      const dangerKanali = dangerKey ? kanalMap[dangerKey] : null;
      if (dangerKanali) {
        await dangerKanali.send({
          embeds: [new EmbedBuilder()
            .setTitle("⚠️ DANGER ZONE")
            .setDescription("Bu kanala mesaj atan kullanıcılar **otomatik olarak banlanır**.\n\nBuraya yazmayın.")
            .setColor(0xff0000)]
        }).catch(() => {});
      }

      // 9. ROL ATAMALARI
      if (botRol) await guild.members.me?.roles.add(botRol).catch(() => {});
      const owner = await guild.fetchOwner().catch(() => null);
      if (owner && ownerRol) await owner.roles.add(ownerRol).catch(() => {});

      // 10. BOT AÇIKLAMASI
      try { client.user.setActivity("🏆 The Best JB Server | .yardım", { type: 3 }); } catch {}
      try { await guild.client.application?.edit({ description: "🏆 The Best JB Server Bot | Güvenlik, Moderasyon, Kayıt, Ticket ve daha fazlası." }); } catch {}

      await bildir([
        "✅ **Sunucu kurulumu tamamlandı!**",
        `• ${Object.keys(rolMap).length} rol oluşturuldu`,
        `• ${Object.keys(kanalMap).length} kanal oluşturuldu`,
        `• Honeypot: danger-zone kanalı otomatik aktif`,
        `• Log: log-kanali (mod) + detayli-log-kanali (her şey)`,
        `• Giriş/çıkış: sohbet-kanali (kart + anime gif)`,
        `• ${Object.keys(yazilacak).length} ID kalıcı kaydedildi`,
      ].join("\n"));

    } catch (err) {
      console.error("[Sunucu Kur] HATA:", err);
      await bildir(`❌ Hata: \`${err.message}\``);
    }
  },
};
