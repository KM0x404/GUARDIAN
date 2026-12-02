const { AttachmentBuilder, EmbedBuilder } = require("discord.js");
const db = require("../systems/db");
const { createWelcomeCard, fetchAnimeGif } = require("../systems/welcome-card");

module.exports = {
  name: "guildMemberRemove",
  async execute(member) {
    const girisKanalId = db.get("girisKanalId");
    if (!girisKanalId) return;
    const ch = member.guild.channels.cache.get(girisKanalId);
    if (!ch) return;

    try {
      const cardBuf = await createWelcomeCard(member, "leave");
      const attachment = new AttachmentBuilder(cardBuf, { name: "goodbye.png" });

      const animeGif = await fetchAnimeGif("wave");

      const embed = new EmbedBuilder()
        .setColor(0xff6b6b)
        .setDescription([
          `👋 They have parted ways with us, and we are now one member down from the team.`,
          ``,
          `We would like to thank them for their time here and the conversations we shared. We wish them the best on their journey, and perhaps our paths will cross again one day. Take care of yourself! 📍⚡`,
          ``,
          `**${member.user.tag}**`,
        ].join("\n"))
        .setImage("attachment://goodbye.png")
        .setTimestamp();

      await ch.send({ embeds: [embed], files: [attachment] });
      if (animeGif) await ch.send({ content: animeGif });
    } catch (e) {
      console.error("[Goodbye Card]", e.message);
      ch.send(`👋 **${member.user.tag}** sunucudan ayrıldı. Toplam üye: ${member.guild.memberCount}`);
    }
  },
};
