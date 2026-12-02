const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { logMod } = require("../../systems/logger");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kick")
    .setDescription("Kullanıcıyı atar.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef").setRequired(true))
    .addStringOption(o => o.setName("sebep").setDescription("Sebep"))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  async execute(interaction) {
    const target = interaction.options.getMember("kullanici");
    const reason = interaction.options.getString("sebep") ?? "Belirtilmedi";
    if (!target?.kickable) return interaction.reply({ content: "❌ Bu kişiyi atamam.", ephemeral: true });
    await target.kick(reason);
    await logMod(interaction.guild, "👢 Kick", `> <@${target.id}> sunucudan **atıldı**.`, 0xff6600, [
      { name: "👤 Kullanıcı", value: `${target.user.tag}\n\`${target.id}\``, inline: true },
      { name: "🛡️ Yetkili",  value: `${interaction.user.tag}`,              inline: true },
      { name: "📝 Sebep",     value: reason,                                  inline: false },
    ], target.user.displayAvatarURL());
    interaction.reply({ content: `✅ **${target.user.tag}** atıldı.`, ephemeral: true });
  },
};
