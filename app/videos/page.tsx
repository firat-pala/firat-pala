import type { Metadata } from "next";
import Shell from "../_components/shell";

export const metadata: Metadata = {
  title: "Videolar — Fırat Pala",
  description:
    "Fırat Pala'nın motion tasarım, uygulama tanıtım ve kısa video çalışmaları.",
};

type Video = {
  slug: string;
  title: string;
  caption: string;
  orientation: "landscape" | "portrait";
  /** Short silent intros play once on their own and rest on the last frame. */
  autoplay?: boolean;
};

const landscape: Video[] = [
  {
    slug: "cinepersona",
    title: "CinePersona",
    caption: "CineMention uygulamasının CinePersona özelliği için tanıtım videosu.",
    orientation: "landscape",
  },
  {
    slug: "sinepalace-posts",
    title: "SinePalace — gönderi duvarı",
    caption: "SinePalace Instagram gönderilerinden 3D açılış animasyonu.",
    orientation: "landscape",
    autoplay: true,
  },
];

const portrait: Video[] = [
  {
    slug: "cinemention-1",
    title: "CineMention — reels 1",
    caption: "CineMention uygulaması için kinetik tipografi lansman videosu.",
    orientation: "portrait",
  },
  {
    slug: "cinemention-2",
    title: "CineMention — reels 2",
    caption: "Lansman serisinin ikinci videosu: benzer zevkteki insanlarla film gecesi.",
    orientation: "portrait",
  },
  {
    slug: "kusur",
    title: "Kusur",
    caption: "Ana karakterin kusuru üzerine motion graphics video.",
    orientation: "portrait",
  },
  {
    slug: "volkan-tisort",
    title: "Volkan Tişört",
    caption: "Bir tişört tasarımı için animasyonlu tanıtım videosu.",
    orientation: "portrait",
  },
];

function VideoCard({ video }: { video: Video }) {
  const src = `/media/videos/${video.slug}.mp4`;
  const poster = `/media/videos/${video.slug}.webp`;
  const aspect =
    video.orientation === "landscape" ? "aspect-video" : "aspect-[9/16]";

  return (
    <figure>
      <div
        className={`relative overflow-hidden border border-ink/15 bg-ink ${aspect}`}
      >
        {video.autoplay ? (
          <video
            className="h-full w-full object-cover"
            src={src}
            poster={poster}
            autoPlay
            muted
            playsInline
            aria-label={video.title}
          />
        ) : (
          <video
            className="h-full w-full object-contain"
            poster={poster}
            controls
            playsInline
            preload="none"
            aria-label={video.title}
          >
            <source src={src} type="video/mp4" />
            Tarayıcın bu videoyu oynatamıyor.
          </video>
        )}
      </div>
      <figcaption className="mt-3">
        <p className="font-bold tracking-tight">{video.title}</p>
        <p className="text-sm text-muted">{video.caption}</p>
      </figcaption>
    </figure>
  );
}

export default function VideosPage() {
  return (
    <Shell>
      <div className="py-10 sm:py-14 md:py-16">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">
            Videolar
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="mark mark--pink">Hareket</span>{" "}
            eden işler
          </h2>
        </header>

        <div className="space-y-16 sm:space-y-20">
          <section>
            <SectionTitle title="Tanıtım ve Animasyon" count={landscape.length} />
            <ul className="grid gap-8 sm:gap-10">
              {landscape.map((v) => (
                <li key={v.slug}>
                  <VideoCard video={v} />
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionTitle title="Reels" count={portrait.length} />
            <ul className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {portrait.map((v) => (
                <li key={v.slug}>
                  <VideoCard video={v} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Shell>
  );
}

function SectionTitle({ title, count }: { title: string; count: number }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-ink/15 pb-3">
      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h3>
      <span className="font-mono text-[11px] sm:text-xs text-muted">
        {String(count).padStart(2, "0")} video
      </span>
    </div>
  );
}
