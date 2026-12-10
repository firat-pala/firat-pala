// Built from the static design in firat-pala-yeni-site/site/design.html:
// same markup and classes; copy goes through x() so both languages share it.
import type { CSSProperties } from "react";
import { kit, type Lang } from "../_i18n";

export default function DesignMain({ lang }: { lang: Lang }) {
  const { x, h, tag, fit } = kit(lang);
  return (
    <main className="cat">
    <div className="open red">
      <div className="pat"></div>
      <div className="open-in">
        <h1 className="big" style={fit("design", {"--fs": "0.2385"})} aria-label={x("Design")}>
          <span aria-hidden="true">
            <b>
              {x("Design")}
            </b>
            <i className="frame">
              <img src="/img/works/yes-man-s.webp" alt="" className="on" />
              <img src="/img/works/harley-s.webp" alt="" />
              <img src="/img/works/cm-find-film-s.webp" alt="" />
              <img src="/img/works/polly-days-of-thunder-s.webp" alt="" />
              <img src="/img/works/ice-age-s.webp" alt="" />
              <img src="/img/works/krill-oil-s.webp" alt="" />
              <img src="/img/works/liar-liar-s.webp" alt="" />
              <img src="/img/works/dayakcibasi-s.webp" alt="" />
              <img src="/img/works/the-substance-s.webp" alt="" />
            </i>
          </span>
        </h1>
        <ul className="strips four">
          <li className="s-blue">
            <a href="#social-media">
              {x("Social Media")}
            </a>
          </li>
          <li className="s-ink">
            <a href="#poster">
              {x("Poster")}
            </a>
          </li>
          <li className="s-yellow">
            <a href="#product-poster">
              {x("Product Poster")}
            </a>
          </li>
          <li className="s-pink">
            <a href="#youtube-thumbnail">
              {x("YouTube Thumbnail")}
            </a>
          </li>
          <li className="s-yellow">
            <a href="#logo-design">
              {x("Logo Design")}
            </a>
          </li>
          <li className="s-pink">
            <a href="#presentation">
              {x("Presentation")}
            </a>
          </li>
          <li className="s-blue">
            <a href="#t-shirt-design">
              {x("T-Shirt Design")}
            </a>
          </li>
          <li className="s-ink">
            <a href="#ui-design">
              {x("UI Design")}
            </a>
          </li>
        </ul>
      </div>
    </div>
    <section className="sec blue" id="social-media">
      <div className="sec-in">
        <h2>
          {x("Social ")}
          <span className="mark">
            {x("Media")}
          </span>
        </h2>
        <h3 className="tag y">
          {tag(x("If you missed it"))}
        </h3>
        <div className="row">
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/yes-man.webp">
            <img src="/img/works/yes-man-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace recommendation, Yes Man")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/the-substance.webp">
            <img src="/img/works/the-substance-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace recommendation, The Substance")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/liar-liar.webp">
            <img src="/img/works/liar-liar-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace recommendation, Liar Liar")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/pluribus.webp">
            <img src="/img/works/pluribus-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace recommendation, Pluribus")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/disturbia.webp">
            <img src="/img/works/disturbia-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace recommendation, Disturbia")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/chuck.webp">
            <img src="/img/works/chuck-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace recommendation, Chuck")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/kiss-kiss-bang-bang.webp">
            <img src="/img/works/kiss-kiss-bang-bang-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace recommendation, Kiss Kiss Bang Bang")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/always-sunny.webp">
            <img src="/img/works/always-sunny-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace recommendation, It's Always Sunny in Philadelphia")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/evil-dead.webp">
            <img src="/img/works/evil-dead-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace recommendation, The Evil Dead")} />
          </button>
        </div>
        <h3 className="tag r">
          {tag(x("SinePalace news"))}
        </h3>
        <div className="sheet">
          <div>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/fallout.webp">
              <img src="/img/works/fallout-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Fallout season 2")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/ice-age.webp">
              <img src="/img/works/ice-age-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Ice Age: Boiling Point")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/dexter.webp">
              <img src="/img/works/dexter-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Dexter: Resurrection")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/walter-white.webp">
              <img src="/img/works/walter-white-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Walter White")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/harley.webp">
              <img src="/img/works/harley-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, 33 years of Harley")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/toy-story-poster.webp">
              <img src="/img/works/toy-story-poster-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Toy Story first poster")} />
            </button>
          </div>
          <div>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/incredibles-3.webp">
              <img src="/img/works/incredibles-3-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Incredibles 3")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/spider-man-4.webp">
              <img src="/img/works/spider-man-4-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Spider-Man 4")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/barney.webp">
              <img src="/img/works/barney-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Barney Stinson")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/witcher.webp">
              <img src="/img/works/witcher-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, The Witcher")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/disney.webp">
              <img src="/img/works/disney-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, 102 years of Disney")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/tickets-last-day.webp">
              <img src="/img/works/tickets-last-day-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, last day for 80 TL tickets")} />
            </button>
          </div>
          <div>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/toy-story-trailer.webp">
              <img src="/img/works/toy-story-trailer-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Toy Story first trailer")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/batman.webp">
              <img src="/img/works/batman-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Batman Day")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/scooby-doo.webp">
              <img src="/img/works/scooby-doo-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Scooby-Doo")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/jimmy-kimmel.webp">
              <img src="/img/works/jimmy-kimmel-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Jimmy Kimmel")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/ninja-turtles.webp">
              <img src="/img/works/ninja-turtles-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Ninja Turtles")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/dexter-cranston.webp">
              <img src="/img/works/dexter-cranston-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Bryan Cranston in Dexter")} />
            </button>
          </div>
          <div>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/supergirl.webp">
              <img src="/img/works/supergirl-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Supergirl")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/yan-yana.webp">
              <img src="/img/works/yan-yana-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Yan Yana")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/freddy.webp">
              <img src="/img/works/freddy-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Freddy Krueger")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/kobe.webp">
              <img src="/img/works/kobe-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, Kobe Bryant film")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/tickets-80.webp">
              <img src="/img/works/tickets-80-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, 80 TL cinema tickets")} />
            </button>
            <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/lotr.webp">
              <img src="/img/works/lotr-s.webp" width="760" height="950" loading="lazy" alt={x("SinePalace post, The Lord of the Rings")} />
            </button>
          </div>
        </div>
        <h3 className="tag y">
          {tag(x("Carousels"))}
        </h3>
        <div className="row">
          <button className="w full" style={{"--ar": "3.2"} as CSSProperties} data-full="/img/works/vought-rising.webp">
            <img src="/img/works/vought-rising-s.webp" width="2000" height="625" loading="lazy" alt={x("Vought Rising costume analysis, full carousel")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/scott-pilgrim-1.webp">
            <img src="/img/works/scott-pilgrim-1-s.webp" width="760" height="950" loading="lazy" alt={x("15 years of Scott Pilgrim, first slide")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/scott-pilgrim-2.webp">
            <img src="/img/works/scott-pilgrim-2-s.webp" width="760" height="950" loading="lazy" alt={x("15 years of Scott Pilgrim, second slide")} />
          </button>
          <button className="w full" style={{"--ar": "3.2"} as CSSProperties} data-full="/img/works/weapons.webp">
            <img src="/img/works/weapons-s.webp" width="2000" height="625" loading="lazy" alt={x("Weapons film analysis, full carousel")} />
          </button>
        </div>
        <h3 className="tag r">
          {tag(x("Emmys 2025"))}
        </h3>
        <div className="row">
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/emmy-adolescence.webp">
            <img src="/img/works/emmy-adolescence-s.webp" width="760" height="950" loading="lazy" alt={x("Emmys 2025 post, Adolescence")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/emmy-the-studio.webp">
            <img src="/img/works/emmy-the-studio-s.webp" width="760" height="950" loading="lazy" alt={x("Emmys 2025 post, The Studio")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/emmy-the-pitt.webp">
            <img src="/img/works/emmy-the-pitt-s.webp" width="760" height="950" loading="lazy" alt={x("Emmys 2025 post, The Pitt")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/emmy-rebel-ridge.webp">
            <img src="/img/works/emmy-rebel-ridge-s.webp" width="760" height="950" loading="lazy" alt={x("Emmys 2025 post, Rebel Ridge")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/emmy-britt-lower.webp">
            <img src="/img/works/emmy-britt-lower-s.webp" width="760" height="950" loading="lazy" alt={x("Emmys 2025 post, Britt Lower")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/emmy-cristin-milioti.webp">
            <img src="/img/works/emmy-cristin-milioti-s.webp" width="760" height="950" loading="lazy" alt={x("Emmys 2025 post, Cristin Milioti")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/emmy-hannah-einbinder.webp">
            <img src="/img/works/emmy-hannah-einbinder-s.webp" width="760" height="950" loading="lazy" alt={x("Emmys 2025 post, Hannah Einbinder")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/emmy-julianne-nicholson.webp">
            <img src="/img/works/emmy-julianne-nicholson-s.webp" width="760" height="950" loading="lazy" alt={x("Emmys 2025 post, Julianne Nicholson")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/emmy-owen-cooper.webp">
            <img src="/img/works/emmy-owen-cooper-s.webp" width="760" height="950" loading="lazy" alt={x("Emmys 2025 post, Owen Cooper")} />
          </button>
        </div>
        <h3 className="tag y">
          {tag(x("CineMention"))}
        </h3>
        <div className="row">
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/cm-movie-nights.webp">
            <img src="/img/works/cm-movie-nights-s.webp" width="760" height="950" loading="lazy" alt={x("CineMention post, Host movie nights")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/cm-find-film.webp">
            <img src="/img/works/cm-find-film-s.webp" width="760" height="950" loading="lazy" alt={x("CineMention post, Find your film")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/cm-join-clubs.webp">
            <img src="/img/works/cm-join-clubs-s.webp" width="760" height="950" loading="lazy" alt={x("CineMention post, Join the clubs")} />
          </button>
          <button className="w" style={{"--ar": "0.8"} as CSSProperties} data-full="/img/works/cm-meet-cinephiles.webp">
            <img src="/img/works/cm-meet-cinephiles-s.webp" width="760" height="950" loading="lazy" alt={x("CineMention post, Meet cinephiles like you")} />
          </button>
        </div>
        <h3 className="tag r">
          {tag(x("Arel PDR"))}
        </h3>
        <div className="row">
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/pdr-empathy.webp">
            <img src="/img/works/pdr-empathy-s.webp" width="760" height="760" loading="lazy" alt={x("Arel PDR post, Empathy")} />
          </button>
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/pdr-motivation.webp">
            <img src="/img/works/pdr-motivation-s.webp" width="760" height="760" loading="lazy" alt={x("Arel PDR post, Intrinsic motivation")} />
          </button>
          <div className="stack">
            <button className="w" style={{"--ar": "4"} as CSSProperties} data-full="/img/works/pdr-overthinking.webp">
              <img src="/img/works/pdr-overthinking-s.webp" width="2000" height="500" loading="lazy" alt={x("Arel PDR carousel, Overthinking")} />
            </button>
            <button className="w" style={{"--ar": "4"} as CSSProperties} data-full="/img/works/pdr-technology.webp">
              <img src="/img/works/pdr-technology-s.webp" width="2000" height="500" loading="lazy" alt={x("Arel PDR carousel, Technology addiction")} />
            </button>
            <button className="w" style={{"--ar": "4"} as CSSProperties} data-full="/img/works/pdr-resilience.webp">
              <img src="/img/works/pdr-resilience-s.webp" width="2000" height="500" loading="lazy" alt={x("Arel PDR carousel, Psychological resilience")} />
            </button>
          </div>
        </div>
      </div>
    </section>
    <section className="sec ink" id="poster">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("Poster")}
          </span>
        </h2>
        <div className="row">
          <button className="w" style={{"--ar": "0.675"} as CSSProperties} data-full="/img/works/polly-days-of-thunder.webp">
            <img src="/img/works/polly-days-of-thunder-s.webp" width="760" height="1126" loading="lazy" alt={x("Polly: The Days of Thunder poster")} />
          </button>
          <button className="w" style={{"--ar": "0.76"} as CSSProperties} data-full="/img/works/polly-cowboy.webp">
            <img src="/img/works/polly-cowboy-s.webp" width="760" height="1000" loading="lazy" alt={x("Polly poster, the cowboy")} />
          </button>
          <button className="w" style={{"--ar": "0.6684"} as CSSProperties} data-full="/img/works/ziz.webp">
            <img src="/img/works/ziz-s.webp" width="760" height="1137" loading="lazy" alt={x("ZIZ poster")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "0.6661"} as CSSProperties} data-full="/img/works/dayakcibasi.webp">
            <img src="/img/works/dayakcibasi-s.webp" width="760" height="1141" loading="lazy" alt={x("Dayakçıbaşı poster")} />
          </button>
          <button className="w" style={{"--ar": "0.6061"} as CSSProperties} data-full="/img/works/polly-embrace.webp">
            <img src="/img/works/polly-embrace-s.webp" width="760" height="1254" loading="lazy" alt={x("Polly poster, Embrace Yourself")} />
          </button>
          <button className="w" style={{"--ar": "0.6649"} as CSSProperties} data-full="/img/works/infamous-2.webp">
            <img src="/img/works/infamous-2-s.webp" width="760" height="1143" loading="lazy" alt={x("inFAMOUS 2 poster")} />
          </button>
        </div>
      </div>
    </section>
    <section className="sec yellow" id="product-poster">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("Product")}
          </span>
          {x(" Poster")}
        </h2>
        <div className="row">
          <button className="w" style={{"--ar": "0.705"} as CSSProperties} data-full="/img/works/omega-3.webp">
            <img src="/img/works/omega-3-s.webp" width="760" height="1078" loading="lazy" alt={x("Omega 3 product poster")} />
          </button>
          <button className="w" style={{"--ar": "0.705"} as CSSProperties} data-full="/img/works/krill-oil.webp">
            <img src="/img/works/krill-oil-s.webp" width="760" height="1078" loading="lazy" alt={x("Krill Oil product poster")} />
          </button>
          <button className="w" style={{"--ar": "0.7044"} as CSSProperties} data-full="/img/works/multivitamin.webp">
            <img src="/img/works/multivitamin-s.webp" width="760" height="1079" loading="lazy" alt={x("Multivitamin product poster")} />
          </button>
          <button className="w" style={{"--ar": "0.7044"} as CSSProperties} data-full="/img/works/omega-3-adult.webp">
            <img src="/img/works/omega-3-adult-s.webp" width="760" height="1079" loading="lazy" alt={x("Omega 3 for adults product poster")} />
          </button>
        </div>
      </div>
    </section>
    <section className="sec red" id="youtube-thumbnail">
      <div className="sec-in">
        <h2>
          {x("YouTube ")}
          <span className="mark">
            {x("Thumbnail")}
          </span>
        </h2>
        <div className="row">
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/yt-resurrection.webp">
            <img src="/img/works/yt-resurrection-s.webp" width="1200" height="675" loading="lazy" alt={x("YouTube thumbnail, Dexter: Resurrection")} />
          </button>
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/yt-daredevil.webp">
            <img src="/img/works/yt-daredevil-s.webp" width="1200" height="675" loading="lazy" alt={x("YouTube thumbnail, Daredevil, 21 details")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/yt-spider-man.webp">
            <img src="/img/works/yt-spider-man-s.webp" width="1200" height="675" loading="lazy" alt={x("YouTube thumbnail, Your friendly neighbourhood Spider-Man")} />
          </button>
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/yt-dexter.webp">
            <img src="/img/works/yt-dexter-s.webp" width="1200" height="675" loading="lazy" alt={x("YouTube thumbnail, Dexter, first two episodes")} />
          </button>
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/yt-superman.webp">
            <img src="/img/works/yt-superman-s.webp" width="1200" height="675" loading="lazy" alt={x("YouTube thumbnail, Superman")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/yt-shadow.webp">
            <img src="/img/works/yt-shadow-s.webp" width="1200" height="675" loading="lazy" alt={x("YouTube thumbnail, Sonic 3, Shadow")} />
          </button>
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/yt-trailer-reaction.webp">
            <img src="/img/works/yt-trailer-reaction-s.webp" width="1200" height="675" loading="lazy" alt={x("YouTube thumbnail, Trailer reaction")} />
          </button>
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/yt-last-of-us.webp">
            <img src="/img/works/yt-last-of-us-s.webp" width="1200" height="675" loading="lazy" alt={x("YouTube thumbnail, The Last of Us")} />
          </button>
        </div>
      </div>
    </section>
    <section className="sec blue" id="logo-design">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("Logo")}
          </span>
          {x(" Design")}
        </h2>
        <h3 className="tag y">
          {tag(x("SinePalace"))}
        </h3>
        <div className="row">
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/sp-main.webp">
            <img src="/img/works/sp-main-s.webp" width="760" height="760" loading="lazy" alt={x("SinePalace SP logo")} />
          </button>
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/sinepalace-red.webp">
            <img src="/img/works/sinepalace-red-s.webp" width="760" height="760" loading="lazy" alt={x("SinePalace wordmark, red")} />
          </button>
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/sinepalace-blue-red.webp">
            <img src="/img/works/sinepalace-blue-red-s.webp" width="760" height="760" loading="lazy" alt={x("SinePalace wordmark, blue and red")} />
          </button>
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/sp-star.webp">
            <img src="/img/works/sp-star-s.webp" width="760" height="760" loading="lazy" alt={x("SinePalace SP logo with star")} />
          </button>
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/sp-flat.webp">
            <img src="/img/works/sp-flat-s.webp" width="760" height="760" loading="lazy" alt={x("SinePalace SP logo, flat")} />
          </button>
          <button className="w sq" style={{"--ar": "0.5621"} as CSSProperties} data-full="/img/works/sp-emmy.webp">
            <img src="/img/works/sp-emmy-s.webp" width="760" height="1352" loading="lazy" alt={x("SinePalace logo, Emmy theme")} />
          </button>
        </div>
        <h3 className="tag r">
          {tag(x("Merter Basketbol"))}
        </h3>
        <div className="row">
          <button className="w tile sq" style={{"--ar": "1", "--tb": "var(--yellow)"} as CSSProperties} data-full="/img/works/merter.webp">
            <img src="/img/works/merter-s.webp" width="760" height="753" loading="lazy" alt={x("Merter Basketbol logo")} />
          </button>
          <button className="w sq" style={{"--ar": "0.9961"} as CSSProperties} data-full="/img/works/merter-blue.webp">
            <img src="/img/works/merter-blue-s.webp" width="760" height="763" loading="lazy" alt={x("Merter Basketbol logo, blue")} />
          </button>
          <button className="w sq" style={{"--ar": "0.9961"} as CSSProperties} data-full="/img/works/merter-green.webp">
            <img src="/img/works/merter-green-s.webp" width="760" height="763" loading="lazy" alt={x("Merter Basketbol logo, green")} />
          </button>
          <button className="w sq" style={{"--ar": "0.9961"} as CSSProperties} data-full="/img/works/merter-orange.webp">
            <img src="/img/works/merter-orange-s.webp" width="760" height="763" loading="lazy" alt={x("Merter Basketbol logo, orange")} />
          </button>
        </div>
        <div className="pair">
          <div className="small">
            {" "}
            <h3 className="tag y">
              {tag(x("Zambak"))}
            </h3>
            {" "}
            <div className="row keep">
              <button className="w tile" style={{"--ar": "2.4", "--tb": "var(--yellow)"} as CSSProperties} data-full="/img/works/zambak-alternative.webp">
                <img src="/img/works/zambak-alternative-s.webp" width="2000" height="578" loading="lazy" alt={x("Zambak logo, alternative")} />
              </button>
              <button className="w tile" style={{"--ar": "2.4", "--tb": "var(--red)"} as CSSProperties} data-full="/img/works/zambak-black-white.webp">
                <img src="/img/works/zambak-black-white-s.webp" width="2000" height="539" loading="lazy" alt={x("Zambak logo, black and white")} />
              </button>
            </div>
            {" "}
            <div className="row keep">
              <button className="w tile" style={{"--ar": "2.4", "--tb": "#fff"} as CSSProperties} data-full="/img/works/zambak-yellow.webp">
                <img src="/img/works/zambak-yellow-s.webp" width="2000" height="471" loading="lazy" alt={x("Zambak logo, yellow")} />
              </button>
              <button className="w tile" style={{"--ar": "2.4", "--tb": "#fff"} as CSSProperties} data-full="/img/works/zambak-prototype-1.webp">
                <img src="/img/works/zambak-prototype-1-s.webp" width="1586" height="654" loading="lazy" alt={x("Zambak logo, first prototype")} />
              </button>
              <button className="w tile" style={{"--ar": "2.4", "--tb": "#fff"} as CSSProperties} data-full="/img/works/zambak-prototype-2.webp">
                <img src="/img/works/zambak-prototype-2-s.webp" width="2000" height="489" loading="lazy" alt={x("Zambak logo, second prototype")} />
              </button>
            </div>
          </div>
          <div>
            {" "}
            <h3 className="tag r">
              {tag(x("Tiger One Studios"))}
            </h3>
            {" "}
            <div className="row keep">
              <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/tiger-one.webp">
                <img src="/img/works/tiger-one-s.webp" width="760" height="760" loading="lazy" alt={x("Tiger One Studios logo")} />
              </button>
              <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/tiger-t.webp">
                <img src="/img/works/tiger-t-s.webp" width="760" height="760" loading="lazy" alt={x("Tiger One Studios, T mark")} />
              </button>
              <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/tiger-t1-orange.webp">
                <img src="/img/works/tiger-t1-orange-s.webp" width="760" height="760" loading="lazy" alt={x("Tiger One Studios, T1 mark in orange")} />
              </button>
              <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/tiger-t1-white.webp">
                <img src="/img/works/tiger-t1-white-s.webp" width="760" height="760" loading="lazy" alt={x("Tiger One Studios, T1 mark in white")} />
              </button>
            </div>
          </div>
        </div>
        <h3 className="tag y">
          {tag(x("GamePalace"))}
        </h3>
        <div className="row first">
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/gamepalace-gradient.webp">
            <img src="/img/works/gamepalace-gradient-s.webp" width="760" height="760" loading="lazy" alt={x("GamePalace logo on gradient")} />
          </button>
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/gamepalace.webp">
            <img src="/img/works/gamepalace-s.webp" width="760" height="760" loading="lazy" alt={x("GamePalace logo")} />
          </button>
          <button className="w tile sq" style={{"--ar": "1", "--tb": "var(--ink)", "--pd": "17%"} as CSSProperties} data-full="/img/works/gamepalace-alternative.webp">
            <img src="/img/works/gamepalace-alternative-s.webp" width="760" height="598" loading="lazy" alt={x("GamePalace logo, alternative")} />
          </button>
        </div>
      </div>
    </section>
    <section className="sec pink" id="presentation">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("Presentation")}
          </span>
        </h2>
        <div className="row">
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/puss-1.webp">
            <img src="/img/works/puss-1-s.webp" width="1200" height="675" loading="lazy" alt={x("Puss in Boots presentation, slide 1")} />
          </button>
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/puss-2.webp">
            <img src="/img/works/puss-2-s.webp" width="1200" height="675" loading="lazy" alt={x("Puss in Boots presentation, slide 2")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/puss-3.webp">
            <img src="/img/works/puss-3-s.webp" width="1200" height="675" loading="lazy" alt={x("Puss in Boots presentation, slide 3")} />
          </button>
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/puss-4.webp">
            <img src="/img/works/puss-4-s.webp" width="1200" height="675" loading="lazy" alt={x("Puss in Boots presentation, slide 4")} />
          </button>
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/puss-5.webp">
            <img src="/img/works/puss-5-s.webp" width="1200" height="675" loading="lazy" alt={x("Puss in Boots presentation, slide 5")} />
          </button>
        </div>
      </div>
    </section>
    <section className="sec yellow" id="t-shirt-design">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("T-Shirt")}
          </span>
          {x(" Design")}
        </h2>
        <div className="rail">
          <button className="w cut" style={{"--ar": "0.7315"} as CSSProperties} data-full="/img/works/arel-sweet-white.webp">
            <img src="/img/works/arel-sweet-white-s.webp" width="760" height="1039" loading="lazy" alt={x("Arel Sweet Arel T-shirt, white on black")} />
          </button>
          <button className="w cut" style={{"--ar": "0.7322"} as CSSProperties} data-full="/img/works/arel-sweet-blue.webp">
            <img src="/img/works/arel-sweet-blue-s.webp" width="760" height="1038" loading="lazy" alt={x("Arel Sweet Arel T-shirt, blue")} />
          </button>
          <button className="w cut" style={{"--ar": "0.7379"} as CSSProperties} data-full="/img/works/arel-university-black.webp">
            <img src="/img/works/arel-university-black-s.webp" width="760" height="1030" loading="lazy" alt={x("Arel University T-shirt, black")} />
          </button>
          <button className="w cut" style={{"--ar": "0.7308"} as CSSProperties} data-full="/img/works/arel-sweet-gold.webp">
            <img src="/img/works/arel-sweet-gold-s.webp" width="760" height="1040" loading="lazy" alt={x("Arel Sweet Arel T-shirt, gold on black")} />
          </button>
          <button className="w cut" style={{"--ar": "0.7357"} as CSSProperties} data-full="/img/works/arel-university-blue.webp">
            <img src="/img/works/arel-university-blue-s.webp" width="760" height="1033" loading="lazy" alt={x("Arel University T-shirt, blue")} />
          </button>
          <button className="w cut" style={{"--ar": "0.7308"} as CSSProperties} data-full="/img/works/arelliyim.webp">
            <img src="/img/works/arelliyim-s.webp" width="760" height="1040" loading="lazy" alt={x("Arelliyim T-shirt")} />
          </button>
        </div>
      </div>
    </section>
    <section className="sec ink" id="ui-design">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("UI")}
          </span>
          {x(" Design")}
        </h2>
        <div className="row">
          <button className="w full" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/polly-lobby.webp">
            <img src="/img/works/polly-lobby-s.webp" width="1200" height="675" loading="lazy" alt={x("Polly game lobby interface")} />
          </button>
        </div>
      </div>
    </section>
    <div className="panels" role="navigation" aria-label={x("Work")}>
      <a className="panel blue" href={h("/illustration")}>
        <span className="pat"></span>
        <span className="fan" style={{"--sp": "1.2"} as CSSProperties}>
          <img src="/img/works/polly-more-than-one-s.webp" alt="" style={{"--ar": ".643"} as CSSProperties} />
          <img src="/img/works/polly-season-1-s.webp" alt="" style={{"--ar": ".719"} as CSSProperties} />
          <img src="/img/works/dean-on-the-highway-s.webp" alt="" style={{"--ar": "1", "--k": ".72"} as CSSProperties} />
        </span>
        <span className="tag y">
          {tag(x("Illustration"))}
        </span>
      </a>
      <a className="panel pink" href={h("/video")}>
        <span className="pat"></span>
        <span className="fan">
          <img src="/video/dexter.webp" alt="" style={{"--op": "50% 49%"} as CSSProperties} />
          <img src="/video/kusur.webp" alt="" style={{"--op": "50% 48%"} as CSSProperties} />
          <video src="/video/preview.mp4" poster="/video/preview.webp" autoPlay muted loop playsInline></video>
        </span>
        <span className="tag y">
          {tag(x("Video"))}
        </span>
      </a>
    </div>
    </main>
  );
}
