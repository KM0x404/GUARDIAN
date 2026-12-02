const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("rol-al")
    .setDescription("Kullanıcıya rol ver veya al.")
    .addUserOption(o => o.setName("kullanici").setDescription("Hedef").setRequired(true))
    .addRoleOption(o => o.setName("rol").setDescription("Rol").setRequired(true))
    .addStringOption(o => o.setName("islem").setDescription("ver / al").setRequired(true).addChoices(
      { name: "Ver", value: "ver" },
      { name: "Al", value: "al" }
    ))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),
  async execute(interaction) {
    const member = interaction.options.getMember("kullanici");
    const role = interaction.options.getRole("rol");
    const islem = interaction.options.getString("islem");
    if (islem === "ver") {
      await member.roles.add(role);
      interaction.reply({ content: `✅ <@${member.id}> kullanıcısına **${role.name}** rolü verildi.`, ephemeral: true });
    } else {
      await member.roles.remove(role);
      interaction.reply({ content: `✅ <@${member.id}> kullanıcısından **${role.name}** rolü alındı.`, ephemeral: true });
    }
  },
};
