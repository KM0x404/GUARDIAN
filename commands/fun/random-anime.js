const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const animeler = ["Attack on Titan","Demon Slayer","Naruto","One Piece","Bleach","Death Note","Fullmetal Alchemist: Brotherhood","Hunter x Hunter","Jujutsu Kaisen","Tokyo Revengers","Vinland Saga","Chainsaw Man","Spy x Family","Mushoku Tensei","Re:Zero","Dragon Ball Z","My Hero Academia","Black Clover","Fairy Tail","Bleach: TYBW"];
module.exports = {
  data: new SlashCommandBuilder().setName("random-anime").setDescription("Random anime atar."),
  async execute(interaction) {
    const anime = animeler[Math.floor(Math.random() * animeler.length)];
    interaction.reply({ embeds: [new EmbedBuilder().setTitle("🎌 Random Anime").setDescription(`**${anime}**`).setColor(0xeb459e)] });
  },
};
