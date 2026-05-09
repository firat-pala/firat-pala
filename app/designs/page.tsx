import type { Metadata } from "next";
import Image from "next/image";
import Shell from "../_components/shell";

export const metadata: Metadata = {
  title: "Designs — Fırat Pala",
  description:
    "Logos, posters, brochures, social posts, magazines and album covers by Fırat Pala.",
};

type Item = { src: string; alt: string; caption?: string; w: number; h: number };

const sections: { id: string; title: string; intro?: string; items: Item[] }[] =
  [
    {
      id: "logos",
      title: "Logos",
      intro:
        "Identity work for cinema, gaming, sport and small business clients.",
      items: [
        { src: "/portfolio/page-07-logo.png", alt: "SinePalace logo studies", caption: "SinePalace — cinema channel", w: 1240, h: 1754 },
        { src: "/portfolio/page-08-logo.png", alt: "Zambak Oto Yıkama logo", caption: "Zambak Oto Yıkama", w: 1240, h: 1754 },
        { src: "/portfolio/page-09-logo.png", alt: "Merter Basketbol team logo", caption: "Merter Basketbol", w: 1240, h: 1754 },
        { src: "/portfolio/page-10-logo.png", alt: "GamePalace gaming logo", caption: "GamePalace", w: 1240, h: 1754 },
        { src: "/portfolio/page-11-logo.png", alt: "TIGER1 Studios logo", caption: "TIGER1 Studios", w: 1240, h: 1754 },
      ],
    },
    {
      id: "posters",
      title: "Posters",
      intro: "Poster design — concept, type and composition.",
      items: [
        { src: "/portfolio/page-03-poster.png", alt: "Poster design", w: 1240, h: 1754 },
        { src: "/portfolio/page-04-poster.png", alt: "Poster design", w: 1240, h: 1754 },
      ],
    },
    {
      id: "brochures",
      title: "Brochures & Mockups",
      intro: "Informational brochure and mockup work for PharmaBoost.",
      items: [
        { src: "/portfolio/page-05-brosur.png", alt: "PharmaBoost brochure", caption: "PharmaBoost", w: 1240, h: 1754 },
        { src: "/portfolio/page-06-brosur.png", alt: "PharmaBoost brochure mockup", caption: "PharmaBoost", w: 1240, h: 1754 },
      ],
    },
    {
      id: "albums",
      title: "Album Covers & Presentations",
      intro:
        "Spotify covers and a Puss in Boots: The Last Wish promotional deck.",
      items: [
        { src: "/portfolio/page-12-album.png", alt: "Spotify album covers", caption: "Album Cover", w: 1240, h: 1754 },
        { src: "/portfolio/page-13-design.png", alt: "Puss in Boots: The Last Wish presentation", caption: "UI Design", w: 1240, h: 1754 },
      ],
    },
    {
      id: "magazines",
      title: "Magazines",
      intro:
        "Editorial layouts including the EESTEC LC Istanbul monthly magazine.",
      items: [
        { src: "/portfolio/page-14-dergi.png", alt: "Magazine layout", w: 1240, h: 1754 },
        { src: "/portfolio/page-23-dergi.png", alt: "Magazine layout", w: 1240, h: 1754 },
        { src: "/portfolio/page-24-dergi.png", alt: "Magazine layout", w: 1240, h: 1754 },
      ],
    },
    {
      id: "social",
      title: "Social Media",
      intro:
        "Instagram posts, carousels, channel cover art and an Emmy-themed logo treatment.",
      items: [
        { src: "/portfolio/page-15-sosyal.png", alt: "Instagram posts (internship)", caption: "Internship — Instagram", w: 1240, h: 1754 },
        { src: "/portfolio/page-16-sosyal.png", alt: "Instagram posts", w: 1240, h: 1754 },
        { src: "/portfolio/page-17-sosyal.png", alt: "Instagram posts", w: 1240, h: 1754 },
        { src: "/portfolio/page-18-sosyal.png", alt: "Instagram posts", w: 1240, h: 1754 },
        { src: "/portfolio/page-19-sosyal.png", alt: "Instagram posts", w: 1240, h: 1754 },
        { src: "/portfolio/page-20-sosyal.png", alt: "Instagram posts", w: 1240, h: 1754 },
        { src: "/portfolio/page-21-sosyal.png", alt: "Instagram posts", w: 1240, h: 1754 },
        { src: "/portfolio/page-22-sosyal.png", alt: "Instagram carousel", w: 1240, h: 1754 },
        { src: "/portfolio/page-25-sosyal.png", alt: "Instagram carousel", w: 1240, h: 1754 },
        { src: "/portfolio/page-26-sosyal.png", alt: "Instagram posts", w: 1240, h: 1754 },
        { src: "/portfolio/page-27-sosyal.png", alt: "Emmy-themed logo treatment", caption: "Emmy special — page logo", w: 1240, h: 1754 },
        { src: "/portfolio/page-28-sosyal.png", alt: "YouTube channel cover art", caption: "YouTube cover art", w: 1240, h: 1754 },
        { src: "/portfolio/page-29-sosyal.png", alt: "YouTube channel cover art", caption: "YouTube cover art", w: 1240, h: 1754 },
      ],
    },
    {
      id: "tshirt",
      title: "T-shirt Design",
      intro: "Approved t-shirt designs from the Arel University internship.",
      items: [
        { src: "/portfolio/page-30-tshirt.png", alt: "T-shirt designs", w: 1240, h: 1754 },
      ],
    },
  ];

export default function DesignsPage() {
  return (
    <Shell>
      <div className="py-10 sm:py-14 md:py-16">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">
            Designs
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Twelve years of{" "}
            <span className="marker marker--pink anim-wiggle">making</span>{" "}
            things
            <br className="hidden sm:block" /> people{" "}
            <span className="marker marker--pink anim-wiggle">remember</span>
          </h2>
        </header>

        <nav className="mb-10 sm:mb-12 flex flex-wrap gap-2 border-y border-ink/10 py-4 text-xs sm:text-sm">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-3 py-1 border border-ink/15 hover:border-blue hover:bg-blue hover:text-white transition-colors"
            >
              {s.title}
            </a>
          ))}
        </nav>

        <div className="space-y-16 sm:space-y-20">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <div className="mb-6 flex flex-col gap-2 border-b border-ink/15 pb-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    {section.title}
                  </h3>
                  {section.intro && (
                    <p className="mt-1 text-sm sm:text-base text-ink/70 max-w-2xl">
                      {section.intro}
                    </p>
                  )}
                </div>
                <span className="font-mono text-[11px] sm:text-xs text-ink/40">
                  {String(section.items.length).padStart(2, "0")} pieces
                </span>
              </div>

              <ul className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
                {section.items.map((item) => (
                  <li key={item.src} className="group">
                    <div className="relative overflow-hidden border border-ink/15 bg-surface">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={item.w}
                        height={item.h}
                        className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                        sizes="(min-width: 768px) 33vw, 100vw"
                      />
                    </div>
                    {item.caption && (
                      <p className="mt-2 text-sm text-ink/70">{item.caption}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Shell>
  );
}
