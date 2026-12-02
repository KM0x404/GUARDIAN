const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kayit")
    .setDescription("Kullanıcıyı kaydeder.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef").setRequired(true))
    .addStringOption(o => o.setName("isim").setDescription("Kayıt ismi").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),
  async execute(interaction) {
    if (!config.kayitSistemiAcik) return interaction.reply({ content: "❌ Kayıt sistemi kapalı.", ephemeral: true });

    const member = interaction.options.getMember("kullanici");
    const isim = interaction.options.getString("isim");
    const role = interaction.guild.roles.cache.get(config.kayitRolId);

    if (!role) return interaction.reply({ content: "❌ Kayıt rolü bulunamadı.", ephemeral: true });

    await member.roles.add(role).catch(() => {});
    await member.setNickname(isim).catch(() => {});

    const embed = new EmbedBuilder()
      .setTitle("✅ Kayıt")
      .addFields(
        { name: "Kullanıcı", value: `<@${member.id}>`, inline: true },
        { name: "İsim", value: isim, inline: true },
        { name: "Yetkili", value: `<@${interaction.user.id}>`, inline: true }
      )
      .setColor(0x57f287)
      .setTimestamp();

    const logCh = interaction.guild.channels.cache.get(config.kayitKanalId);
    if (logCh) logCh.send({ embeds: [embed] });

    interaction.reply({ embeds: [embed] });
  },
};
