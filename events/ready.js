const { sendVerifyMessage } = require("../systems/verify");

module.exports = {
  name: "ready",
  once: true,
  async execute(client) {
    console.log(`[Bot] ${client.user.tag} ayakta. ${client.commands.size} komut yüklendi.`);
    client.user.setActivity(".yardım | Sunucuyu koruyorum 🛡️", { type: 3 });
    await sendVerifyMessage(client);
  },
};
