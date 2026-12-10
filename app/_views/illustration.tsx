// Built from the static design in firat-pala-yeni-site/site/illustration.html:
// same markup and classes; copy goes through x() so both languages share it.
import type { CSSProperties } from "react";
import { kit, type Lang } from "../_i18n";

export default function IllustrationMain({ lang }: { lang: Lang }) {
  const { x, h, tag, fit } = kit(lang);
  return (
    <main className="cat">
    <div className="open ink">
      <div className="pat"></div>
      <div className="open-in">
        <h1 className="big" style={fit("illustration", {"--fs": "0.161"})} aria-label={x("Illustration")}>
          <span aria-hidden="true">
            <b>
              {x("Illustration")}
            </b>
            <i className="frame">
              <img src="/img/works/polly-more-than-one-s.webp" alt="" className="on" />
              <img src="/img/works/cole-sheet-s.webp" alt="" />
              <img src="/img/works/beryl-s.webp" alt="" />
              <img src="/img/works/miniapolis-s.webp" alt="" />
              <img src="/img/works/polly-hammer-s.webp" alt="" />
              <img src="/img/works/dave-sheet-s.webp" alt="" />
              <img src="/img/works/lieche-s.webp" alt="" />
              <img src="/img/works/polly-season-1-s.webp" alt="" />
            </i>
          </span>
        </h1>
        <ul className="strips">
          <li className="s-yellow">
            <a href="#character-design">
              {x("Character Design")}
            </a>
          </li>
          <li className="s-pink">
            <a href="#album-cover-art">
              {x("Album Cover Art")}
            </a>
          </li>
          <li className="s-red">
            <a href="#illustration">
              {x("Illustration")}
            </a>
          </li>
          <li className="s-blue">
            <a href="#storyboard">
              {x("Storyboard")}
            </a>
          </li>
        </ul>
      </div>
    </div>
    <section className="sec yellow" id="character-design">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("Character")}
          </span>
          {x(" Design")}
        </h2>
        <div className="row">
          <button className="w cut" style={{"--ar": "0.6661"} as CSSProperties} data-full="/img/works/plaid-portrait.webp">
            <img src="/img/works/plaid-portrait-s.webp" width="760" height="1141" loading="lazy" alt={x("Plaid shirt portrait")} />
          </button>
          <button className="w" style={{"--ar": "0.7771"} as CSSProperties} data-full="/img/works/cole-sheet.webp">
            <img src="/img/works/cole-sheet-s.webp" width="760" height="978" loading="lazy" alt={x("Cole character sheet")} />
          </button>
          <button className="w" style={{"--ar": "0.6597"} as CSSProperties} data-full="/img/works/lieche.webp">
            <img src="/img/works/lieche-s.webp" width="760" height="1152" loading="lazy" alt={x("Lieche villain design")} />
          </button>
        </div>
        <div className="row">
          <button className="w sq" style={{"--ar": "1.1276"} as CSSProperties} data-full="/img/works/station-main.webp">
            <img src="/img/works/station-main-s.webp" width="760" height="674" loading="lazy" alt={x("The Station, main character concept art")} />
          </button>
          <button className="w sq" style={{"--ar": "0.9974"} as CSSProperties} data-full="/img/works/yepyeni-lezzetler.webp">
            <img src="/img/works/yepyeni-lezzetler-s.webp" width="760" height="762" loading="lazy" alt={x("Yepyeni Lezzetler character")} />
          </button>
          <button className="w sq" style={{"--ar": "1.0256"} as CSSProperties} data-full="/img/works/cat-robot.webp">
            <img src="/img/works/cat-robot-s.webp" width="760" height="741" loading="lazy" alt={x("Cat robot character design")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "0.7183"} as CSSProperties} data-full="/img/works/polly-season-1.webp">
            <img src="/img/works/polly-season-1-s.webp" width="760" height="1058" loading="lazy" alt={x("Polly, season 1 suit")} />
          </button>
          <button className="w" style={{"--ar": "0.7266"} as CSSProperties} data-full="/img/works/polly-hammer.webp">
            <img src="/img/works/polly-hammer-s.webp" width="760" height="1046" loading="lazy" alt={x("Polly with the hammer")} />
          </button>
          <button className="w" style={{"--ar": "0.6424"} as CSSProperties} data-full="/img/works/polly-more-than-one.webp">
            <img src="/img/works/polly-more-than-one-s.webp" width="760" height="1183" loading="lazy" alt={x("Polly, More Than One")} />
          </button>
          <button className="w" style={{"--ar": "0.7502"} as CSSProperties} data-full="/img/works/beryl.webp">
            <img src="/img/works/beryl-s.webp" width="760" height="1013" loading="lazy" alt={x("Beryl character design")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "0.715"} as CSSProperties} data-full="/img/works/dave-sheet.webp">
            <img src="/img/works/dave-sheet-s.webp" width="760" height="1063" loading="lazy" alt={x("Dave character sheet")} />
          </button>
          <button className="w" style={{"--ar": "1.4493"} as CSSProperties} data-full="/img/works/diego-sheet.webp">
            <img src="/img/works/diego-sheet-s.webp" width="1200" height="828" loading="lazy" alt={x("Diego character sheet")} />
          </button>
        </div>
        <div className="row">
          <button className="w full" style={{"--ar": "2.3697"} as CSSProperties} data-full="/img/works/kids-lineup.webp">
            <img src="/img/works/kids-lineup-s.webp" width="2000" height="844" loading="lazy" alt={x("Kids line-up")} />
          </button>
        </div>
      </div>
    </section>
    <section className="sec ink" id="album-cover-art">
      <div className="sec-in">
        <h2>
          {x("Album ")}
          <span className="mark">
            {x("Cover")}
          </span>
          {x(" Art")}
        </h2>
        <div className="row">
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/dean-on-the-highway.webp">
            <img src="/img/works/dean-on-the-highway-s.webp" width="760" height="760" loading="lazy" alt={x("Dean on the Highway album cover")} />
          </button>
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/ravenhead-stranger.webp">
            <img src="/img/works/ravenhead-stranger-s.webp" width="760" height="760" loading="lazy" alt={x("Ravenhead Stranger album cover")} />
          </button>
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/coles-bogus-journey.webp">
            <img src="/img/works/coles-bogus-journey-s.webp" width="760" height="760" loading="lazy" alt={x("Cole's Bogus Journey album cover")} />
          </button>
          <button className="w sq" style={{"--ar": "1"} as CSSProperties} data-full="/img/works/let-there-be-light.webp">
            <img src="/img/works/let-there-be-light-s.webp" width="760" height="760" loading="lazy" alt={x("Let There Be Light album cover")} />
          </button>
        </div>
      </div>
    </section>
    <section className="sec red" id="illustration">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("Illustration")}
          </span>
        </h2>
        <div className="row">
          <button className="w full" style={{"--ar": "2.907"} as CSSProperties} data-full="/img/works/palazingo.webp">
            <img src="/img/works/palazingo-s.webp" width="2000" height="688" loading="lazy" alt={x("Palazingo concept art")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "1.7778"} as CSSProperties} data-full="/img/works/polly-christmas.webp">
            <img src="/img/works/polly-christmas-s.webp" width="1200" height="675" loading="lazy" alt={x("Polly Christmas")} />
          </button>
          <button className="w" style={{"--ar": "1.4068"} as CSSProperties} data-full="/img/works/polly-scene.webp">
            <img src="/img/works/polly-scene-s.webp" width="1200" height="853" loading="lazy" alt={x("Polly concept scene")} />
          </button>
        </div>
        <div className="row">
          <button className="w" style={{"--ar": "0.681"} as CSSProperties} data-full="/img/works/miniapolis.webp">
            <img src="/img/works/miniapolis-s.webp" width="760" height="1116" loading="lazy" alt={x("Diego and The Miniapolis concept art")} />
          </button>
          <button className="w" style={{"--ar": "2"} as CSSProperties} data-full="/img/works/three-friends.webp">
            <img src="/img/works/three-friends-s.webp" width="2000" height="1000" loading="lazy" alt={x("Three friends scene")} />
          </button>
        </div>
        <div className="row">
          <button className="w full" style={{"--ar": "2.6247"} as CSSProperties} data-full="/img/works/polly-multiverse.webp">
            <img src="/img/works/polly-multiverse-s.webp" width="2000" height="762" loading="lazy" alt={x("Polly multiverse banner")} />
          </button>
        </div>
        <div className="row">
          <button className="w cut" style={{"--ar": "1.7623"} as CSSProperties} data-full="/img/works/four-friends.webp">
            <img src="/img/works/four-friends-s.webp" width="1186" height="673" loading="lazy" alt={x("Four friends")} />
          </button>
          <button className="w cut" style={{"--ar": "0.7925"} as CSSProperties} data-full="/img/works/hat-character.webp">
            <img src="/img/works/hat-character-s.webp" width="760" height="959" loading="lazy" alt={x("Hat character with notepad")} />
          </button>
        </div>
      </div>
    </section>
    <section className="sec blue" id="storyboard">
      <div className="sec-in">
        <h2>
          <span className="mark">
            {x("Storyboard")}
          </span>
        </h2>
        <div className="row">
          <button className="w full" style={{"--ar": "1.4406"} as CSSProperties} data-full="/img/works/storyboard.webp">
            <img src="/img/works/storyboard-s.webp" width="1200" height="833" loading="lazy" alt={x("Diego and The Miniapolis storyboard")} />
          </button>
        </div>
      </div>
    </section>
    <div className="panels" role="navigation" aria-label={x("Work")}>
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
