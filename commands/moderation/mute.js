const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { logMod } = require("../../systems/logger");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("mute")
    .setDescription("Kullanıcıyı susturur.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef").setRequired(true))
    .addIntegerOption(o => o.setName("sure").setDescription("Dakika").setRequired(true))
    .addStringOption(o => o.setName("sebep").setDescription("Sebep"))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const target = interaction.options.getMember("kullanici");
    const mins   = interaction.options.getInteger("sure");
    const reason = interaction.options.getString("sebep") ?? "Belirtilmedi";
    await target.timeout(mins * 60 * 1000, reason);
    await logMod(interaction.guild, "🔇 Mute", `> <@${target.id}> **${mins} dakika** susturuldu.`, 0xffff00, [
      { name: "👤 Kullanıcı", value: `${target.user.tag}\n\`${target.id}\``, inline: true },
      { name: "🛡️ Yetkili",  value: `${interaction.user.tag}`,              inline: true },
      { name: "⏱️ Süre",     value: `${mins} dakika`,                        inline: true },
      { name: "📝 Sebep",     value: reason,                                  inline: false },
    ], target.user.displayAvatarURL());
    interaction.reply({ content: `✅ **${target.user.tag}** ${mins} dakika susturuldu.`, ephemeral: true });
  },
};
