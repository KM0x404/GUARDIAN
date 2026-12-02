const { REST, Routes } = require("discord.js");
const { token, clientId, guildId } = require("./config");
const fs = require("fs");
const path = require("path");

const commands = [];
const folders = fs.readdirSync(path.join(__dirname, "commands"));
for (const folder of folders) {
  const files = fs.readdirSync(path.join(__dirname, "commands", folder));
  for (const file of files.filter(f => f.endsWith(".js"))) {
    const cmd = require(`./commands/${folder}/${file}`);
    if (cmd.data) commands.push(cmd.data.toJSON());
  }
}

const rest = new REST({ version: "10" }).setToken(token);
(async () => {
  console.log(`Mevcut komutlar temizleniyor...`);
  // önce guild komutlarını tamamen sıfırla
  await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: [] });
  console.log(`Guild komutları silindi.`);
  // sonra güncel listeyi yükle
  await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
  console.log(`${commands.length} komut yüklendi.`);
})();
