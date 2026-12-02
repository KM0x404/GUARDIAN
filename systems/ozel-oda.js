const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionFlagsBits } = require("discord.js");
const config = require("../config");

async function handleOzelOdaButton(interaction, client) {
  const oda = client.ozelOdalar.get(interaction.user.id);

  if (interaction.customId === "oda_kilitle") {
    if (!oda) return interaction.reply({ content: "❌ Özel odan yok.", ephemeral: true });
    const ch = interaction.guild.channels.cache.get(oda.channelId);
    if (!ch) return;
    await ch.permissionOverwrites.edit(interaction.guild.id, { Connect: false });
    interaction.reply({ content: "🔒 Oda kilitlendi.", ephemeral: true });
  }

  if (interaction.customId === "oda_ac") {
    if (!oda) return interaction.reply({ content: "❌ Özel odan yok.", ephemeral: true });
    const ch = interaction.guild.channels.cache.get(oda.channelId);
    if (!ch) return;
    await ch.permissionOverwrites.edit(interaction.guild.id, { Connect: true });
    interaction.reply({ content: "🔓 Oda açıldı.", ephemeral: true });
  }

  if (interaction.customId === "oda_limit") {
    if (!oda) return interaction.reply({ content: "❌ Özel odan yok.", ephemeral: true });
    const { ModalBuilder, TextInputBuilder, TextInputStyle } = require("discord.js");
    const modal = new ModalBuilder().setCustomId("oda_limit_modal").setTitle("Kullanıcı Limiti");
    const input = new TextInputBuilder().setCustomId("limit_input").setLabel("Limit (0 = sınırsız)").setStyle(TextInputStyle.Short);
    modal.addComponents(new ActionRowBuilder().addComponents(input));
    await interaction.showModal(modal);
  }
}

async function sendOzelOdaMenu(channel, userId) {
  const embed = new EmbedBuilder()
    .setTitle("🎙️ Özel Oda Menüsü")
    .setDescription("Odanı aşağıdaki butonlarla yönet.")
    .setColor(0x5865f2);

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId("oda_kilitle").setLabel("Kilitle 🔒").setStyle(ButtonStyle.Danger),
    new ButtonBuilder().setCustomId("oda_ac").setLabel("Aç 🔓").setStyle(ButtonStyle.Success),
    new ButtonBuilder().setCustomId("oda_limit").setLabel("Limit ✏️").setStyle(ButtonStyle.Secondary)
  );

  await channel.send({ embeds: [embed], components: [row] });
}

module.exports = { handleOzelOdaButton, sendOzelOdaMenu };
