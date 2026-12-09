import type { Metadata } from "next";
import Shell from "../_components/shell";
import { contact, socials } from "../_components/contact";

export const metadata: Metadata = {
  title: "Hakkımda — Fırat Pala",
  description:
    "Fırat Pala — 2D illüstratör, karakter tasarımcısı; grafik, motion ve UI tasarımcı.",
};

const skills = [
  "Grafik Tasarım",
  "2D İllüstrasyon",
  "2D Karakter Tasarımı",
  "2D Animasyon",
  "Video Kurgu",
  "Motion Graphics",
  "Sosyal Medya İçeriği",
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

const awards = [
  ["2019", "İki grafik tasarım yarışmasında birincilik"],
  ["2019", "Lise logo tasarım yarışmasında birincilik"],
  ["2021", "İstanbul Arel Üniversitesi sanat yarışmasında birincilik"],
  ["2022", "EESTEC LC Istanbul aylık dergi yarışmasında birincilik"],
];

const languages = [
  ["Türkçe", "Ana dil"],
  ["İngilizce", "C1"],
  ["Japonca", "A1"],
];

export default function AboutPage() {
  return (
    <Shell>
      <article className="py-10 sm:py-14 md:py-16">
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">
            Hakkımda
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            <span className="mark mark--pink">Kalem</span>,
            piksel
            <br /> ve{" "}
            hikâye
          </h2>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted leading-relaxed">
            2D illüstratör ve karakter tasarımcısıyım; grafik, motion ve UI
            tasarımı da yapıyorum. Afiş, banner, albüm kapağı, arayüz, broşür,
            kartvizit ve logo tasarlıyorum. Çalışmalarım tasarım
            yarışmalarında birincilik aldı.
          </p>
        </header>

        <Section title="Neler yapıyorum">
          <p>
            Akılda kalan karakterler tasarlıyor, hikâye yazıp evrenler kuruyor,
            2D animasyon yapıyor ve video kurguluyorum. Kurguladığım videoların
            bir kısmı milyonlarca kez izlendi.
          </p>
        </Section>

        <Section title="Sosyal medya">
          <ul className="space-y-2">
            <li>· Bir sosyal medya sayfasını 30 bin takipçiye ulaştırdım.</li>
            <li>· İçeriklerim milyonlarca takipçisi olan sayfalarda paylaşıldı.</li>
            <li>· Birçok gönderim ve videom milyonlarca kez görüntülendi.</li>
            <li>
              · <strong>SinePalace</strong> sinema kanalının logosunu, kapak
              görsellerini, sosyal medya gönderilerini, uzun ve kısa videolarını
              üretiyorum.
            </li>
          </ul>
        </Section>

        <Section title="Deneyim">
          <div className="space-y-6">
            <Job
              role="Grafik Tasarım Stajyeri"
              org="İstanbul Arel Üniversitesi — Kurumsal İletişim Ofisi"
              bullets={[
                "Sosyal medya gönderileri, broşür, logo, tişört, afiş, faaliyet raporu, yıllık ve yönlendirme tabelaları tasarladım.",
                "Yaratıcı bir ekibin içinde, ortak projelerde çalıştım.",
                "Staj bittikten sonra da ofisin projelerine katkı vermeye devam ettim.",
              ]}
            />
            <Job
              role="Serbest Tasarımcı"
              org="Bağımsız · Bionluk (5★)"
              bullets={[
                "Müşteriler için illüstrasyon, karakter ve grafik tasarım işleri hazırlıyorum.",
                "Brief, müşteri iletişimi ve revizyon süreçlerini baştan sona yürütüyorum.",
              ]}
            />
            <Job
              role="Sinema İçerik Üreticisi"
              org="SinePalace — Sosyal Medya"
              bullets={[
                "Özel galalara ve basın gösterimlerine düzenli olarak davet ediliyorum: UIP Türkiye, TME Films, Disney Studios Türkiye, Paribu Cineverse.",
              ]}
            />
          </div>
        </Section>

        <Section title="Eğitim">
          <div className="space-y-4">
            <Edu
              year="2021 – 2025"
              school="İstanbul Arel Üniversitesi"
              detail="Güzel Sanatlar Fakültesi — Çizgi Film ve Animasyon"
            />
            <Edu
              year="2016 – 2020"
              school="Beylikdüzü Mesleki ve Teknik Anadolu Lisesi"
              detail="Halkla İlişkiler ve Organizasyon"
            />
          </div>
        </Section>

        <Section title="Yetenekler">
          <Tags items={skills} />
        </Section>

        <Section title="Araçlar">
          <Tags items={tools} muted />
        </Section>

        <Section title="Ödüller">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {awards.map(([year, text]) => (
              <li
                key={text}
                className="flex flex-col gap-1 sm:flex-row sm:gap-6 py-3"
              >
                <span className="font-mono text-sm text-red sm:w-14 shrink-0">
                  {year}
                </span>
                <span className="text-ink">{text}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Diller">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {languages.map(([lang, level]) => (
              <li key={lang} className="flex items-baseline gap-2">
                <span className="font-semibold">{lang}</span>
                <span className="text-sm text-muted">— {level}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="İletişim">
          <ul className="space-y-2 text-ink">
            <ContactRow label="E-posta">
              <a
                className="underline decoration-yellow decoration-4 underline-offset-4 hover:text-red break-all"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
            </ContactRow>
            <ContactRow label="Konum">{contact.location}</ContactRow>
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

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10 sm:mt-12">
      <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.3em] text-muted mb-4">
        {title}
      </h3>
      <div className="text-ink leading-relaxed">{children}</div>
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
      <p className="text-sm text-muted">{org}</p>
      <ul className="mt-3 space-y-1.5 text-ink">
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
          className={
            muted
              ? "border border-ink/15 px-3 py-1 text-sm text-muted"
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
      <span className="font-mono text-[11px] uppercase tracking-widest text-muted sm:w-24 shrink-0">
        {label}
      </span>
      <span>{children}</span>
    </li>
  );
}
