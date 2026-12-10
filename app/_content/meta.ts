import type { Metadata } from "next";
import { pageMeta, type Lang } from "../_i18n";

/** Title and description of every page, from the design's <head>, in both languages. */
const PAGES = {
  "/": {
    en: ["Fırat Pala", "Portfolio of Fırat Pala, 2D illustrator, graphic and motion designer in Istanbul."],
    tr: ["Fırat Pala", "Fırat Pala'nın portfolyosu: İstanbul'da 2D illüstratör, grafik ve motion tasarımcı."],
  },
  "/illustration": {
    en: ["Illustration · Fırat Pala", "Character design, album cover art, illustration and storyboards by Fırat Pala."],
    tr: ["İllüstrasyon · Fırat Pala", "Fırat Pala'dan karakter tasarımı, albüm kapağı, illüstrasyon ve storyboard."],
  },
  "/design": {
    en: [
      "Design · Fırat Pala",
      "Social media, posters, product posters, YouTube thumbnails, logos, presentations, T-shirts and UI design by Fırat Pala.",
    ],
    tr: [
      "Tasarım · Fırat Pala",
      "Fırat Pala'dan sosyal medya, afiş, ürün afişi, YouTube kapağı, logo, sunum, tişört ve arayüz tasarımı.",
    ],
  },
  "/video": {
    en: ["Video · Fırat Pala", "Short videos and motion design by Fırat Pala for SinePalace and CineMention."],
    tr: ["Video · Fırat Pala", "Fırat Pala'nın SinePalace ve CineMention için hazırladığı kısa videolar ve motion tasarımlar."],
  },
  "/about": {
    en: ["About · Fırat Pala", "Fırat Pala is a 2D illustrator and character designer, also working in graphic and motion design."],
    tr: ["Hakkımda · Fırat Pala", "Fırat Pala; 2D illüstratör ve karakter tasarımcısı, grafik ve motion tasarımı da yapıyor."],
  },
} as const;

export type PagePath = keyof typeof PAGES;

export function meta(lang: Lang, path: PagePath): Metadata {
  const [title, description] = PAGES[path][lang];
  // An absolute title: the layouts set no template.
  return pageMeta(lang, path, title, description);
}
