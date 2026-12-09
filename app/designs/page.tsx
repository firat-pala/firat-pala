import type { Metadata } from "next";
import Image from "next/image";
import Shell from "../_components/shell";

export const metadata: Metadata = {
  title: "Tasarımlar — Fırat Pala",
  description:
    "Fırat Pala'nın logo, afiş, broşür, albüm kapağı, sosyal medya ve kaydırmalı gönderi tasarımları.",
};

type Item = { src: string; alt: string; caption?: string; w: number; h: number };

type Section = {
  id: string;
  title: string;
  intro?: string;
  /** Grid columns; landscape portfolio pages read best full width, single posts at 3–4. */
  grid?: string;
  items: Item[];
};

// Portfolio pages are landscape 16:9 spreads exported from the PDF portfolio.
const page = (n: string, kind: string, alt: string, caption?: string): Item => ({
  src: `/portfolio/page-${n}-${kind}.webp`,
  alt,
  caption,
  w: 2400,
  h: 1350,
});
const post = (src: string, alt: string, caption?: string): Item => ({
  src,
  alt,
  caption,
  w: 1080,
  h: 1350,
});

const GRID_1 = "grid-cols-1";
const GRID_3 = "grid-cols-2 md:grid-cols-3";
const GRID_4 = "grid-cols-2 md:grid-cols-4";

const CONCEPT_NOTE =
  "Kişisel konsept çalışma; üzerindeki stüdyo ve platform logoları tasarımın parçasıdır, resmi bir iş değildir.";

const sections: Section[] = [
  {
    id: "cinemention",
    title: "CineMention",
    intro: "CineMention uygulaması ve CinePersona özelliği için lansman kampanyası görselleri.",
    grid: GRID_4,
    items: [
      post("/media/designs/cinemention/film-geceleri.webp", "CinePersona ile film geceleri düzenle — sinema koltuklarında patlamış mısır yiyen 3D karakterler", "Film geceleri"),
      post("/media/designs/cinemention/kuluplere-katil.webp", "Kulüplere katıl, izlediğin filmler hakkında görüş bildir — kalabalığa koşan 3D karakter", "Kulüplere katıl"),
      post("/media/designs/cinemention/sinefillerle-kaynas.webp", "Senin gibi sinefillerle kaynaş — tokuşan iki yumruk", "Sinefillerle kaynaş"),
      post("/media/designs/cinemention/tam-senlik-film-bul.webp", "Tam senlik film bul — patlamış mısır kovası", "Tam senlik film bul"),
    ],
  },
  {
    id: "logos",
    title: "Logolar",
    intro: "Sinema, oyun, spor ve küçük işletmeler için kurumsal kimlik çalışmaları.",
    items: [
      page("07", "logo", "SinePalace logo çalışmaları — SP harfleri ve klaket", "SinePalace — sinema kanalı"),
      page("08", "logo", "Zambak Oto Yıkama & Garaj logo varyasyonları", "Zambak Oto Yıkama"),
      page("09", "logo", "Merter Basketbol takım logosu", "Merter Basketbol"),
      page("10", "logo", "GamePalace oyun kanalı logosu", "GamePalace"),
      page("11", "logo", "TIGER1 Studios logo varyasyonları", "TIGER1 Studios"),
    ],
  },
  {
    id: "posters",
    title: "Afişler",
    intro: "Afiş tasarımı: konsept, tipografi ve kompozisyon.",
    items: [
      page("03", "poster", "Polly: The Days of Thunder afişleri — siluet karakter, karakter yüzleri ve Likhophemos", `Polly — kendi animasyon dizim için afişler. ${CONCEPT_NOTE}`),
      page("04", "poster", "inFAMOUS 2 hayran afişi, Dayakçıbaşı bitirme projesi afişi ve Jaws parodisi ZIZ afişi", "inFAMOUS 2 (kişisel konsept, Sony logoları tasarımın parçasıdır) · Dayakçıbaşı — Arel Üniversitesi bitirme projesi · ZIZ"),
    ],
  },
  {
    id: "brochures",
    title: "Broşür ve Mockup",
    intro: "PharmaBoost için bilgilendirici broşür ve mockup çalışmaları.",
    items: [
      page("05", "brosur", "PharmaBoost Krill Oil ve Multivitamin broşürleri", "PharmaBoost"),
      page("06", "brosur", "PharmaBoost Omega 3 broşürü ve kutu mockup'ı", "PharmaBoost"),
    ],
  },
  {
    id: "albums",
    title: "Albüm Kapakları",
    intro: "Polly animasyon dizisinin müzikleri için Spotify albüm kapakları.",
    items: [
      page("12", "album", "Polly albüm kapakları — Ravenhead Stranger, Let There Be Light, Dean on the Highway, Cole's Bogus Journey", `Albüm kapakları. ${CONCEPT_NOTE}`),
    ],
  },
  {
    id: "ui-presentations",
    title: "Arayüz ve Sunum",
    intro: "Oyun arayüzü tasarımı ve Kedi Çizmeli: Son Dilek için tanıtım sunumu.",
    items: [
      page("13", "design", "Oyun karakter seçim ekranı arayüzü", "Oyun arayüzü"),
      page("14", "dergi", "Kedi Çizmeli: Son Dilek tanıtım sunumu sayfaları", "Kedi Çizmeli: Son Dilek — tanıtım sunumu"),
    ],
  },
  {
    id: "must-watch",
    title: "Gözden Kaçırdıysan İzlemelisin",
    intro: "SinePalace için hazırladığım film ve dizi öneri serisi.",
    grid: GRID_4,
    items: [
      post("/media/designs/gozden-kacirdiysan/pluribus.webp", "Pluribus öneri gönderisi", "Pluribus"),
      post("/media/designs/gozden-kacirdiysan/the-substance.webp", "The Substance öneri gönderisi", "The Substance"),
      post("/media/designs/gozden-kacirdiysan/disturbia.webp", "Disturbia öneri gönderisi", "Disturbia"),
      post("/media/designs/gozden-kacirdiysan/yes-man.webp", "Yes Man öneri gönderisi", "Yes Man"),
      post("/media/designs/gozden-kacirdiysan/yalanci-yalanci.webp", "Yalancı Yalancı öneri gönderisi", "Yalancı Yalancı"),
      post("/media/designs/gozden-kacirdiysan/its-always-sunny.webp", "It's Always Sunny in Philadelphia öneri gönderisi", "It's Always Sunny in Philadelphia"),
      post("/media/designs/gozden-kacirdiysan/kiss-kiss-bang-bang.webp", "Kiss Kiss Bang Bang öneri gönderisi", "Kiss Kiss Bang Bang"),
      post("/media/designs/gozden-kacirdiysan/chuck.webp", "Chuck öneri gönderisi", "Chuck"),
    ],
  },
  {
    id: "carousels",
    title: "Kaydırmalı Gönderiler",
    intro: "SinePalace için kostüm ve film analizi carousel'ları.",
    grid: GRID_4,
    items: [
      post("/media/designs/carousel/vought-rising-01.webp", "Vought Rising kostüm analizi — 1. slayt", "Vought Rising — kostüm analizi"),
      post("/media/designs/carousel/vought-rising-02.webp", "Vought Rising kostüm analizi — 2. slayt"),
      post("/media/designs/carousel/vought-rising-03.webp", "Vought Rising kostüm analizi — 3. slayt"),
      post("/media/designs/carousel/vought-rising-04.webp", "Vought Rising kostüm analizi — 4. slayt"),
      post("/media/designs/carousel/weapons-01.webp", "Weapons film analizi — 1. slayt", "Weapons — film analizi"),
      post("/media/designs/carousel/weapons-02.webp", "Weapons film analizi — 2. slayt"),
      post("/media/designs/carousel/weapons-03.webp", "Weapons film analizi — 3. slayt"),
      post("/media/designs/carousel/weapons-04.webp", "Weapons film analizi — 4. slayt"),
    ],
  },
  {
    id: "news-posts",
    title: "Haber Gönderileri",
    intro: "SinePalace sayfası için son dönemde hazırladığım tekil gönderiler.",
    grid: GRID_3,
    items: [
      post("/media/designs/instagram/supergirl.webp", "Supergirl fragmanı yarın — duyuru gönderisi"),
      post("/media/designs/instagram/walt-disney.webp", "102 yıl önce bugün Walt Disney Studios kuruldu — Mickey Mouse gönderisi"),
      post("/media/designs/instagram/freddy.webp", "Freddy Krueger seri boyunca 79 kişiyi paketledi — gönderi"),
      post("/media/designs/instagram/sinema-bileti-80tl.webp", "1500 salonda tüm sinema biletleri 80 TL — duyuru gönderisi"),
      post("/media/designs/instagram/walter-white.webp", "Walter White dizi boyunca 300 kişinin ölümüne sebep oldu — gönderi"),
    ],
  },
  {
    id: "social",
    title: "Sosyal Medya",
    intro: "Staj ve SinePalace için Instagram gönderileri, Emmy özel çalışmaları ve YouTube kapak görselleri.",
    items: [
      page("15", "sosyal", "Arel PDR için teknoloji bağımlılığı, psikolojik sağlamlık, empati ve aşırı düşünme gönderileri", "Staj — Arel PDR Instagram gönderileri"),
      page("16", "sosyal", "SinePalace gönderileri — Tobey Maguire, Scooby-Doo dizisi, Bir Zamanlar Hollywood'da", "SinePalace — Instagram"),
      page("17", "sosyal", "SinePalace gönderileri — Supernatural, The Batman 2'de Robin, Kobe Bryant filmi", "SinePalace — Instagram"),
      page("18", "sosyal", "SinePalace gönderileri — Terminator, Dexter: Original Sin, Chadwick Boseman", "SinePalace — Instagram"),
      page("19", "sosyal", "SinePalace gönderileri — Buz Devri, Fallout 2. sezon, Dexter: Resurrection", "SinePalace — Instagram"),
      page("20", "sosyal", "SinePalace gönderileri — Jimmy Kimmel, The Witcher, Harley Quinn", "SinePalace — Instagram"),
      page("21", "sosyal", "SinePalace gönderileri — Scott Pilgrim'in 15. yılı", "SinePalace — Instagram"),
      page("25", "sosyal", "2025 Emmy Ödülleri kazananları carousel'ı", "Emmy 2025 — carousel"),
      page("26", "sosyal", "2025 Emmy Ödülleri gönderileri — The Studio ve Britt Lower", "Emmy 2025 — gönderiler"),
      page("27", "sosyal", "Emmy temalı altın SinePalace logosu", "Emmy özel — sayfa logosu"),
      page("28", "sosyal", "YouTube video kapak görselleri", "YouTube kapak görselleri"),
      page("29", "sosyal", "YouTube video kapak görselleri — Dexter, Shadow, Örümcek Adam, Süperman", "YouTube kapak görselleri"),
    ],
  },
  {
    id: "tshirt",
    title: "Tişört Tasarımı",
    intro: "Arel Üniversitesi stajında onaylanıp basılan tişört tasarımları.",
    items: [
      page("30", "tshirt", "Arel Üniversitesi tişört tasarımları", "Arel Üniversitesi"),
    ],
  },
];

export default function DesignsPage() {
  return (
    <Shell>
      <div className="py-10 sm:py-14 md:py-16">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">
            Tasarımlar
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Akılda{" "}
            <span className="mark mark--pink">kalan</span>{" "}
            işler
          </h2>
        </header>

        <nav
          aria-label="Bölümler"
          className="mb-10 sm:mb-12 flex flex-wrap gap-2 border-y border-ink/10 py-4 text-xs sm:text-sm"
        >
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
          {sections.map((section) => {
            const grid = section.grid ?? GRID_1;
            return (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <div className="mb-6 flex flex-col gap-2 border-b border-ink/15 pb-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {section.title}
                    </h3>
                    {section.intro && (
                      <p className="mt-1 text-sm sm:text-base text-muted max-w-2xl">
                        {section.intro}
                      </p>
                    )}
                  </div>
                  <span className="font-mono text-[11px] sm:text-xs text-muted">
                    {String(section.items.length).padStart(2, "0")} iş
                  </span>
                </div>

                <ul className={`grid gap-4 sm:gap-6 ${grid}`}>
                  {section.items.map((item) => (
                    <li key={item.src} className="group">
                      <div className="relative overflow-hidden border border-ink/15">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={item.w}
                          height={item.h}
                          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                          sizes={
                            grid === GRID_1
                              ? "(min-width: 768px) 66vw, 100vw"
                              : "(min-width: 768px) 20vw, 50vw"
                          }
                        />
                      </div>
                      {item.caption && (
                        <p className="mt-2 text-sm text-muted">{item.caption}</p>
                      )}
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
