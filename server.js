// render.com için dummy HTTP sunucusu
// render port dinlemesini şart koşuyor
const http = require("http");
const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.writeHead(200);
  res.end("Bot çalışıyor.");
}).listen(PORT, () => {
  console.log(`[Server] Port ${PORT} dinleniyor.`);
});
