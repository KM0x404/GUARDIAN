const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kullanici-bilgi")
    .setDescription("Kullanıcı bilgilerini gösterir.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef")),
  async execute(interaction) {
    const member = interaction.options.getMember("kullanici") ?? interaction.member;
    const user = member.user;
    const embed = new EmbedBuilder()
      .setTitle(`👤 ${user.tag}`)
      .setThumbnail(user.displayAvatarURL({ size: 256 }))
      .addFields(
        { name: "ID", value: user.id, inline: true },
        { name: "Bot mu?", value: user.bot ? "Evet" : "Hayır", inline: true },
        { name: "Hesap açılış", value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`, inline: true },
        { name: "Sunucuya katılma", value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`, inline: true },
        { name: "Roller", value: member.roles.cache.filter(r => r.id !== interaction.guild.id).map(r => r.toString()).join(", ") || "Yok" }
      )
      .setColor(member.displayHexColor || 0x5865f2);
    interaction.reply({ embeds: [embed] });
  },
};
