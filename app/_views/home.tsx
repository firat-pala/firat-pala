import Image from "next/image";
import Link from "next/link";
import FilmStrip, { type Frame } from "../_components/film-strip";
import TagText from "../_components/tag-text";
import { href, pageMeta, type Lang } from "../_i18n";

// English copy is the visual identity's own reference text.
const copy = {
  tr: {
    title: "Fırat Pala — 2D İllüstratör ve Tasarımcı",
    description:
      "Fırat Pala — 2D illüstratör, grafik, UI ve motion tasarımcı. Logo, afiş, sosyal medya tasarımı ve video portfolyosu.",
    hello: "Merhaba, ben Fırat",
    lead: "Hikâyeleri ",
    mark: "kare kare,",
    tail: "görselle anlatıyorum.",
    roles: ["2D İllüstratör", "Grafik Tasarımcı", "UI Tasarımcı", "Motion Tasarımcı"],
    strip: "Tüm tasarımları gör",
    make: "Neler yapıyorum",
    all: "Tüm tasarımlar",
    motionAlt: "Kısa bir SinePalace videosunun açılışı",
  },
  en: {
    title: "Fırat Pala — 2D Illustrator and Designer",
    description:
      "Fırat Pala — 2D illustrator, graphic, UI and motion designer. A portfolio of logos, posters, social media design and video.",
    hello: "Hello, I'm Fırat",
    lead: "Building stories ",
    mark: "visually,",
    tail: "one frame at a time.",
    roles: ["2D Illustrator", "Graphic Designer", "UI Designer", "Motion Designer"],
    strip: "See all designs",
    make: "What I make",
    all: "See all designs",
    motionAlt: "Opening of a short SinePalace video",
  },
};

export const homeMeta = (lang: Lang) => pageMeta(lang, "/", copy[lang].title, copy[lang].description);

const home = (name: string) => `/media/home/${name}.webp`;

const frames: { src: string; alt: Record<Lang, string> }[] = [
  { src: home("yes-man"), alt: { tr: "Yes Man öneri gönderisi", en: "Yes Man recommendation post" } },
  { src: home("harley"), alt: { tr: "Harley Quinn gönderisi", en: "Harley Quinn post" } },
  { src: home("pluribus"), alt: { tr: "Pluribus öneri gönderisi", en: "Pluribus recommendation post" } },
  { src: home("ice-age"), alt: { tr: "Buz Devri gönderisi", en: "Ice Age post" } },
  { src: home("fallout"), alt: { tr: "Fallout gönderisi", en: "Fallout post" } },
  { src: home("disney"), alt: { tr: "Walt Disney Studios gönderisi", en: "Walt Disney Studios post" } },
  { src: home("scott-pilgrim"), alt: { tr: "Scott Pilgrim gönderisi", en: "Scott Pilgrim post" } },
  { src: home("liar-liar"), alt: { tr: "Yalancı Yalancı öneri gönderisi", en: "Liar Liar recommendation post" } },
  { src: home("the-substance"), alt: { tr: "The Substance öneri gönderisi", en: "The Substance recommendation post" } },
  { src: home("dexter"), alt: { tr: "Dexter gönderisi", en: "Dexter post" } },
  { src: home("disturbia"), alt: { tr: "Disturbia öneri gönderisi", en: "Disturbia recommendation post" } },
  { src: home("polly"), alt: { tr: "Polly afişi", en: "Polly poster" } },
];

// --a: flex weight (the image's width/height), --ar: its aspect ratio, so every tile shares one height.
const works = [
  {
    path: "/designs#albums",
    label: { tr: "İLLÜSTRASYON", en: "ILLUSTRATION" },
    tone: "tag--yellow",
    a: 1,
    ar: "1/1",
    src: home("dean"),
    alt: { tr: "Dean on the Highway albüm kapağı", en: "Dean on the Highway album cover" },
    w: 800,
    h: 800,
  },
  {
    path: "/designs#cinemention",
    label: { tr: "GRAFİK", en: "GRAPHICS" },
    tone: "tag--red",
    a: 0.8,
    ar: "4/5",
    src: home("popcorn"),
    alt: { tr: "Patlamış mısır kovalı CinePersona görseli", en: "CinePersona visual with a popcorn bucket" },
    w: 640,
    h: 800,
  },
  {
    path: "/designs#ui-presentations",
    label: { tr: "ARAYÜZ", en: "UI DESIGN" },
    tone: "tag--blue",
    a: 1.7778,
    ar: "16/9",
    src: home("game-ui"),
    alt: { tr: "Polly karakterli oyun lobisi arayüzü", en: "Game lobby interface featuring Polly" },
    w: 1120,
    h: 630,
    className: "wide",
  },
];

export default function Home({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const stripFrames: Frame[] = frames.map((f) => ({ src: f.src, alt: f.alt[lang] }));

  return (
    <>
      <section className="overflow-hidden text-center" style={{ paddingTop: "clamp(36px, 2.6vw, 60px)" }}>
        <p className="eyebrow text-red">{t.hello}</p>
        <h1 className="mt-[18px] px-4 font-black tracking-[-0.035em] leading-[1.08] text-[clamp(38px,11.4vw,84px)] min-[901px]:text-[clamp(40px,5vw,100px)] min-[901px]:whitespace-nowrap">
          {t.lead}
          <span className="mark">{t.mark}</span>{" "}
          <br className="hidden min-[901px]:inline" />
          {t.tail}
        </h1>
        <ul className="mx-auto mt-6 flex max-w-[300px] flex-wrap justify-center gap-x-3 gap-y-1 px-4 text-[clamp(15px,1.05vw,19px)] text-muted min-[901px]:max-w-none">
          {t.roles.map((role, i) => (
            <li key={role} className="flex items-center gap-3">
              {i > 0 && (
                <span aria-hidden className={`font-black text-red ${i === 2 ? "max-[900px]:hidden" : ""}`}>
                  ·
                </span>
              )}
              {role}
            </li>
          ))}
        </ul>
        <FilmStrip frames={stripFrames} href={href(lang, "/designs")} label={t.strip} />
      </section>

      <section
        style={{
          padding: "clamp(56px, 5vw, 96px) max(16px, 4vw) clamp(104px, 7vw, 140px)",
        }}
      >
        <div className="mb-[clamp(26px,2.4vw,44px)] flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="font-black leading-[1.05] tracking-[-0.03em] text-[clamp(32px,3.3vw,62px)]">{t.make}</h2>
          <Link href={href(lang, "/designs")} className="link-underline font-medium">
            {t.all}
          </Link>
        </div>

        <ul className="work-row">
          {works.map((w) => (
            <li key={w.path} className={w.className} style={{ "--a": w.a, "--ar": w.ar } as React.CSSProperties}>
              <Link href={href(lang, w.path)} className="tile">
                <span className="tile-pic">
                  <Image src={w.src} alt={w.alt[lang]} width={w.w} height={w.h} sizes="(min-width: 901px) 30vw, 100vw" />
                </span>
                <span className={`tag ${w.tone}`}>
                  <TagText text={w.label[lang]} />
                </span>
              </Link>
            </li>
          ))}
          <li className="last" style={{ "--a": 0.8, "--ar": "4/5" } as React.CSSProperties}>
            <Link href={href(lang, "/videos")} className="tile">
              <span className="tile-pic">
                <video
                  src="/media/home/motion.mp4"
                  poster="/media/home/motion-poster.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={t.motionAlt}
                />
              </span>
              <span className="tag tag--pink">MOTION</span>
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
