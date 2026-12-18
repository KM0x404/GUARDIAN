# 🛡️ Guardian

Türkçe, tam donanımlı Discord sunucu yönetim botu. Moderasyon, koruma sistemi, ticket, kayıt ve otomatik sunucu kurulumu tek bottan.

---

## 🚀 Kurulum

```bash
npm install
```

`config.js` dosyasını doldur:

```js
token:    "BOT_TOKEN",
clientId: "CLIENT_ID",
guildId:  "GUILD_ID",
```

Slash komutları Discord'a yükle:

```bash
node deploy-commands.js
```

Botu başlat:

```bash
node index.js
```

### Render.com'da çalıştırma

- Environment: `Node`
- Build Command: `npm install`
- Start Command: `node index.js`
- Free tier 15 dakika hareketsizlikten sonra uyur — [UptimeRobot](https://uptimerobot.com) ile 5 dakikada bir ping atarak uyanık tut.

---

## ⚙️ Otomatik Sunucu Kurulumu

```
/sunucu-kur
```

Tek komutla:
- Mevcut tüm kanal ve rolleri siler
- 23 rol oluşturur (Owner, Admin, Moderatör, Yetkili, Support, VIP, Premium, Bot, Verified...)
- 9 kategori + 40'tan fazla kanal kurar (emoji etiketli)
- Verify, ticket, honeypot (danger-zone) sistemlerini otomatik aktive eder
- Tüm kanal/rol ID'lerini `data/config.json`'a kalıcı yazar — bot yeniden başlasa da kaybolmaz

İlerleme DM üzerinden bildirilir.

---

## 🛡️ Moderasyon

| Komut | Açıklama |
|---|---|
| `/ban` `/unban` `/forceban` `/ban-list` | Ban yönetimi |
| `/kick` | Sunucudan atma |
| `/mute` `/unmute` | Timeout |
| `/warn` | Uyarı (3'te otomatik 10dk timeout) |
| `/clear` | Toplu mesaj silme |
| `/rol-al` | Rol ver/al |
| `/oto-rol` `/oto-rol-kapat` | Yeni üyelere otomatik rol |
| `/sunucu-kapat` `/sunucu-ac` | Sunucu geneli kilit |
| `/honeypot` | Tuzak kanal — yazan anında banlanır |
| `/log-ayar` | Log kanallarını ayarla |

---

## 🔒 Koruma Sistemi

```
/koruma <tür> <aç/kapat>
```

| Tür | Ne yapar |
|---|---|
| `link` | HTTP link paylaşımını engeller |
| `invite` | Harici Discord davetlerini engeller |
| `caps` | %70+ büyük harf mesajlarını engeller |
| `mention` | 5+ mention spam'ini engeller |
| `flood` | 5 saniyede 5+ mesaj spam'ini engeller |
| `bot` | İzinsiz harici bot mesajlarını siler |
| `ip` | IP adresi paylaşımını engeller |
| `durum` | Tüm koruma ayarlarının durumunu gösterir |

3 ihlalde otomatik 10 dakika timeout. Owner/Admin/Mod/Yetkili rolleri muaftır.

---

## 🎫 Ticket Sistemi

```
/ticket-kur kanal:#kanal
```

- Buton ile ticket açma, otomatik özel kanal oluşturma
- `/ticket-kapat-rol` ile kapatma yetkisi olan rolleri ayarla
- Ticket sahibi + yetkili roller kapatabilir
- Açma/kapama işlemleri log kanalına düşer

---

## 📝 Kayıt Sistemi

```
/kayit-sistemi kanal:#kanal rol:@rol
/kayit kullanici:@üye isim:"İsim"
```

Kayıt olan üyeye rol verir, nickname ayarlar, log kanalına yazar.

---

## 📋 Log Sistemi

İki ayrı log kanalı:

- **Mod Log** (`log-kanali`) — ban, kick, warn, mute, rol değişikliği (kim yaptığı audit log'dan çekilir)
- **Tüm Loglar** (`detayli-log-kanali`) — mesaj silme/düzenleme, nick değişikliği, kanal/rol oluşturma-silme, invite, ses kanalı giriş-çıkış

Ayrıca: `invite-log-kanali`, `klup-log` (ses) ayrı ayrı ayarlanabilir.

---

## 👋 Giriş / Çıkış Sistemi

Üye katıldığında/ayrıldığında:
- Canvas ile oluşturulan özel kart (avatar + kullanıcı adı + üye sayısı)
- Waifu.pics'ten rastgele anime gif
- Giriş yeşil, çıkış kırmızı tema

---

## ✅ Verify Sistemi

- `erisim-alma` kanalında buton
- Verified rolü olmayanlar sunucunun geri kalanını **göremez**
- Doğrulama anında log kanalına düşer

---

## 👤 Kullanıcı Komutları

`/avatar` `/banner` `/kullanici-bilgi` `/sunucu-bilgi` `/sunucupp` `/kurucu-kim` `/ping` `/istatistik` `/say` `/davet`

---

## 📁 Dizin Yapısı

```
discord-bot/
├── index.js              # giriş noktası
├── config.js             # statik config + db proxy
├── deploy-commands.js    # slash komut yükleyici
├── server.js             # render.com için HTTP keepalive
├── data/config.json      # kalıcı ID storage (/sunucu-kur sonrası)
├── commands/
│   ├── moderation/
│   ├── koruma/
│   ├── kayit/
│   ├── ticket/
│   └── utility/
├── events/
└── systems/
    ├── db.js             # JSON storage
    ├── logger.js         # mod/tüm log fonksiyonları
    ├── verify.js
    ├── welcome-card.js   # canvas kart üretici
    └── koruma.js         # link/caps/flood/mention/bot koruması
```

---

## 🔧 Gereksinimler

- Node.js 18+
- discord.js v14
- @napi-rs/canvas (giriş/çıkış kartı)
- axios (avatar/gif çekme)

Bot yetkisi: **Administrator** (kurulum komutları kanal/rol oluşturup siliyor).

---

*Guardian — The Best JB Server Bot*
