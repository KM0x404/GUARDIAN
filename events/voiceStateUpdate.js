const { logKlup } = require("../systems/logger");

module.exports = {
  name: "voiceStateUpdate",
  async execute(oldState, newState) {
    const user = newState.member?.user ?? oldState.member?.user;
    if (!user || user.bot) return;
    const guild = newState.guild;

    // katıldı
    if (!oldState.channel && newState.channel) {
      await logKlup(guild, "🎙️ Ses Kanalına Katıldı", `**Kullanıcı:** ${user.tag}\n**Kanal:** ${newState.channel.name}`, 0x57f287);
    }
    // ayrıldı
    else if (oldState.channel && !newState.channel) {
      await logKlup(guild, "🔇 Ses Kanalından Ayrıldı", `**Kullanıcı:** ${user.tag}\n**Kanal:** ${oldState.channel.name}`, 0xff6b6b);
    }
    // kanal değiştirdi
    else if (oldState.channel && newState.channel && oldState.channel.id !== newState.channel.id) {
      await logKlup(guild, "🔀 Ses Kanalı Değiştirdi", `**Kullanıcı:** ${user.tag}`, 0xffa500, [
        { name: "Eski", value: oldState.channel.name, inline: true },
        { name: "Yeni", value: newState.channel.name, inline: true },
      ]);
    }
    // mute/deafen detayı
    else {
      const satirlar = [];
      if (oldState.selfMute !== newState.selfMute) satirlar.push(`🎤 Mikrofon: ${newState.selfMute ? "kapatıldı" : "açıldı"}`);
      if (oldState.selfDeaf !== newState.selfDeaf) satirlar.push(`🔈 Kulaklık: ${newState.selfDeaf ? "kapatıldı" : "açıldı"}`);
      if (satirlar.length > 0) {
        await logKlup(guild, "🎧 Ses Durumu Değişti", `**Kullanıcı:** ${user.tag}\n${satirlar.join("\n")}`, 0x99aab5);
      }
    }
  },
};
