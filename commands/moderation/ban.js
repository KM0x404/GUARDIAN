const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { logMod } = require("../../systems/logger");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ban")
    .setDescription("Kullanıcıyı banlar.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef").setRequired(true))
    .addStringOption(o => o.setName("sebep").setDescription("Sebep"))
    .addIntegerOption(o => o.setName("gun").setDescription("Mesaj silme (gün 0-7)"))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  async execute(interaction) {
    const target = interaction.options.getMember("kullanici");
    const reason = interaction.options.getString("sebep") ?? "Belirtilmedi";
    const gun    = interaction.options.getInteger("gun") ?? 0;
    if (!target?.bannable) return interaction.reply({ content: "❌ Bu kişiyi banlayamam.", ephemeral: true });
    await target.ban({ reason, deleteMessageDays: gun });
    await logMod(interaction.guild, "🔨 Ban", `> <@${target.id}> sunucudan **kalıcı olarak** uzaklaştırıldı.`, 0xff0000, [
      { name: "👤 Kullanıcı", value: `${target.user.tag}\n\`${target.id}\``,          inline: true  },
      { name: "🛡️ Yetkili",  value: `${interaction.user.tag}`,                        inline: true  },
      { name: "📝 Sebep",     value: reason,                                            inline: false },
      { name: "🗑️ Mesaj Sil", value: `${gun} gün`,                                   inline: true  },
    ], target.user.displayAvatarURL());
    interaction.reply({ content: `✅ **${target.user.tag}** banlandı.`, ephemeral: true });
  },
};
