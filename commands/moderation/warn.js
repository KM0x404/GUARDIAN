const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { logMod } = require("../../systems/logger");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("warn")
    .setDescription("Kullanıcıyı uyarır.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef").setRequired(true))
    .addStringOption(o => o.setName("sebep").setDescription("Sebep").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction, client) {
    const target = interaction.options.getMember("kullanici");
    const reason = interaction.options.getString("sebep");
    const uid    = target.user.id;
    if (!client.warnings.has(uid)) client.warnings.set(uid, []);
    client.warnings.get(uid).push({ reason, by: interaction.user.tag, at: Date.now() });
    const count = client.warnings.get(uid).length;
    if (count >= 3) {
      await target.timeout(10 * 60 * 1000, "3 uyarı limitine ulaşıldı");
    }
    await logMod(interaction.guild, "⚠️ Uyarı", `> <@${uid}> uyarı aldı.`, 0xffa500, [
      { name: "👤 Kullanıcı", value: `${target.user.tag}\n\`${uid}\``,    inline: true },
      { name: "🛡️ Yetkili",  value: `${interaction.user.tag}`,           inline: true },
      { name: "⚠️ Uyarı #",  value: `${count}/3`,                         inline: true },
      { name: "📝 Sebep",     value: reason,                               inline: false },
      { name: "🔇 Timeout",   value: count >= 3 ? "10 dk timeout verildi" : "—", inline: true },
    ], target.user.displayAvatarURL());
    interaction.reply({ content: `✅ **${target.user.tag}** uyarıldı. (${count}/3)`, ephemeral: true });
  },
};
