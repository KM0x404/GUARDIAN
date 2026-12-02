// Node.js, discord.js v14 — ticket kurulum
// ya /ticket-kur kanal:#kanal ile ya da config'teki ticketKanalId kullanılır
const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const db = require("../../systems/db");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ticket-kur")
    .setDescription("Ticket sistemini belirtilen kanala kurar.")
    .addChannelOption(o => o.setName("kanal").setDescription("Ticket kanalı (boş = config'teki ID kullanılır)"))
    .addChannelOption(o => o.setName("log").setDescription("Ticket log kanalı"))
    .addStringOption(o => o.setName("baslik").setDescription("Embed başlığı (default: Destek Sistemi)"))
    .addStringOption(o => o.setName("aciklama").setDescription("Embed açıklaması"))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    await interaction.deferReply({ ephemeral: true });

    const kanal = interaction.options.getChannel("kanal")
      ?? interaction.guild.channels.cache.get(db.get("ticketKanalId"));

    if (!kanal) {
      return interaction.editReply("❌ Kanal bulunamadı. `/ticket-kur kanal:#kanal` ile belirt ya da config.js'e ticketKanalId yaz.");
    }

    const log     = interaction.options.getChannel("log");
    const baslik  = interaction.options.getString("baslik")  ?? "🎫 Destek Sistemi";
    const aciklama = interaction.options.getString("aciklama") ?? "Bir sorun veya şikayetin mi var?\nAşağıdaki butona basarak destek talebi oluşturabilirsin.";

    if (log) db.set("ticketLogKanalId", log.id);
    db.set("ticketKanalId", kanal.id);

    // eski bot mesajlarını temizle
    const msgs = await kanal.messages.fetch({ limit: 10 });
    const eskiler = msgs.filter(m => m.author.id === interaction.client.user.id);
    if (eskiler.size) await kanal.bulkDelete(eskiler).catch(() => {});

    const embed = new EmbedBuilder()
      .setTitle(baslik)
      .setDescription(aciklama)
      .setColor(0xeb459e)
      .addFields(
        { name: "📌 Bilgi", value: "Her kullanıcı yalnızca **1** aktif ticket açabilir.", inline: false },
        { name: "⏱️ Yanıt Süresi", value: "Yetkililer en kısa sürede ilgilenecektir.", inline: false },
      )
      .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL() ?? undefined })
      .setTimestamp();

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("ticket_ac")
        .setLabel("Destek Talebi Oluştur")
        .setStyle(ButtonStyle.Primary)
        .setEmoji("🎫")
    );

    await kanal.send({ embeds: [embed], components: [row] });
    interaction.editReply(`✅ Ticket sistemi <#${kanal.id}> kanalına kuruldu.${log ? ` Log: <#${log.id}>` : ""}`);
  },
};
