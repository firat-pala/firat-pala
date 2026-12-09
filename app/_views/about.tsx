import PageHero from "../_components/page-hero";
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
    <>
      <PageHero eyebrow={t.eyebrow} lead={t.intro}>
        <span className="mark mark--pink">{t.mark}</span>
        {t.line1}
        <br /> {t.line2}
      </PageHero>

      <article className="page page--narrow pb-[clamp(104px,7vw,140px)]">
        <Row title={t.sections.make}>
          <p className="text-[clamp(17px,1.25vw,21px)] leading-relaxed">{t.make}</p>
        </Row>

        <Row title={t.sections.social}>
          <ul className="space-y-3">
            {t.social.map((line) => (
              <Bullet key={line}>{line}</Bullet>
            ))}
            <Bullet>
              {t.sinePalace[0]}
              <strong>SinePalace</strong>
              {t.sinePalace[1]}
            </Bullet>
          </ul>
        </Row>

        <Row title={t.sections.experience}>
          <div className="space-y-8">
            {t.jobs.map((job) => (
              <Job key={job.role} {...job} />
            ))}
          </div>
        </Row>

        <Row title={t.sections.education}>
          <div className="space-y-5">
            {t.education.map((edu) => (
              <Edu key={edu.school} {...edu} />
            ))}
          </div>
        </Row>

        <Row title={t.sections.skills}>
          <Chips items={t.skills} ink />
        </Row>

        <Row title={t.sections.tools}>
          <Chips items={tools} />
        </Row>

        <Row title={t.sections.awards}>
          <ul className="space-y-4">
            {t.awards.map(([year, text]) => (
              <li key={text} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="shrink-0 text-2xl font-black tracking-tight text-red sm:w-20">{year}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </Row>

        <Row title={t.sections.languages}>
          <ul className="flex flex-wrap gap-x-10 gap-y-3">
            {t.languages.map(([name, level]) => (
              <li key={name} className="flex items-baseline gap-2">
                <span className="text-lg font-bold">{name}</span>
                <span className="font-mono text-sm text-muted">{level}</span>
              </li>
            ))}
          </ul>
        </Row>

        <Row title={t.sections.contact}>
          <ul className="space-y-3">
            <ContactRow label={t.email}>
              <a className="link-underline break-all font-medium" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </ContactRow>
            <ContactRow label={t.location}>{contact.location[lang]}</ContactRow>
            {socials.map((s) => (
              <ContactRow key={s.href} label={s.label.split(" · ")[0]}>
                <a className="link-underline font-medium" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label.split(" · ")[1] ?? s.href.replace("https://", "")}
                </a>
              </ContactRow>
            ))}
          </ul>
        </Row>
      </article>
    </>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="about-row">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden className="font-black text-red">·</span>
      <span>{children}</span>
    </li>
  );
}

function Job({ role, org, bullets }: Job) {
  return (
    <div className="border-l-4 border-blue pl-5">
      <h3 className="text-xl font-extrabold tracking-tight">{role}</h3>
      <p className="mt-1 font-mono text-xs uppercase tracking-[0.15em] text-muted">{org}</p>
      <ul className="mt-3 space-y-2">
        {bullets.map((b) => (
          <Bullet key={b}>{b}</Bullet>
        ))}
      </ul>
    </div>
  );
}

function Edu({ year, school, detail }: Edu) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
      <span className="shrink-0 font-mono text-sm text-red sm:w-32 sm:pt-1">{year}</span>
      <div>
        <p className="text-lg font-bold">{school}</p>
        <p className="text-sm text-muted">{detail}</p>
      </div>
    </div>
  );
}

function Chips({ items, ink = false }: { items: string[]; ink?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((s) => (
        <li key={s} className={`chip ${ink ? "chip--ink" : ""}`}>
          {s}
        </li>
      ))}
    </ul>
  );
}

function ContactRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
      <span className="shrink-0 font-mono text-[11px] uppercase tracking-widest text-muted sm:w-28">{label}</span>
      <span>{children}</span>
    </li>
  );
}
