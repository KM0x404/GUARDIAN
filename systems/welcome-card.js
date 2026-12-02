// Node.js, @napi-rs/canvas — giriş/çıkış kartı oluşturucu
const { createCanvas, loadImage, GlobalFonts } = require("@napi-rs/canvas");
const axios = require("axios");

// avatar URL'den buffer al
async function fetchAvatar(url) {
  const res = await axios.get(url + "?size=256", { responseType: "arraybuffer" });
  return Buffer.from(res.data);
}

// random anime gif — waifu.pics API (ücretsiz, kayıt yok)
async function fetchAnimeGif(tip = "wave") {
  try {
    const res = await axios.get(`https://api.waifu.pics/sfw/${tip}`, { timeout: 5000 });
    return res.data.url;
  } catch { return null; }
}

async function createWelcomeCard(member, type = "welcome") {
  const isWelcome = type === "welcome";
  const W = 800, H = 300;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");

  // arka plan gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  if (isWelcome) {
    grad.addColorStop(0, "#0f2027");
    grad.addColorStop(0.5, "#203a43");
    grad.addColorStop(1, "#2c5364");
  } else {
    grad.addColorStop(0, "#1a0a0a");
    grad.addColorStop(0.5, "#3d1515");
    grad.addColorStop(1, "#6b2020");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // subtle overlay pattern
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  for (let i = 0; i < W; i += 40) {
    ctx.fillRect(i, 0, 1, H);
  }

  // avatar — yuvarlak
  try {
    const avatarBuf = await fetchAvatar(
      member.user.displayAvatarURL({ extension: "png", size: 256 })
    );
    const avatar = await loadImage(avatarBuf);
    const r = 90, cx = 155, cy = H / 2;

    // glow
    ctx.shadowColor = isWelcome ? "#57f287" : "#ff6b6b";
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
    ctx.fillStyle = isWelcome ? "#57f287" : "#ff6b6b";
    ctx.fill();
    ctx.shadowBlur = 0;

    // avatar clip
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(avatar, cx - r, cy - r, r * 2, r * 2);
    ctx.restore();
  } catch {}

  // metin alanı
  const tx = 280;

  // üst etiket
  ctx.fillStyle = isWelcome ? "#57f287" : "#ff6b6b";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText(isWelcome ? "👋 HOŞ GELDİN!" : "👋 HOŞÇAKAL!", tx, 100);

  // kullanıcı adı
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 42px sans-serif";
  const username = member.user.username.length > 16
    ? member.user.username.slice(0, 16) + "..."
    : member.user.username;
  ctx.fillText(username, tx, 158);

  // üye sayısı
  ctx.fillStyle = "#aaaaaa";
  ctx.font = "24px sans-serif";
  ctx.fillText(
    isWelcome
      ? `#${member.guild.memberCount}. üye`
      : `Toplam üye: ${member.guild.memberCount}`,
    tx, 198
  );

  // sunucu adı
  ctx.fillStyle = "#666666";
  ctx.font = "18px sans-serif";
  ctx.fillText(member.guild.name, tx, 232);

  // alt çizgi
  ctx.fillStyle = isWelcome ? "#57f287" : "#ff6b6b";
  ctx.fillRect(tx, 250, 400, 3);

  return canvas.toBuffer("image/png");
}

module.exports = { createWelcomeCard, fetchAnimeGif };
