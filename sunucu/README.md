# Oda sunucusu

Online mod için küçük bir aktarıcı (Cloudflare Workers + Durable Objects). Emirleri sıraya koyar ve oyuncu başına jeton hesabını tutar. Oyunun içine henüz bağlı değildir.

- Her serbest emir ya da sohbet mesajı 1 jetondur. Jeton bitince istek reddedilir, yapay zekâ hata verirse jeton geri gelir.
- Oyun başladıktan sonra giren oyuncu 0 jetonla başlar; oda sahibi `oda_jeton` ile verir.
- `oda_durum` kimin kaç jeton harcadığını ve ne yazdığını gösterir. Yazılan emirleri yalnız oda sahibi görür.
- Yayınlamak için: `npx wrangler deploy` (bu klasörde).
