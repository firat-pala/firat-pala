import Image from "next/image";
import Shell from "../_components/shell";
import { pageMeta, type Lang, type Text } from "../_i18n";

const copy = {
  tr: {
    title: "Tasarımlar — Fırat Pala",
    description:
      "Fırat Pala'nın logo, afiş, broşür, albüm kapağı, sosyal medya ve kaydırmalı gönderi tasarımları.",
    eyebrow: "Tasarımlar",
    before: "Akılda",
    mark: "kalan",
    after: "işler",
    sections: "Bölümler",
    count: "iş",
  },
  en: {
    title: "Designs — Fırat Pala",
    description:
      "Fırat Pala's logo, poster, flyer, album cover, social media and carousel designs.",
    eyebrow: "Designs",
    before: "Work that",
    mark: "sticks",
    after: "",
    sections: "Sections",
    count: "works",
  },
};

export const designsMeta = (lang: Lang) => pageMeta(lang, "/designs", copy[lang].title, copy[lang].description);

type Item = { src: string; alt: Text; caption?: Text; w: number; h: number };

type Section = {
  id: string;
  title: Text;
  intro?: Text;
  /** Grid columns; landscape portfolio pages read best full width, single posts at 3–4. */
  grid?: string;
  items: Item[];
};

/** Same text in both languages: titles, names and captions that are proper nouns. */
const same = (s: string): Text => ({ tr: s, en: s });

// Portfolio pages are landscape 16:9 spreads exported from the PDF portfolio.
const page = (n: string, kind: string, alt: Text, caption?: Text): Item => ({
  src: `/portfolio/page-${n}-${kind}.webp`,
  alt,
  caption,
  w: 2400,
  h: 1350,
});
const post = (src: string, alt: Text, caption?: Text): Item => ({ src, alt, caption, w: 1080, h: 1350 });

const GRID_1 = "grid-cols-1";
const GRID_3 = "grid-cols-2 md:grid-cols-3";
const GRID_4 = "grid-cols-2 md:grid-cols-4";

const CONCEPT_NOTE: Text = {
  tr: "Kişisel konsept çalışma; üzerindeki stüdyo ve platform logoları tasarımın parçasıdır, resmi bir iş değildir.",
  en: "Personal concept work; the studio and platform logos on it are part of the design, not an official commission.",
};
const withNote = (caption: Text): Text => ({
  tr: `${caption.tr} ${CONCEPT_NOTE.tr}`,
  en: `${caption.en} ${CONCEPT_NOTE.en}`,
});

const instagram: Text = { tr: "SinePalace — Instagram", en: "SinePalace — Instagram" };
const youtube: Text = { tr: "YouTube kapak görselleri", en: "YouTube thumbnails" };

const sections: Section[] = [
  {
    id: "cinemention",
    title: same("CineMention"),
    intro: {
      tr: "CineMention uygulaması ve CinePersona özelliği için lansman kampanyası görselleri.",
      en: "Launch campaign visuals for the CineMention app and its CinePersona feature.",
    },
    grid: GRID_4,
    items: [
      post(
        "/media/designs/cinemention/film-geceleri.webp",
        {
          tr: "CinePersona ile film geceleri düzenle — sinema koltuklarında patlamış mısır yiyen 3D karakterler",
          en: "Host movie nights with CinePersona — 3D characters eating popcorn in cinema seats",
        },
        { tr: "Film geceleri", en: "Movie nights" },
      ),
      post(
        "/media/designs/cinemention/kuluplere-katil.webp",
        {
          tr: "Kulüplere katıl, izlediğin filmler hakkında görüş bildir — kalabalığa koşan 3D karakter",
          en: "Join clubs and share your take on the films you watch — a 3D character running into a crowd",
        },
        { tr: "Kulüplere katıl", en: "Join clubs" },
      ),
      post(
        "/media/designs/cinemention/sinefillerle-kaynas.webp",
        {
          tr: "Senin gibi sinefillerle kaynaş — tokuşan iki yumruk",
          en: "Connect with cinephiles like you — two fists bumping",
        },
        { tr: "Sinefillerle kaynaş", en: "Meet fellow cinephiles" },
      ),
      post(
        "/media/designs/cinemention/tam-senlik-film-bul.webp",
        { tr: "Tam senlik film bul — patlamış mısır kovası", en: "Find the film that's just right for you — a popcorn bucket" },
        { tr: "Tam senlik film bul", en: "Find your film" },
      ),
    ],
  },
  {
    id: "logos",
    title: { tr: "Logolar", en: "Logos" },
    intro: {
      tr: "Sinema, oyun, spor ve küçük işletmeler için kurumsal kimlik çalışmaları.",
      en: "Brand identity work for cinema, gaming, sports and small businesses.",
    },
    items: [
      page(
        "07",
        "logo",
        { tr: "SinePalace logo çalışmaları — SP harfleri ve klaket", en: "SinePalace logo studies — SP letters and a clapperboard" },
        { tr: "SinePalace — sinema kanalı", en: "SinePalace — cinema channel" },
      ),
      page(
        "08",
        "logo",
        { tr: "Zambak Oto Yıkama & Garaj logo varyasyonları", en: "Zambak Car Wash & Garage logo variations" },
        { tr: "Zambak Oto Yıkama", en: "Zambak Car Wash" },
      ),
      page("09", "logo", { tr: "Merter Basketbol takım logosu", en: "Merter Basketball team logo" }, { tr: "Merter Basketbol", en: "Merter Basketball" }),
      page("10", "logo", { tr: "GamePalace oyun kanalı logosu", en: "GamePalace gaming channel logo" }, same("GamePalace")),
      page("11", "logo", { tr: "TIGER1 Studios logo varyasyonları", en: "TIGER1 Studios logo variations" }, same("TIGER1 Studios")),
    ],
  },
  {
    id: "posters",
    title: { tr: "Afişler", en: "Posters" },
    intro: {
      tr: "Afiş tasarımı: konsept, tipografi ve kompozisyon.",
      en: "Poster design: concept, typography and composition.",
    },
    items: [
      page(
        "03",
        "poster",
        {
          tr: "Polly: The Days of Thunder afişleri — siluet karakter, karakter yüzleri ve Likhophemos",
          en: "Polly: The Days of Thunder posters — silhouette character, character faces and Likhophemos",
        },
        withNote({ tr: "Polly — kendi animasyon dizim için afişler.", en: "Polly — posters for my own animated series." }),
      ),
      page(
        "04",
        "poster",
        {
          tr: "inFAMOUS 2 hayran afişi, Dayakçıbaşı bitirme projesi afişi ve Jaws parodisi ZIZ afişi",
          en: "inFAMOUS 2 fan poster, Dayakçıbaşı graduation project poster and ZIZ, a Jaws parody poster",
        },
        {
          tr: "inFAMOUS 2 (kişisel konsept, Sony logoları tasarımın parçasıdır) · Dayakçıbaşı — Arel Üniversitesi bitirme projesi · ZIZ",
          en: "inFAMOUS 2 (personal concept, the Sony logos are part of the design) · Dayakçıbaşı — Arel University graduation project · ZIZ",
        },
      ),
    ],
  },
  {
    id: "brochures",
    title: { tr: "Broşür ve Mockup", en: "Flyers and Mockups" },
    intro: {
      tr: "PharmaBoost için bilgilendirici broşür ve mockup çalışmaları.",
      en: "Informational flyers and mockups for PharmaBoost.",
    },
    items: [
      page("05", "brosur", { tr: "PharmaBoost Krill Oil ve Multivitamin broşürleri", en: "PharmaBoost Krill Oil and Multivitamin flyers" }, same("PharmaBoost")),
      page("06", "brosur", { tr: "PharmaBoost Omega 3 broşürü ve kutu mockup'ı", en: "PharmaBoost Omega 3 flyer and box mockup" }, same("PharmaBoost")),
    ],
  },
  {
    id: "albums",
    title: { tr: "Albüm Kapakları", en: "Album Covers" },
    intro: {
      tr: "Polly animasyon dizisinin müzikleri için Spotify albüm kapakları.",
      en: "Spotify album covers for the music of the Polly animated series.",
    },
    items: [
      page(
        "12",
        "album",
        {
          tr: "Polly albüm kapakları — Ravenhead Stranger, Let There Be Light, Dean on the Highway, Cole's Bogus Journey",
          en: "Polly album covers — Ravenhead Stranger, Let There Be Light, Dean on the Highway, Cole's Bogus Journey",
        },
        withNote({ tr: "Albüm kapakları.", en: "Album covers." }),
      ),
    ],
  },
  {
    id: "ui-presentations",
    title: { tr: "Arayüz ve Sunum", en: "Interface and Presentation" },
    intro: {
      tr: "Oyun arayüzü tasarımı ve Kedi Çizmeli: Son Dilek için tanıtım sunumu.",
      en: "Game interface design and a promotional deck for Puss in Boots: The Last Wish.",
    },
    items: [
      page("13", "design", { tr: "Oyun karakter seçim ekranı arayüzü", en: "Game character select screen interface" }, { tr: "Oyun arayüzü", en: "Game interface" }),
      page(
        "14",
        "dergi",
        { tr: "Kedi Çizmeli: Son Dilek tanıtım sunumu sayfaları", en: "Puss in Boots: The Last Wish promotional deck pages" },
        { tr: "Kedi Çizmeli: Son Dilek — tanıtım sunumu", en: "Puss in Boots: The Last Wish — promotional deck" },
      ),
    ],
  },
  {
    id: "must-watch",
    title: { tr: "Gözden Kaçırdıysan İzlemelisin", en: "Must-Watch If You Missed It" },
    intro: {
      tr: "SinePalace için hazırladığım film ve dizi öneri serisi.",
      en: "A film and series recommendation series I made for SinePalace.",
    },
    grid: GRID_4,
    items: [
      post("/media/designs/gozden-kacirdiysan/pluribus.webp", { tr: "Pluribus öneri gönderisi", en: "Pluribus recommendation post" }, same("Pluribus")),
      post("/media/designs/gozden-kacirdiysan/the-substance.webp", { tr: "The Substance öneri gönderisi", en: "The Substance recommendation post" }, same("The Substance")),
      post("/media/designs/gozden-kacirdiysan/disturbia.webp", { tr: "Disturbia öneri gönderisi", en: "Disturbia recommendation post" }, same("Disturbia")),
      post("/media/designs/gozden-kacirdiysan/yes-man.webp", { tr: "Yes Man öneri gönderisi", en: "Yes Man recommendation post" }, same("Yes Man")),
      post(
        "/media/designs/gozden-kacirdiysan/yalanci-yalanci.webp",
        { tr: "Yalancı Yalancı öneri gönderisi", en: "Liar Liar recommendation post" },
        { tr: "Yalancı Yalancı", en: "Liar Liar" },
      ),
      post(
        "/media/designs/gozden-kacirdiysan/its-always-sunny.webp",
        { tr: "It's Always Sunny in Philadelphia öneri gönderisi", en: "It's Always Sunny in Philadelphia recommendation post" },
        same("It's Always Sunny in Philadelphia"),
      ),
      post(
        "/media/designs/gozden-kacirdiysan/kiss-kiss-bang-bang.webp",
        { tr: "Kiss Kiss Bang Bang öneri gönderisi", en: "Kiss Kiss Bang Bang recommendation post" },
        same("Kiss Kiss Bang Bang"),
      ),
      post("/media/designs/gozden-kacirdiysan/chuck.webp", { tr: "Chuck öneri gönderisi", en: "Chuck recommendation post" }, same("Chuck")),
    ],
  },
  {
    id: "carousels",
    title: { tr: "Kaydırmalı Gönderiler", en: "Carousels" },
    intro: {
      tr: "SinePalace için kostüm ve film analizi carousel'ları.",
      en: "Costume and film analysis carousels for SinePalace.",
    },
    grid: GRID_4,
    items: [
      ...[1, 2, 3, 4].map((n) =>
        post(
          `/media/designs/carousel/vought-rising-0${n}.webp`,
          { tr: `Vought Rising kostüm analizi — ${n}. slayt`, en: `Vought Rising costume analysis — slide ${n}` },
          n === 1 ? { tr: "Vought Rising — kostüm analizi", en: "Vought Rising — costume analysis" } : undefined,
        ),
      ),
      ...[1, 2, 3, 4].map((n) =>
        post(
          `/media/designs/carousel/weapons-0${n}.webp`,
          { tr: `Weapons film analizi — ${n}. slayt`, en: `Weapons film analysis — slide ${n}` },
          n === 1 ? { tr: "Weapons — film analizi", en: "Weapons — film analysis" } : undefined,
        ),
      ),
    ],
  },
  {
    id: "news-posts",
    title: { tr: "Haber Gönderileri", en: "News Posts" },
    intro: {
      tr: "SinePalace sayfası için son dönemde hazırladığım tekil gönderiler.",
      en: "Recent single posts I made for the SinePalace page.",
    },
    grid: GRID_3,
    items: [
      post("/media/designs/instagram/supergirl.webp", {
        tr: "Supergirl fragmanı yarın — duyuru gönderisi",
        en: "Supergirl trailer tomorrow — announcement post",
      }),
      post("/media/designs/instagram/walt-disney.webp", {
        tr: "102 yıl önce bugün Walt Disney Studios kuruldu — Mickey Mouse gönderisi",
        en: "Walt Disney Studios was founded 102 years ago today — Mickey Mouse post",
      }),
      post("/media/designs/instagram/freddy.webp", {
        tr: "Freddy Krueger seri boyunca 79 kişiyi paketledi — gönderi",
        en: "Freddy Krueger took out 79 people across the series — post",
      }),
      post("/media/designs/instagram/sinema-bileti-80tl.webp", {
        tr: "1500 salonda tüm sinema biletleri 80 TL — duyuru gönderisi",
        en: "Every cinema ticket at 1,500 screens for 80 TL — announcement post",
      }),
      post("/media/designs/instagram/walter-white.webp", {
        tr: "Walter White dizi boyunca 300 kişinin ölümüne sebep oldu — gönderi",
        en: "Walter White caused 300 deaths over the series — post",
      }),
    ],
  },
  {
    id: "social",
    title: { tr: "Sosyal Medya", en: "Social Media" },
    intro: {
      tr: "Staj ve SinePalace için Instagram gönderileri, Emmy özel çalışmaları ve YouTube kapak görselleri.",
      en: "Instagram posts for my internship and SinePalace, Emmy specials and YouTube thumbnails.",
    },
    items: [
      page(
        "15",
        "sosyal",
        {
          tr: "Arel PDR için teknoloji bağımlılığı, psikolojik sağlamlık, empati ve aşırı düşünme gönderileri",
          en: "Posts on technology addiction, resilience, empathy and overthinking for Arel's counselling unit",
        },
        { tr: "Staj — Arel PDR Instagram gönderileri", en: "Internship — Arel counselling unit Instagram posts" },
      ),
      page(
        "16",
        "sosyal",
        {
          tr: "SinePalace gönderileri — Tobey Maguire, Scooby-Doo dizisi, Bir Zamanlar Hollywood'da",
          en: "SinePalace posts — Tobey Maguire, the Scooby-Doo series, Once Upon a Time in Hollywood",
        },
        instagram,
      ),
      page(
        "17",
        "sosyal",
        {
          tr: "SinePalace gönderileri — Supernatural, The Batman 2'de Robin, Kobe Bryant filmi",
          en: "SinePalace posts — Supernatural, Robin in The Batman 2, the Kobe Bryant film",
        },
        instagram,
      ),
      page(
        "18",
        "sosyal",
        {
          tr: "SinePalace gönderileri — Terminator, Dexter: Original Sin, Chadwick Boseman",
          en: "SinePalace posts — Terminator, Dexter: Original Sin, Chadwick Boseman",
        },
        instagram,
      ),
      page(
        "19",
        "sosyal",
        {
          tr: "SinePalace gönderileri — Buz Devri, Fallout 2. sezon, Dexter: Resurrection",
          en: "SinePalace posts — Ice Age, Fallout season 2, Dexter: Resurrection",
        },
        instagram,
      ),
      page(
        "20",
        "sosyal",
        {
          tr: "SinePalace gönderileri — Jimmy Kimmel, The Witcher, Harley Quinn",
          en: "SinePalace posts — Jimmy Kimmel, The Witcher, Harley Quinn",
        },
        instagram,
      ),
      page(
        "21",
        "sosyal",
        { tr: "SinePalace gönderileri — Scott Pilgrim'in 15. yılı", en: "SinePalace posts — Scott Pilgrim at 15" },
        instagram,
      ),
      page(
        "25",
        "sosyal",
        { tr: "2025 Emmy Ödülleri kazananları carousel'ı", en: "2025 Emmy Awards winners carousel" },
        { tr: "Emmy 2025 — carousel", en: "Emmy 2025 — carousel" },
      ),
      page(
        "26",
        "sosyal",
        {
          tr: "2025 Emmy Ödülleri gönderileri — The Studio ve Britt Lower",
          en: "2025 Emmy Awards posts — The Studio and Britt Lower",
        },
        { tr: "Emmy 2025 — gönderiler", en: "Emmy 2025 — posts" },
      ),
      page(
        "27",
        "sosyal",
        { tr: "Emmy temalı altın SinePalace logosu", en: "Gold, Emmy-themed SinePalace logo" },
        { tr: "Emmy özel — sayfa logosu", en: "Emmy special — page logo" },
      ),
      page("28", "sosyal", { tr: "YouTube video kapak görselleri", en: "YouTube video thumbnails" }, youtube),
      page(
        "29",
        "sosyal",
        {
          tr: "YouTube video kapak görselleri — Dexter, Shadow, Örümcek Adam, Süperman",
          en: "YouTube video thumbnails — Dexter, Shadow, Spider-Man, Superman",
        },
        youtube,
      ),
    ],
  },
  {
    id: "tshirt",
    title: { tr: "Tişört Tasarımı", en: "T-shirt Design" },
    intro: {
      tr: "Arel Üniversitesi stajında onaylanıp basılan tişört tasarımları.",
      en: "T-shirt designs approved and printed during my Arel University internship.",
    },
    items: [
      page(
        "30",
        "tshirt",
        { tr: "Arel Üniversitesi tişört tasarımları", en: "Arel University t-shirt designs" },
        { tr: "Arel Üniversitesi", en: "Arel University" },
      ),
    ],
  },
];

export default function DesignsPage({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <Shell>
      <div className="py-10 sm:py-14 md:py-16">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            {t.before} <span className="mark mark--pink">{t.mark}</span>
            {t.after && ` ${t.after}`}
          </h2>
        </header>

        <nav
          aria-label={t.sections}
          className="mb-10 sm:mb-12 flex flex-wrap gap-2 border-y border-ink/10 py-4 text-xs sm:text-sm"
        >
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-3 py-1 border border-ink/15 hover:border-blue hover:bg-blue hover:text-white transition-colors"
            >
              {s.title[lang]}
            </a>
          ))}
        </nav>

        <div className="space-y-16 sm:space-y-20">
          {sections.map((section) => {
            const grid = section.grid ?? GRID_1;
            return (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <div className="mb-6 flex flex-col gap-2 border-b border-ink/15 pb-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{section.title[lang]}</h3>
                    {section.intro && (
                      <p className="mt-1 text-sm sm:text-base text-muted max-w-2xl">{section.intro[lang]}</p>
                    )}
                  </div>
                  <span className="font-mono text-[11px] sm:text-xs text-muted">
                    {String(section.items.length).padStart(2, "0")} {t.count}
                  </span>
                </div>

                <ul className={`grid gap-4 sm:gap-6 ${grid}`}>
                  {section.items.map((item) => (
                    <li key={item.src} className="group">
                      <div className="relative overflow-hidden border border-ink/15">
                        <Image
                          src={item.src}
                          alt={item.alt[lang]}
                          width={item.w}
                          height={item.h}
                          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                          sizes={grid === GRID_1 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 20vw, 50vw"}
                        />
                      </div>
                      {item.caption && <p className="mt-2 text-sm text-muted">{item.caption[lang]}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}
