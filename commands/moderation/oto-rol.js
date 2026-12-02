const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("oto-rol")
    .setDescription("Yeni üyelere otomatik rol atar.")
    .addRoleOption(o => o.setName("rol").setDescription("Rol").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),
  async execute(interaction) {
    const role = interaction.options.getRole("rol");
    config.otoRolId = role.id;
    interaction.reply({ content: `✅ Oto-rol **${role.name}** olarak ayarlandı.`, ephemeral: true });
  },
};
