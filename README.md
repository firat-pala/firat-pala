# Fırat Pala — portfolyo

Fırat Pala'nın kişisel portfolyo sitesi: videolar, tasarımlar ve hakkında sayfası.

- Next.js (App Router), Tailwind CSS 4, statik dışa aktarma (`output: "export"`)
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
| Sayfa metinleri | `app/page.tsx`, `app/videos/page.tsx`, `app/designs/page.tsx`, `app/about/page.tsx` |
| E-posta ve sosyal medya bağlantıları | `app/_components/contact.ts` |
| Portfolyo sayfaları (16:9 WebP) | `public/portfolio/` |
| Tekil tasarımlar | `public/media/designs/` |
| Videolar ve kapak kareleri | `public/media/videos/` |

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
