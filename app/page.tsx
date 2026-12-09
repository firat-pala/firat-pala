import Image from "next/image";
import Link from "next/link";
import FilmStrip, { type Frame } from "./_components/film-strip";
import TagText from "./_components/tag-text";

const roles = ["2D İllüstratör", "Grafik Tasarımcı", "UI Tasarımcı", "Motion Tasarımcı"];

const home = (name: string) => `/media/home/${name}.webp`;

const frames: Frame[] = [
  { src: home("yes-man"), alt: "Yes Man öneri gönderisi" },
  { src: home("harley"), alt: "Harley Quinn gönderisi" },
  { src: home("pluribus"), alt: "Pluribus öneri gönderisi" },
  { src: home("ice-age"), alt: "Buz Devri gönderisi" },
  { src: home("fallout"), alt: "Fallout gönderisi" },
  { src: home("disney"), alt: "Walt Disney Studios gönderisi" },
  { src: home("scott-pilgrim"), alt: "Scott Pilgrim gönderisi" },
  { src: home("liar-liar"), alt: "Yalancı Yalancı öneri gönderisi" },
  { src: home("the-substance"), alt: "The Substance öneri gönderisi" },
  { src: home("dexter"), alt: "Dexter gönderisi" },
  { src: home("disturbia"), alt: "Disturbia öneri gönderisi" },
  { src: home("polly"), alt: "Polly afişi" },
];

// --a: flex weight (the image's width/height), --ar: its aspect ratio, so every tile shares one height.
const works = [
  { href: "/designs#albums", label: "İLLÜSTRASYON", tone: "tag--yellow", a: 1, ar: "1/1", src: home("dean"), alt: "Dean on the Highway albüm kapağı", w: 800, h: 800 },
  { href: "/designs#cinemention", label: "GRAFİK", tone: "tag--red", a: 0.8, ar: "4/5", src: home("popcorn"), alt: "Patlamış mısır kovalı CinePersona görseli", w: 640, h: 800 },
  { href: "/designs#ui-presentations", label: "ARAYÜZ", tone: "tag--blue", a: 1.7778, ar: "16/9", src: home("game-ui"), alt: "Polly karakterli oyun lobisi arayüzü", w: 1120, h: 630, className: "wide" },
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden text-center" style={{ paddingTop: "clamp(36px, 2.6vw, 60px)" }}>
        <p className="eyebrow text-red">Merhaba, ben Fırat</p>
        <h1 className="mt-[18px] px-4 font-black tracking-[-0.035em] leading-[1.08] text-[clamp(38px,11.4vw,84px)] min-[901px]:text-[clamp(40px,5vw,100px)] min-[901px]:whitespace-nowrap">
          Hikâyeleri <span className="mark">kare kare,</span>{" "}
          <br className="hidden min-[901px]:inline" />
          görselle anlatıyorum.
        </h1>
        <ul className="mx-auto mt-6 flex max-w-[300px] flex-wrap justify-center gap-x-3 gap-y-1 px-4 text-[clamp(15px,1.05vw,19px)] text-muted min-[901px]:max-w-none">
          {roles.map((role, i) => (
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
        <FilmStrip frames={frames} />
      </section>

      <section
        style={{
          padding: "clamp(56px, 5vw, 96px) max(16px, 4vw) clamp(104px, 7vw, 140px)",
        }}
      >
        <div className="mb-[clamp(26px,2.4vw,44px)] flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="font-black leading-[1.05] tracking-[-0.03em] text-[clamp(32px,3.3vw,62px)]">
            Neler yapıyorum
          </h2>
          <Link href="/designs" className="link-underline font-medium">
            Tüm tasarımlar
          </Link>
        </div>

        <ul className="work-row">
          {works.map((w) => (
            <li
              key={w.href}
              className={w.className}
              style={{ "--a": w.a, "--ar": w.ar } as React.CSSProperties}
            >
              <Link href={w.href} className="tile">
                <span className="tile-pic">
                  <Image src={w.src} alt={w.alt} width={w.w} height={w.h} sizes="(min-width: 901px) 30vw, 100vw" />
                </span>
                <span className={`tag ${w.tone}`}>
                  <TagText text={w.label} />
                </span>
              </Link>
            </li>
          ))}
          <li className="last" style={{ "--a": 0.8, "--ar": "4/5" } as React.CSSProperties}>
            <Link href="/videos" className="tile">
              <span className="tile-pic">
                <video
                  src="/media/home/motion.mp4"
                  poster="/media/home/motion-poster.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Kısa bir SinePalace videosunun açılışı"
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
