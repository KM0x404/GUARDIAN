const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder()
    .setName("level").setDescription("Levelini gösterir.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef")),
  async execute(interaction, client) {
    const user = interaction.options.getUser("kullanici") ?? interaction.user;
    if (!client.levels) client.levels = new Map();
    const data = client.levels.get(user.id) || { xp: 0, level: 0, messages: 0 };
    const nextXp = (data.level + 1) * 100;
    const bar = "█".repeat(Math.floor((data.xp/nextXp)*20)) + "░".repeat(20 - Math.floor((data.xp/nextXp)*20));
    interaction.reply({ embeds: [new EmbedBuilder()
      .setTitle(`⭐ ${user.tag}`)
      .setThumbnail(user.displayAvatarURL({ size: 128 }))
      .addFields(
        { name: "Level",   value: `${data.level}`,             inline: true },
        { name: "XP",      value: `${data.xp} / ${nextXp}`,   inline: true },
        { name: "Mesaj",   value: `${data.messages}`,          inline: true },
        { name: "İlerleme", value: `\`${bar}\`` }
      ).setColor(0xfee75c)] });
  },
};
