// Built from the static design in firat-pala-yeni-site/site/about.html:
// same markup and classes; copy goes through x() so both languages share it.
import { kit, type Lang } from "../_i18n";

export default function AboutMain({ lang }: { lang: Lang }) {
  const { x, tag } = kit(lang);
  return (
    <main className="about">
    <div className="open yellow">
      <div className="open-in me">
        <div>
          <h1>
            {x("Pens, ")}
            <span className="mark">
              {x("pixels")}
            </span>
            {x(" and storytelling")}
          </h1>
          <p className="lead">
            {x("I'm a 2D Illustrator and Character Designer — also a Graphic and Motion Designer. I design posters, banners, album covers, UI interfaces, flyers, business cards, logos and award-winning projects.")}
          </p>
        </div>
        <img src="/img/works/plaid-portrait.webp" width="760" height="1141" alt={x("Illustrated portrait in a plaid shirt")} />
      </div>
    </div>
    <section className="sec blue">
      <div className="sec-in split">
        <div>
          <h2>
            {x("The ")}
            <span className="mark">
              {x("Tree")}
            </span>
            {x(" of Art")}
          </h2>
          <p className="lead">
            {x("I've been improving myself in every branch of visual art since the first time I picked up a pen — designing memorable characters, writing stories and building universes (a Blake Snyder fan), animating in 2D, and editing videos that have racked up millions of views.")}
          </p>
        </div>
        <div>
          <h2>
            {x("Social ")}
            <span className="mark">
              {x("Media")}
            </span>
          </h2>
          <ul className="list">
            <li>
              {x("Grew a social media page to 30K followers.")}
            </li>
            <li>
              {x("Content reshared by pages with millions of followers.")}
            </li>
            <li>
              {x("Multiple posts and videos hitting millions of views.")}
            </li>
            <li>
              {x("Producing the cinema channel SinePalace — logo, thumbnails, social posts, long & short-form videos.")}
            </li>
          </ul>
        </div>
      </div>
    </section>
    <section className="sec red" id="experience">
      <div className="sec-in">
        <h2>
          {x("Professional ")}
          <span className="mark">
            {x("Experience")}
          </span>
        </h2>
        <div className="jobs">
          <article className="job">
            <b>
              {x("Graphic Design Intern")}
            </b>
            <i>
              {x("İstanbul Arel University, Corporate Communications Office")}
            </i>
            <p>
              {x("Designed social posts, flyers, logos, t-shirts, posters, annual reports, yearbooks, and signage.")}
            </p>
            <p>
              {x("Shifted from solo work to fluid collaboration inside a creative team.")}
            </p>
            <p>
              {x("Kept contributing to office projects after the internship ended.")}
            </p>
          </article>
          <article className="job">
            <b>
              {x("Freelance Designer")}
            </b>
            <i>
              {x("Independent · Bionluk (5★ rated)")}
            </i>
            <p>
              {x("Illustration, character and graphic design work for clients.")}
            </p>
            <p>
              {x("End-to-end client communication, briefs and revisions.")}
            </p>
          </article>
          <article className="job">
            <b>
              {x("Cinema Influencer")}
            </b>
            <i>
              {x("SinePalace, Social Media")}
            </i>
            <p>
              {x("Regular invites to exclusive premieres and press screenings:")}
            </p>
            <ul>
              <li>
                {x("UIP Türkiye")}
              </li>
              <li>
                {x("TME Films")}
              </li>
              <li>
                {x("Disney Studios Türkiye")}
              </li>
              <li>
                {x("Paribu Cineverse")}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
    <section className="sec ink" id="awards">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("Awards")}
          </span>
        </h2>
        <ul className="wins">
          <li>
            <b>
              {x("1st")}
            </b>
            <i>
              {x("2019")}
            </i>
            {x("Two Graphic Design competitions")}
          </li>
          <li>
            <b>
              {x("1st")}
            </b>
            <i>
              {x("2019")}
            </i>
            {x("High-school logo design")}
          </li>
          <li>
            <b>
              {x("1st")}
            </b>
            <i>
              {x("2021")}
            </i>
            {x("Istanbul Arel University art contest")}
          </li>
          <li>
            <b>
              {x("1st")}
            </b>
            <i>
              {x("2022")}
            </i>
            {x("EESTEC LC Istanbul monthly magazine")}
          </li>
        </ul>
      </div>
    </section>
    <section className="sec pink skills" id="skills">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("Skills")}
          </span>
          {x(" and Tools")}
        </h2>
        <ul className="strips four">
          <li className="s-yellow">
            <span>
              {x("Graphic Design")}
            </span>
          </li>
          <li className="s-blue">
            <span>
              {x("2D Illustration")}
            </span>
          </li>
          <li className="s-red">
            <span>
              {x("2D Character Design")}
            </span>
          </li>
          <li className="s-yellow">
            <span>
              {x("2D Animation")}
            </span>
          </li>
          <li className="s-blue">
            <span>
              {x("Video Editing")}
            </span>
          </li>
          <li className="s-red">
            <span>
              {x("Motion Graphics")}
            </span>
          </li>
          <li className="s-yellow">
            <span>
              {x("Social Media Content")}
            </span>
          </li>
          <li className="s-blue">
            <span>
              {x("Creative Thinking")}
            </span>
          </li>
        </ul>
        <h3 className="tag y">
          {tag(x("Tools"))}
        </h3>
        <ul className="strips">
          <li className="s-ink">
            <span>
              {x("Photoshop")}
            </span>
          </li>
          <li className="s-ink">
            <span>
              {x("Illustrator")}
            </span>
          </li>
          <li className="s-ink">
            <span>
              {x("After Effects")}
            </span>
          </li>
          <li className="s-ink">
            <span>
              {x("Premiere Pro")}
            </span>
          </li>
          <li className="s-ink">
            <span>
              {x("Character Animator")}
            </span>
          </li>
          <li className="s-ink">
            <span>
              {x("Procreate")}
            </span>
          </li>
          <li className="s-ink">
            <span>
              {x("Figma")}
            </span>
          </li>
          <li className="s-ink">
            <span>
              {x("DaVinci Resolve")}
            </span>
          </li>
          <li className="s-ink">
            <span>
              {x("Krita")}
            </span>
          </li>
        </ul>
      </div>
    </section>
    <section className="sec blue">
      <div className="sec-in split">
        <div>
          <h2>
            <span className="mark">
              {x("Education")}
            </span>
          </h2>
          <dl className="facts">
            <dt>
              {x("İstanbul Arel Üniversitesi")}
            </dt>
            <dd>
              {x("Faculty of Fine Arts, Animation & Cartoon")}
              <br />
              {x("2021 – 2025")}
            </dd>
            <dt>
              {x("Beylikdüzü Mesleki ve Teknik Anadolu Lisesi")}
            </dt>
            <dd>
              {x("Public Relations & Organization")}
              <br />
              {x("2016 – 2020")}
            </dd>
            <dt>
              {x("Languages")}
            </dt>
            <dd>
              {x("Turkish, native · English, C1 · Japanese, A1")}
            </dd>
          </dl>
        </div>
        <div>
          <h2>
            <span className="mark">
              {x("Contact")}
            </span>
          </h2>
          <dl className="facts">
            <dt>
              {x("Location")}
            </dt>
            <dd>
              {x("Beylikdüzü, Istanbul")}
            </dd>
            <dt>
              {x("ArtStation")}
            </dt>
            <dd>
              <a href="https://amazangel.artstation.com">
                {x("amazangel.artstation.com")}
              </a>
            </dd>
            <dt>
              {x("Instagram")}
            </dt>
            <dd>
              <a href="https://www.instagram.com/firatflix/">
                {x("@firatflix")}
              </a>
              {x(" · ")}
              <a href="https://www.instagram.com/sinepalace/">
                {x("@sinepalace")}
              </a>
            </dd>
            <dt>
              {x("YouTube")}
            </dt>
            <dd>
              <a href="https://www.youtube.com/@sinepalace">
                {x("SinePalace")}
              </a>
            </dd>
          </dl>
        </div>
      </div>
    </section>
    </main>
  );
}
