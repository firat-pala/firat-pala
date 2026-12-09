import Shell from "../_components/shell";
import { contact, socials } from "../_components/contact";
import { pageMeta, type Lang } from "../_i18n";

type Job = { role: string; org: string; bullets: string[] };
type Edu = { year: string; school: string; detail: string };

const copy = {
  tr: {
    title: "Hakkımda — Fırat Pala",
    description: "Fırat Pala — 2D illüstratör, karakter tasarımcısı; grafik, motion ve UI tasarımcı.",
    eyebrow: "Hakkımda",
    // Heading: the marked word, then the rest on two lines.
    mark: "Kalem",
    line1: ", piksel",
    line2: "ve hikâye",
    intro:
      "2D illüstratör ve karakter tasarımcısıyım; grafik, motion ve UI tasarımı da yapıyorum. Afiş, banner, albüm kapağı, arayüz, broşür, kartvizit ve logo tasarlıyorum. Çalışmalarım tasarım yarışmalarında birincilik aldı.",
    sections: {
      make: "Neler yapıyorum",
      social: "Sosyal medya",
      experience: "Deneyim",
      education: "Eğitim",
      skills: "Yetenekler",
      tools: "Araçlar",
      awards: "Ödüller",
      languages: "Diller",
      contact: "İletişim",
    },
    make:
      "Akılda kalan karakterler tasarlıyor, hikâye yazıp evrenler kuruyor, 2D animasyon yapıyor ve video kurguluyorum. Kurguladığım videoların bir kısmı milyonlarca kez izlendi.",
    social: [
      "Bir sosyal medya sayfasını 30 bin takipçiye ulaştırdım.",
      "İçeriklerim milyonlarca takipçisi olan sayfalarda paylaşıldı.",
      "Birçok gönderim ve videom milyonlarca kez görüntülendi.",
    ],
    sinePalace: [
      "",
      " sinema kanalının logosunu, kapak görsellerini, sosyal medya gönderilerini, uzun ve kısa videolarını üretiyorum.",
    ],
    jobs: [
      {
        role: "Grafik Tasarım Stajyeri",
        org: "İstanbul Arel Üniversitesi — Kurumsal İletişim Ofisi",
        bullets: [
          "Sosyal medya gönderileri, broşür, logo, tişört, afiş, faaliyet raporu, yıllık ve yönlendirme tabelaları tasarladım.",
          "Yaratıcı bir ekibin içinde, ortak projelerde çalıştım.",
          "Staj bittikten sonra da ofisin projelerine katkı vermeye devam ettim.",
        ],
      },
      {
        role: "Serbest Tasarımcı",
        org: "Bağımsız · Bionluk (5★)",
        bullets: [
          "Müşteriler için illüstrasyon, karakter ve grafik tasarım işleri hazırlıyorum.",
          "Brief, müşteri iletişimi ve revizyon süreçlerini baştan sona yürütüyorum.",
        ],
      },
      {
        role: "Sinema İçerik Üreticisi",
        org: "SinePalace — Sosyal Medya",
        bullets: [
          "Özel galalara ve basın gösterimlerine düzenli olarak davet ediliyorum: UIP Türkiye, TME Films, Disney Studios Türkiye, Paribu Cineverse.",
        ],
      },
    ] as Job[],
    education: [
      { year: "2021 – 2025", school: "İstanbul Arel Üniversitesi", detail: "Güzel Sanatlar Fakültesi — Çizgi Film ve Animasyon" },
      { year: "2016 – 2020", school: "Beylikdüzü Mesleki ve Teknik Anadolu Lisesi", detail: "Halkla İlişkiler ve Organizasyon" },
    ] as Edu[],
    skills: [
      "Grafik Tasarım",
      "2D İllüstrasyon",
      "2D Karakter Tasarımı",
      "2D Animasyon",
      "Video Kurgu",
      "Motion Graphics",
      "Sosyal Medya İçeriği",
    ],
    awards: [
      ["2019", "İki grafik tasarım yarışmasında birincilik"],
      ["2019", "Lise logo tasarım yarışmasında birincilik"],
      ["2021", "İstanbul Arel Üniversitesi sanat yarışmasında birincilik"],
      ["2022", "EESTEC LC Istanbul aylık dergi yarışmasında birincilik"],
    ],
    languages: [
      ["Türkçe", "Ana dil"],
      ["İngilizce", "C1"],
      ["Japonca", "A1"],
    ],
    email: "E-posta",
    location: "Konum",
  },
  en: {
    title: "About — Fırat Pala",
    description: "Fırat Pala — 2D illustrator and character designer; graphic, motion and UI designer.",
    eyebrow: "About",
    mark: "Pen",
    line1: ", pixel",
    line2: "and story",
    intro:
      "I'm a 2D illustrator and character designer, and I also work in graphic, motion and UI design. I design posters, banners, album covers, interfaces, flyers, business cards and logos. My work has won first place in design competitions.",
    sections: {
      make: "What I make",
      social: "Social media",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      tools: "Tools",
      awards: "Awards",
      languages: "Languages",
      contact: "Contact",
    },
    make:
      "I design memorable characters, write stories and build universes, animate in 2D and edit videos. Some of the videos I've edited have been watched millions of times.",
    social: [
      "Grew a social media page to 30K followers.",
      "My content has been shared by pages with millions of followers.",
      "Many of my posts and videos have reached millions of views.",
    ],
    sinePalace: [
      "I make the logo, thumbnails, social posts and long and short-form videos for the cinema channel ",
      ".",
    ],
    jobs: [
      {
        role: "Graphic Design Intern",
        org: "İstanbul Arel University — Corporate Communications Office",
        bullets: [
          "Designed social media posts, flyers, logos, t-shirts, posters, annual reports, yearbooks and wayfinding signage.",
          "Worked on shared projects inside a creative team.",
          "Kept contributing to the office's projects after the internship ended.",
        ],
      },
      {
        role: "Freelance Designer",
        org: "Independent · Bionluk (5★)",
        bullets: [
          "Illustration, character and graphic design work for clients.",
          "Running briefs, client communication and revisions end to end.",
        ],
      },
      {
        role: "Cinema Content Creator",
        org: "SinePalace — Social Media",
        bullets: [
          "Regularly invited to exclusive premieres and press screenings: UIP Türkiye, TME Films, Disney Studios Türkiye, Paribu Cineverse.",
        ],
      },
    ] as Job[],
    education: [
      { year: "2021 – 2025", school: "İstanbul Arel University", detail: "Faculty of Fine Arts — Animation and Cartoon" },
      { year: "2016 – 2020", school: "Beylikdüzü Vocational and Technical Anatolian High School", detail: "Public Relations and Organization" },
    ] as Edu[],
    skills: [
      "Graphic Design",
      "2D Illustration",
      "2D Character Design",
      "2D Animation",
      "Video Editing",
      "Motion Graphics",
      "Social Media Content",
    ],
    awards: [
      ["2019", "First place in two graphic design competitions"],
      ["2019", "First place in a high school logo design competition"],
      ["2021", "First place in the İstanbul Arel University art competition"],
      ["2022", "First place in the EESTEC LC Istanbul monthly magazine competition"],
    ],
    languages: [
      ["Turkish", "Native"],
      ["English", "C1"],
      ["Japanese", "A1"],
    ],
    email: "Email",
    location: "Location",
  },
};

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

export const aboutMeta = (lang: Lang) => pageMeta(lang, "/about", copy[lang].title, copy[lang].description);

export default function AboutPage({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <Shell>
      <article className="py-10 sm:py-14 md:py-16">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="mark mark--pink">{t.mark}</span>
            {t.line1}
            <br /> {t.line2}
          </h2>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted leading-relaxed">{t.intro}</p>
        </header>

        <Section title={t.sections.make}>
          <p>{t.make}</p>
        </Section>

        <Section title={t.sections.social}>
          <ul className="space-y-2">
            {t.social.map((line) => (
              <li key={line}>· {line}</li>
            ))}
            <li>
              · {t.sinePalace[0]}
              <strong>SinePalace</strong>
              {t.sinePalace[1]}
            </li>
          </ul>
        </Section>

        <Section title={t.sections.experience}>
          <div className="space-y-6">
            {t.jobs.map((job) => (
              <Job key={job.role} {...job} />
            ))}
          </div>
        </Section>

        <Section title={t.sections.education}>
          <div className="space-y-4">
            {t.education.map((edu) => (
              <Edu key={edu.school} {...edu} />
            ))}
          </div>
        </Section>

        <Section title={t.sections.skills}>
          <Tags items={t.skills} />
        </Section>

        <Section title={t.sections.tools}>
          <Tags items={tools} muted />
        </Section>

        <Section title={t.sections.awards}>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {t.awards.map(([year, text]) => (
              <li key={text} className="flex flex-col gap-1 sm:flex-row sm:gap-6 py-3">
                <span className="font-mono text-sm text-red sm:w-14 shrink-0">{year}</span>
                <span className="text-ink">{text}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t.sections.languages}>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {t.languages.map(([name, level]) => (
              <li key={name} className="flex items-baseline gap-2">
                <span className="font-semibold">{name}</span>
                <span className="text-sm text-muted">— {level}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t.sections.contact}>
          <ul className="space-y-2 text-ink">
            <ContactRow label={t.email}>
              <a
                className="underline decoration-yellow decoration-4 underline-offset-4 hover:text-red break-all"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
            </ContactRow>
            <ContactRow label={t.location}>{contact.location[lang]}</ContactRow>
            {socials.map((s) => (
              <ContactRow key={s.href} label={s.label.split(" · ")[0]}>
                <a
                  className="underline decoration-yellow decoration-4 underline-offset-4 hover:text-red"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label.split(" · ")[1] ?? s.href.replace("https://", "")}
                </a>
              </ContactRow>
            ))}
          </ul>
        </Section>
      </article>
    </Shell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 sm:mt-12">
      <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.3em] text-muted mb-4">{title}</h3>
      <div className="text-ink leading-relaxed">{children}</div>
    </section>
  );
}

function Job({ role, org, bullets }: Job) {
  return (
    <div className="border-l-2 border-blue pl-4 sm:pl-5">
      <h4 className="text-lg font-bold text-ink">{role}</h4>
      <p className="text-sm text-muted">{org}</p>
      <ul className="mt-3 space-y-1.5 text-ink">
        {bullets.map((b) => (
          <li key={b}>· {b}</li>
        ))}
      </ul>
    </div>
  );
}

function Edu({ year, school, detail }: Edu) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-6">
      <span className="font-mono text-sm text-red sm:w-32 shrink-0">{year}</span>
      <div>
        <p className="font-semibold">{school}</p>
        <p className="text-muted text-sm">{detail}</p>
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
          className={muted ? "border border-ink/15 px-3 py-1 text-sm text-muted" : "bg-ink text-paper px-3 py-1 text-sm"}
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

function ContactRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
      <span className="font-mono text-[11px] uppercase tracking-widest text-muted sm:w-24 shrink-0">{label}</span>
      <span>{children}</span>
    </li>
  );
}
