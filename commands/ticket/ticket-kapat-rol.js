const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const db = require("../../systems/db");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ticket-kapat-rol")
    .setDescription("Ticket kapatabilecek rolleri ayarlar.")
    .addRoleOption(o => o.setName("rol1").setDescription("Rol 1").setRequired(true))
    .addRoleOption(o => o.setName("rol2").setDescription("Rol 2"))
    .addRoleOption(o => o.setName("rol3").setDescription("Rol 3"))
    .addRoleOption(o => o.setName("rol4").setDescription("Rol 4"))
    .addRoleOption(o => o.setName("rol5").setDescription("Rol 5"))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    const roller = ["rol1","rol2","rol3","rol4","rol5"]
      .map(k => interaction.options.getRole(k))
      .filter(Boolean)
      .map(r => r.id);

    db.set("ticketKapatRoller", roller);

    interaction.reply({
      content: `✅ Ticket kapatma rolleri ayarlandı:\n${roller.map(id => `<@&${id}>`).join(", ")}`,
      ephemeral: true
    });
  },
};
