import Shell from "../_components/shell";
import { pageMeta, type Lang, type Text } from "../_i18n";

const copy = {
  tr: {
    title: "Videolar — Fırat Pala",
    description: "Fırat Pala'nın motion tasarım, uygulama tanıtım ve kısa video çalışmaları.",
    eyebrow: "Videolar",
    mark: "Hareket",
    rest: "eden işler",
    promo: "Tanıtım ve Animasyon",
    count: "video",
    unsupported: "Tarayıcın bu videoyu oynatamıyor.",
  },
  en: {
    title: "Videos — Fırat Pala",
    description: "Fırat Pala's motion design, app promo and short-form video work.",
    eyebrow: "Videos",
    mark: "Work",
    rest: "in motion",
    promo: "Promo and Animation",
    count: "videos",
    unsupported: "Your browser can't play this video.",
  },
};

export const videosMeta = (lang: Lang) => pageMeta(lang, "/videos", copy[lang].title, copy[lang].description);

type Video = {
  slug: string;
  title: Text;
  caption: Text;
  orientation: "landscape" | "portrait";
  /** Short silent intros play once on their own and rest on the last frame. */
  autoplay?: boolean;
};

const landscape: Video[] = [
  {
    slug: "cinepersona",
    title: { tr: "CinePersona", en: "CinePersona" },
    caption: {
      tr: "CineMention uygulamasının CinePersona özelliği için tanıtım videosu.",
      en: "Promo video for CinePersona, a feature of the CineMention app.",
    },
    orientation: "landscape",
  },
  {
    slug: "sinepalace-posts",
    title: { tr: "SinePalace — gönderi duvarı", en: "SinePalace — wall of posts" },
    caption: {
      tr: "SinePalace Instagram gönderilerinden 3D açılış animasyonu.",
      en: "3D opening animation built from SinePalace Instagram posts.",
    },
    orientation: "landscape",
    autoplay: true,
  },
];

const portrait: Video[] = [
  {
    slug: "cinemention-1",
    title: { tr: "CineMention — reels 1", en: "CineMention — reel 1" },
    caption: {
      tr: "CineMention uygulaması için kinetik tipografi lansman videosu.",
      en: "Kinetic typography launch video for the CineMention app.",
    },
    orientation: "portrait",
  },
  {
    slug: "cinemention-2",
    title: { tr: "CineMention — reels 2", en: "CineMention — reel 2" },
    caption: {
      tr: "Lansman serisinin ikinci videosu: benzer zevkteki insanlarla film gecesi.",
      en: "Second video of the launch series: movie night with people who share your taste.",
    },
    orientation: "portrait",
  },
  {
    slug: "kusur",
    title: { tr: "Kusur", en: "Kusur (The Flaw)" },
    caption: {
      tr: "Ana karakterin kusuru üzerine motion graphics video.",
      en: "Motion graphics video about the main character's flaw.",
    },
    orientation: "portrait",
  },
  {
    slug: "volkan-tisort",
    title: { tr: "Volkan Tişört", en: "Volkan T-shirt" },
    caption: {
      tr: "Bir tişört tasarımı için animasyonlu tanıtım videosu.",
      en: "Animated promo video for a t-shirt design.",
    },
    orientation: "portrait",
  },
];

function VideoCard({ video, lang }: { video: Video; lang: Lang }) {
  const src = `/media/videos/${video.slug}.mp4`;
  const poster = `/media/videos/${video.slug}.webp`;
  const aspect = video.orientation === "landscape" ? "aspect-video" : "aspect-[9/16]";
  const title = video.title[lang];

  return (
    <figure>
      <div className={`relative overflow-hidden border border-ink/15 bg-ink ${aspect}`}>
        {video.autoplay ? (
          <video
            className="h-full w-full object-cover"
            src={src}
            poster={poster}
            autoPlay
            muted
            playsInline
            aria-label={title}
          />
        ) : (
          <video
            className="h-full w-full object-contain"
            poster={poster}
            controls
            playsInline
            preload="none"
            aria-label={title}
          >
            <source src={src} type="video/mp4" />
            {copy[lang].unsupported}
          </video>
        )}
      </div>
      <figcaption className="mt-3">
        <p className="font-bold tracking-tight">{title}</p>
        <p className="text-sm text-muted">{video.caption[lang]}</p>
      </figcaption>
    </figure>
  );
}

export default function VideosPage({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <Shell>
      <div className="py-10 sm:py-14 md:py-16">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="mark mark--pink">{t.mark}</span> {t.rest}
          </h2>
        </header>

        <div className="space-y-16 sm:space-y-20">
          <section>
            <SectionTitle title={t.promo} count={landscape.length} unit={t.count} />
            <ul className="grid gap-8 sm:gap-10">
              {landscape.map((v) => (
                <li key={v.slug}>
                  <VideoCard video={v} lang={lang} />
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionTitle title="Reels" count={portrait.length} unit={t.count} />
            <ul className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {portrait.map((v) => (
                <li key={v.slug}>
                  <VideoCard video={v} lang={lang} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Shell>
  );
}

function SectionTitle({ title, count, unit }: { title: string; count: number; unit: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-ink/15 pb-3">
      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h3>
      <span className="font-mono text-[11px] sm:text-xs text-muted">
        {String(count).padStart(2, "0")} {unit}
      </span>
    </div>
  );
}
