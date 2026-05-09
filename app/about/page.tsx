import type { Metadata } from "next";
import Shell from "../_components/shell";

export const metadata: Metadata = {
  title: "About — Fırat Pala",
  description:
    "About Fırat Pala — 2D Illustrator, Graphic, Motion and UI Designer.",
};

const skills = [
  "Graphic Design",
  "2D Illustration",
  "2D Character Design",
  "2D Animation",
  "Video Editing",
  "Motion Graphics",
  "Social Media Content",
  "Creative Thinking",
];

const tools = [
  "Adobe Photoshop",
  "Illustrator",
  "After Effects",
  "Premiere Pro",
  "Character Animator",
  "Procreate",
  "Figma",
  "DaVinci Resolve",
  "Krita",
];

const wins = [
  ["2019", "1st Place — two Graphic Design competitions"],
  ["2019", "1st Place — high-school logo design"],
  ["2021", "1st Place — Istanbul Arel University art contest"],
  ["2022", "1st Place — EESTEC LC Istanbul monthly magazine"],
];

const languages = [
  ["English", "C1"],
  ["Turkish", "Native"],
  ["Japanese", "A1"],
];

export default function AboutPage() {
  return (
    <Shell>
      <article className="py-10 sm:py-14 md:py-16">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">
            About
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            A decade of{" "}
            <span className="marker marker--pink anim-wiggle">pens</span>,
            pixels
            <br /> and{" "}
            <span className="marker marker--pink anim-wiggle">storytelling</span>
            
          </h2>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-ink/75 leading-relaxed">
            I&apos;m a qualified 2D Illustrator and Character Designer — also
            a Graphic, Motion and UI Designer. I&apos;ve been creating visuals
            for over twelve years, designing posters, banners, album covers, UI
            interfaces, flyers, business cards, logos and award-winning
            projects.
          </p>
        </header>

        <Section title="The Tree of Art">
          <p>
            I&apos;ve been improving myself in every branch of visual art since
            the first time I picked up a pen — designing memorable characters,
            writing stories and building universes (a Blake Snyder fan),
            animating in 2D, and editing videos that have racked up millions of
            views.
          </p>
        </Section>

        <Section title="Social Media — 12 Years In">
          <ul className="space-y-2">
            <li>· Grew a social media page to 30K followers.</li>
            <li>· Content reshared by pages with millions of followers.</li>
            <li>· Multiple posts and videos hitting millions of views.</li>
            <li>
              · Producing the cinema channel <strong>SinePalace</strong> — logo,
              thumbnails, social posts, long & short-form videos.
            </li>
          </ul>
        </Section>

        <Section title="Professional Experience">
          <div className="space-y-6">
            <Job
              role="Graphic Design Intern"
              org="İstanbul Arel University — Corporate Communications Office"
              bullets={[
                "Designed social posts, flyers, logos, t-shirts, posters, annual reports, yearbooks, and signage.",
                "Shifted from solo work to fluid collaboration inside a creative team.",
                "Kept contributing to office projects after the internship ended.",
              ]}
            />
            <Job
              role="Freelance Designer — 10 Years"
              org="Independent · Bionluk (5★ rated)"
              bullets={[
                "Visually striking pieces and memorable, iconic characters.",
                "End-to-end client communication, briefs and revisions.",
                "Top rating on the most prestigious freelance platform in Türkiye.",
              ]}
            />
            <Job
              role="Cinema Influencer"
              org="SinePalace — Social Media"
              bullets={[
                "Regular invites to exclusive premieres and press screenings:",
                "UIP Türkiye · TME Films · Disney Studios Türkiye · Paribu Cineverse.",
              ]}
            />
          </div>
        </Section>

        <Section title="Education">
          <div className="space-y-4">
            <Edu
              year="2021 – 2025"
              school="İstanbul Arel Üniversitesi"
              detail="Faculty of Fine Arts — Animation & Cartoon"
            />
            <Edu
              year="2016 – 2020"
              school="Beylikdüzü Mesleki ve Teknik Anadolu Lisesi"
              detail="Public Relations & Organization"
            />
          </div>
        </Section>

        <Section title="Skills">
          <Tags items={skills} />
        </Section>

        <Section title="Tools">
          <Tags items={tools} muted />
        </Section>

        <Section title="A Habit of Winning">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {wins.map(([year, text]) => (
              <li
                key={text}
                className="flex flex-col gap-1 sm:flex-row sm:gap-6 py-3"
              >
                <span className="font-mono text-sm text-red sm:w-14 shrink-0">
                  {year}
                </span>
                <span className="text-ink/80">{text}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Languages">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {languages.map(([lang, level]) => (
              <li key={lang} className="flex items-baseline gap-2">
                <span className="font-semibold">{lang}</span>
                <span className="text-sm text-ink/60">— {level}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Contact">
          <ul className="space-y-2 text-ink/80">
            <ContactRow label="Email">
              <a
                className="underline decoration-yellow decoration-4 underline-offset-4 hover:text-red break-all"
                href="mailto:huseyinfiratpala@gmail.com"
              >
                huseyinfiratpala@gmail.com
              </a>
            </ContactRow>
            <ContactRow label="Phone">+90 553 428 70 93</ContactRow>
            <ContactRow label="Location">Beylikdüzü / Istanbul</ContactRow>
            <ContactRow label="Portfolio">
              <a
                className="underline decoration-yellow decoration-4 underline-offset-4 hover:text-red"
                href="https://amazangel.artstation.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                amazangel.artstation.com
              </a>
            </ContactRow>
            <ContactRow label="YouTube">firatflix · sinepalace</ContactRow>
          </ul>
        </Section>
      </article>
    </Shell>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10 sm:mt-12">
      <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.3em] text-ink/50 mb-4">
        {title}
      </h3>
      <div className="text-ink/80 leading-relaxed">{children}</div>
    </section>
  );
}

function Job({
  role,
  org,
  bullets,
}: {
  role: string;
  org: string;
  bullets: string[];
}) {
  return (
    <div className="border-l-2 border-blue pl-4 sm:pl-5">
      <h4 className="text-lg font-bold text-ink">{role}</h4>
      <p className="text-sm text-ink/60">{org}</p>
      <ul className="mt-3 space-y-1.5 text-ink/80">
        {bullets.map((b) => (
          <li key={b}>· {b}</li>
        ))}
      </ul>
    </div>
  );
}

function Edu({
  year,
  school,
  detail,
}: {
  year: string;
  school: string;
  detail: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-6">
      <span className="font-mono text-sm text-red sm:w-32 shrink-0">
        {year}
      </span>
      <div>
        <p className="font-semibold">{school}</p>
        <p className="text-ink/70 text-sm">{detail}</p>
      </div>
    </div>
  );
}

function Tags({ items, muted = false }: { items: string[]; muted?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li
          key={s}
          className={
            muted
              ? "border border-ink/15 px-3 py-1 text-sm text-ink/75"
              : "bg-ink text-paper px-3 py-1 text-sm"
          }
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

function ContactRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
      <span className="font-mono text-[11px] uppercase tracking-widest text-ink/50 sm:w-24 shrink-0">
        {label}
      </span>
      <span>{children}</span>
    </li>
  );
}
