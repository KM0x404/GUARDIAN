const db = require("../systems/db");
const { logMod } = require("../systems/logger");

module.exports = {
  name: "interactionCreate",
  async execute(interaction, client) {

    // ── slash komutlar ──────────────────────────────────────
    if (interaction.isChatInputCommand()) {
      const cmd = client.commands.get(interaction.commandName);
      if (!cmd) return;
      try {
        await cmd.execute(interaction, client);
      } catch (e) {
        console.error(e);
        const msg = { content: "❌ Bir hata oluştu.", ephemeral: true };
        interaction.replied || interaction.deferred ? interaction.followUp(msg) : interaction.reply(msg);
      }
      return;
    }

    // ── verify butonu ───────────────────────────────────────
    if (interaction.isButton() && interaction.customId === "verify_button") {
      const verifyRolId = db.get("verifyRoleId");
      const role = interaction.guild.roles.cache.get(verifyRolId);
      if (!role) return interaction.reply({ content: "❌ Verified rolü bulunamadı.", ephemeral: true });
      if (interaction.member.roles.cache.has(verifyRolId))
        return interaction.reply({ content: "✅ Zaten doğrulandın.", ephemeral: true });

      await interaction.member.roles.add(role);

      await logMod(
        interaction.guild,
        "✅ Kullanıcı Doğrulandı",
        `> <@${interaction.user.id}> verify butonuna basarak doğrulandı.`,
        0x57f287,
        [
          { name: "👤 Kullanıcı", value: `${interaction.user.tag}\n\`${interaction.user.id}\``, inline: true },
          { name: "📅 Tarih",     value: `<t:${Math.floor(Date.now()/1000)}:F>`,               inline: true },
        ],
      );

      await interaction.reply({ content: "✅ Doğrulandın! Sunucuya hoş geldin.", ephemeral: true });
      return;
    }

    // ── ticket aç ──────────────────────────────────────────
    if (interaction.isButton() && interaction.customId === "ticket_ac") {
      const { ChannelType, PermissionFlagsBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

      const existing = interaction.guild.channels.cache.find(
        c => c.name === `ticket-${interaction.user.username.toLowerCase()}`
      );
      if (existing) return interaction.reply({ content: `❌ Zaten açık bir ticketin var: <#${existing.id}>`, ephemeral: true });

      const ticketKanalId = db.get("ticketKanalId");
      const ticketKanali  = interaction.guild.channels.cache.get(ticketKanalId);
      const kategoriId    = ticketKanali?.parentId ?? null;

      const izinOW = [
        { id: interaction.guild.id, deny: [PermissionFlagsBits.ViewChannel] },
        { id: interaction.user.id,  allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
      ];
      const yetkiliRoller = ["ownerRolId","adminRolId","modRolId","supportRolId"]
        .map(k => db.get(k))
        .filter(id => id && interaction.guild.roles.cache.has(id));
      for (const rId of yetkiliRoller) {
        izinOW.push({ id: rId, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] });
      }

      const ch = await interaction.guild.channels.create({
        name: `🎫・ticket-${interaction.user.username}`,
        type: ChannelType.GuildText,
        parent: kategoriId,
        permissionOverwrites: izinOW,
      });

      const embed = new EmbedBuilder()
        .setTitle("🎫 Destek Talebi")
        .setDescription(`Merhaba <@${interaction.user.id}>!\n\nYetkililerimiz en kısa sürede ilgilenecek.\nTicket'ı kapatmak için 🔒 butonuna bas.`)
        .setColor(0xeb459e)
        .addFields(
          { name: "👤 Talep Eden", value: `${interaction.user.tag}`, inline: true },
          { name: "📅 Tarih",      value: `<t:${Math.floor(Date.now()/1000)}:F>`, inline: true },
        )
        .setFooter({ text: interaction.guild.name })
        .setTimestamp();

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId("ticket_kapat").setLabel("Ticketi Kapat").setStyle(ButtonStyle.Danger).setEmoji("🔒")
      );

      await ch.send({ content: `<@${interaction.user.id}>`, embeds: [embed], components: [row] });

      await logMod(
        interaction.guild,
        "🎫 Ticket Açıldı",
        `> <@${interaction.user.id}> yeni bir destek talebi oluşturdu.`,
        0xeb459e,
        [
          { name: "👤 Kullanıcı", value: `${interaction.user.tag}\n\`${interaction.user.id}\``, inline: true },
          { name: "📍 Kanal",     value: `<#${ch.id}>`,                                         inline: true },
        ],
      );

      await interaction.reply({ content: `✅ Ticketin açıldı: <#${ch.id}>`, ephemeral: true });
      return;
    }

    // ── ticket kapat ────────────────────────────────────────
    if (interaction.isButton() && interaction.customId === "ticket_kapat") {
      const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

      // ticket sahibi veya yetkili roller kapatabilir
      const kapatRoller = db.get("ticketKapatRoller") ?? [];
      const varsayilanRoller = ["ownerRolId","adminRolId","modRolId","supportRolId"]
        .map(k => db.get(k)).filter(Boolean);
      const yetkiliRoller = [...new Set([...kapatRoller, ...varsayilanRoller])];

      // kanal adından ticket sahibini bul
      const kanalAdi = interaction.channel.name; // 🎫・ticket-username
      const sahibiAdi = kanalAdi.replace(/.*ticket-/, "").toLowerCase();
      const sahip = interaction.guild.members.cache.find(
        m => m.user.username.toLowerCase() === sahibiAdi
      );

      const yetkiliMi = yetkiliRoller.some(id => interaction.member.roles.cache.has(id));
      const sahibiMi  = sahip?.id === interaction.user.id;

      if (!yetkiliMi && !sahibiMi) {
        return interaction.reply({
          content: "❌ Bu ticketi kapatma yetkin yok.",
          ephemeral: true
        });
      }

      const embed = new EmbedBuilder()
        .setTitle("🔒 Ticket Kapatılıyor")
        .setDescription("Bu ticket **5 saniye** içinde silinecek.")
        .setColor(0xff6b6b);

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId("ticket_iptal").setLabel("İptal Et").setStyle(ButtonStyle.Secondary).setEmoji("↩️")
      );

      await interaction.reply({ embeds: [embed], components: [row] });

      await logMod(
        interaction.guild,
        "🔒 Ticket Kapatıldı",
        `> <@${interaction.user.id}> ticketi kapattı.`,
        0xff6b6b,
        [
          { name: "👤 Kapatan",  value: `${interaction.user.tag}`,        inline: true },
          { name: "📍 Kanal",    value: interaction.channel.name,          inline: true },
        ],
      );

      setTimeout(() => interaction.channel.delete().catch(() => {}), 5000);
      return;
    }

    // ── ticket iptal ────────────────────────────────────────
    if (interaction.isButton() && interaction.customId === "ticket_iptal") {
      await interaction.update({ content: "↩️ İptal edildi.", embeds: [], components: [] });
      return;
    }

    // ── özel oda butonları ──────────────────────────────────
    if (interaction.isButton() && interaction.customId.startsWith("oda_")) {
      const { handleOzelOdaButton } = require("../systems/ozel-oda");
      await handleOzelOdaButton(interaction, client);
    }
  },
};
