require("./server"); // render.com için HTTP sunucusu
const { Client, GatewayIntentBits, Partials, Collection } = require("discord.js");
const fs = require("fs");
const path = require("path");
const config = require("./config");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.GuildVoiceStates,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

client.commands = new Collection();
client.warnings = new Map();
client.tickets = new Map();

const commandFolders = fs.readdirSync(path.join(__dirname, "commands"));
for (const folder of commandFolders) {
  const files = fs.readdirSync(path.join(__dirname, "commands", folder));
  for (const file of files.filter(f => f.endsWith(".js"))) {
    const cmd = require(`./commands/${folder}/${file}`);
    if (cmd.data) client.commands.set(cmd.data.name, cmd);
  }
}

const eventFiles = fs.readdirSync(path.join(__dirname, "events"));
for (const file of eventFiles.filter(f => f.endsWith(".js"))) {
  const event = require(`./events/${file}`);
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, client));
  } else {
    client.on(event.name, (...args) => event.execute(...args, client));
  }
}

client.login(config.token);
