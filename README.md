# Fırat Pala — portfolyo

Fırat Pala'nın kişisel portfolyo sitesi: İllüstrasyon, Tasarım, Video ve Hakkımda sayfaları. Türkçe kökte (`/`), İngilizce `/en` altında.

- Next.js (App Router), statik dışa aktarma (`output: "export"`). Tailwind yok: tasarımın kendi CSS'i `app/globals.css`
- Tasarımın kaynağı `firat-pala-yeni-site.zip` içindeki `site/` (statik HTML). Sayfalar oradan birebir aktarıldı
- Yayında: https://firatpala.com — Cloudflare Workers statik varlıklar (`wrangler.jsonc`), `out/` klasörü sunulur
- Yayına almak: `npm run deploy` (önce `npx wrangler login`). Cloudflare'de dosya başına sınır 25 MiB

## Geliştirme

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build   # out/ klasörüne statik site
```

## İçerik nerede

| Ne | Dosya |
|---|---|
| Sayfaların yapısı (İngilizce metinle) | `app/_views/home.tsx`, `illustration.tsx`, `design.tsx`, `video.tsx`, `about.tsx` |
| Türkçe metinler (İngilizce metin anahtar) | `app/_content/tr.ts` |
| Başlık ve açıklamalar (SEO) | `app/_content/meta.ts` |
| Üst menü, alt bilgi, e-posta | `app/_components/site-header.tsx`, `site-footer.tsx`, `contact.ts` |
| Kare değişimi, film şeridi, görüntüleyici, videolar | `app/_components/site-behaviors.tsx` |
| Görseller (her işin `-s` küçük hâli de var) | `public/img/works/` |
| Videolar ve kapak kareleri | `public/video/` |
| Eski adreslerden yönlendirme | `public/_redirects` |

Yeni bir metin eklerken İngilizcesini sayfaya `x("...")` ile yazın, Türkçesini `app/_content/tr.ts` dosyasına aynı anahtarla ekleyin. Karşılığı olmayan metin İngilizce kalır. Etiketlerde (Slackey) `ğ` ve `ş` yok: bu harfleri içermeyen sözcük seçin.

## Yeni medya eklerken

Ham dosyaları (4K video, 20 MB+ PNG) doğrudan eklemeyin: Cloudflare 25 MiB'tan büyük dosyayı yüklemez, GitHub 100 MB'ı reddeder ve site yavaşlar. Uzun videolarda `-b:v` ile iki geçişli kodlama yapıp boyutu sınırın altında tutun.

```bash
# Video: uzun kenar en fazla 1920 px, web için hızlı başlatma
ffmpeg -i girdi.mp4 -vf "scale='if(gt(iw,ih),min(1920,iw),-2)':'if(gt(iw,ih),-2,min(1920,ih))',format=yuv420p" \
  -c:v libx264 -preset slow -crf 24 -maxrate 5M -bufsize 10M -c:a aac -b:a 128k -movflags +faststart cikti.mp4

# Görsel: uzun kenar en fazla 1400 px WebP
ffmpeg -i girdi.png -vf "scale='if(gt(iw,ih),min(1400,iw),-2)':'if(gt(iw,ih),-2,min(1400,ih))'" -c:v libwebp -quality 82 cikti.webp
```

`*.zip` arşivleri `.gitignore` ile dışarıda tutulur.
