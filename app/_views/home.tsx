// Built from the static design in firat-pala-yeni-site/site/index.html:
// same markup and classes; copy goes through x() so both languages share it.
import type { CSSProperties } from "react";
import { kit, type Lang } from "../_i18n";

const FILM = [
  "/img/works/pluribus-s.webp",
  "/img/works/toy-story-trailer-s.webp",
  "/img/works/fallout-s.webp",
  "/img/works/cm-join-clubs-s.webp",
  "/img/works/dexter-s.webp",
  "/img/works/yes-man-s.webp",
  "/img/works/incredibles-3-s.webp",
  "/img/works/liar-liar-s.webp",
  "/img/works/spider-man-4-s.webp",
  "/img/works/the-substance-s.webp",
  "/img/works/disney-s.webp",
  "/img/works/walter-white-s.webp",
  "/img/works/cm-movie-nights-s.webp",
  "/img/works/harley-s.webp",
  "/img/works/tickets-last-day-s.webp",
  "/img/works/disturbia-s.webp",
  "/img/works/toy-story-poster-s.webp",
  "/img/works/scott-pilgrim-1-s.webp",
];

// Each headline line fills the width; the Turkish lines are other lengths, so
// they carry their own size (a fraction of the width, like the design's).
const TR_LINES = ["0.1435", "0.1409", "0.1164"];

export default function HomeMain({ lang }: { lang: Lang }) {
  const { x, h, tag } = kit(lang);
  const line = (k: number) =>
    lang === "tr" ? ({ fontSize: `calc(var(--fw) * ${TR_LINES[k]})` } as CSSProperties) : undefined;
  return (
    <main className="home">
    <section className="open yellow">
      <div className="pat"></div>
      <div className="open-in">
        <p className="hello">
          {x("Hello, I'm Fırat")}
        </p>
        <h1 className="big" aria-label={x("Building stories visually, one frame at a time.")}>
          <span aria-hidden="true" style={line(0)}>
            {x("Building stories")}
          </span>
          <span aria-hidden="true" style={line(1)}>
            <b className="mark">
              {x("visually,")}
            </b>
            <i className="frame">
              <img src="/img/works/yes-man-s.webp" alt="" className="on" />
              <img src="/img/works/harley-s.webp" alt="" />
              <img src="/img/works/ice-age-s.webp" alt="" />
              <img src="/img/works/the-substance-s.webp" alt="" />
              <img src="/img/works/fallout-s.webp" alt="" />
              <img src="/img/works/disturbia-s.webp" alt="" />
              <img src="/img/works/disney-s.webp" alt="" />
              <img src="/img/works/liar-liar-s.webp" alt="" />
              <img src="/img/works/scott-pilgrim-1-s.webp" alt="" />
              <img src="/img/works/cm-find-film-s.webp" alt="" />
            </i>
            <b>
              {x("one")}
            </b>
          </span>
          <span aria-hidden="true" style={line(2)}>
            {x("frame at a time.")}
          </span>
        </h1>
        <ul className="strips roles">
          <li className="s-blue">
            <span>
              {x("2D Illustrator")}
            </span>
          </li>
          <li className="s-red">
            <span>
              {x("Graphic Designer")}
            </span>
          </li>
          <li className="s-ink">
            <span>
              {x("Motion Designer")}
            </span>
          </li>
        </ul>
      </div>
      <div className="film" id="film" aria-hidden="true">
        <div className="gate"></div>
        <div className="track" id="track">
          {/* Three copies: the strip runs on the middle one and rewinds to it unseen. */}
          {[0, 1, 2].flatMap((copy) =>
            FILM.map((src) => <img key={`${copy}-${src}`} src={src} alt="" />),
          )}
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
      <a className="panel red" href={h("/design")}>
        <span className="pat"></span>
        <span className="fan">
          <img src="/img/works/yes-man-s.webp" alt="" />
          <img src="/img/works/ice-age-s.webp" alt="" />
          <img src="/img/works/cm-find-film-s.webp" alt="" />
        </span>
        <span className="tag y">
          {tag(x("Design"))}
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
