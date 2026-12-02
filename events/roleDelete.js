const { logDetayli } = require("../systems/logger");

module.exports = {
  name: "roleDelete",
  async execute(role) {
    await logDetayli(role.guild, "❌ Rol Silindi", `**İsim:** ${role.name}\n**ID:** ${role.id}`, 0xff6b6b);
  },
};
