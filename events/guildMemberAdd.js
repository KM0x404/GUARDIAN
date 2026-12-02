const { AttachmentBuilder, EmbedBuilder } = require("discord.js");
const config = require("../config");
const db = require("../systems/db");
const { lockdownMember } = require("../systems/verify");
const { createWelcomeCard, fetchAnimeGif } = require("../systems/welcome-card");

module.exports = {
  name: "guildMemberAdd",
  async execute(member, client) {
    // oto-rol
    const otoRolId = db.get("otoRolId") || config.otoRolId;
    if (otoRolId) {
      const role = member.guild.roles.cache.get(otoRolId);
      if (role) await member.roles.add(role).catch(() => {});
    }

    // oto-tag
    if (config.otoTag) {
      await member.setNickname(`${config.otoTag} ${member.user.username}`).catch(() => {});
    }

    // giriş kanalı
    const girisKanalId = db.get("girisKanalId");
    if (girisKanalId) {
      const ch = member.guild.channels.cache.get(girisKanalId);
      if (ch) {
        try {
          // kart oluştur
          const cardBuf = await createWelcomeCard(member, "welcome");
          const attachment = new AttachmentBuilder(cardBuf, { name: "welcome.png" });

          // anime gif
          const animeGif = await fetchAnimeGif("wave");

          const embed = new EmbedBuilder()
            .setColor(0x57f287)
            .setDescription([
              `👋 Welcome aboard, and congratulations on joining the team!`,
              ``,
              `This is an environment where we enjoy competitive gaming and engage in meaningful conversations. If you are looking for reliable gaming partners and quality discussions, you have certainly come to the right place.`,
              ``,
              `Please feel free to integrate smoothly into the community—join the voice channels, introduce yourself, and participate in the conversations. All we ask is that you maintain a respectful attitude and refrain from any behavior that may disrupt the community atmosphere. Your place is ready. We wish you great games and pleasant conversations! ✨🔥`,
              ``,
              `<@${member.id}>`,
            ].join("\n"))
            .setImage("attachment://welcome.png")
            .setTimestamp();

          await ch.send({ embeds: [embed], files: [attachment] });

          // anime gif ayrı mesaj
          if (animeGif) {
            await ch.send({ content: animeGif });
          }
        } catch (e) {
          console.error("[Welcome Card]", e.message);
          // fallback düz mesaj
          ch.send(`👋 Hoş geldin <@${member.id}>! Sunucumuza #${member.guild.memberCount}. üye olarak katıldın.`);
        }
      }
    }

    // verify ping
    await lockdownMember(member);
  },
};
