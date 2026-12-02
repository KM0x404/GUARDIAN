const { logDetayli } = require("../systems/logger");

module.exports = {
  name: "roleCreate",
  async execute(role) {
    await logDetayli(role.guild, "✅ Rol Oluşturuldu", `**İsim:** ${role.name}\n**ID:** ${role.id}`, 0x57f287);
  },
};
