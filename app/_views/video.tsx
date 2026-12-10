// Built from the static design in firat-pala-yeni-site/site/video.html:
// same markup and classes; copy goes through x() so both languages share it.
import type { CSSProperties } from "react";
import { kit, type Lang } from "../_i18n";

export default function VideoMain({ lang }: { lang: Lang }) {
  const { x, h, tag, fit } = kit(lang);
  return (
    <main className="cat">
    <div className="open pink">
      <div className="pat"></div>
      <div className="open-in">
        <h1 className="big" style={fit("video", {"--fs": "0.272", "--ml": "-.01em"})} aria-label={x("Video")}>
          <span aria-hidden="true">
            <b>
              {x("Video")}
            </b>
            <i className="frame">
              <video src="/video/preview.mp4" poster="/video/preview.webp" autoPlay muted loop playsInline></video>
            </i>
          </span>
        </h1>
        <ul className="strips">
          <li className="s-blue">
            <a href="#sinepalace">
              {x("SinePalace")}
            </a>
          </li>
          <li className="s-ink">
            <a href="#cinemention">
              {x("CineMention")}
            </a>
          </li>
        </ul>
      </div>
    </div>
    <section className="sec blue" id="sinepalace">
      <div className="sec-in">
        <h2>
          {x("Sine")}
          <span className="mark">
            {x("Palace")}
          </span>
        </h2>
        <div className="shorts">
          <div className="v" style={{"--ar": "0.5625"} as CSSProperties}>
            <video src="/video/volkan.mp4" poster="/video/volkan.webp" preload="none" playsInline aria-label={x("SinePalace short about Volkan and The Simpsons")}></video>
            <button className="play" aria-label={x("Play SinePalace short about Volkan and The Simpsons")}>
              <span className="tag r">
                {tag(x("Play"))}
              </span>
            </button>
          </div>
          <div className="v" style={{"--ar": "0.5625"} as CSSProperties}>
            <video src="/video/kusur.mp4" poster="/video/kusur.webp" preload="none" playsInline aria-label={x("SinePalace short about character flaws")}></video>
            <button className="play" aria-label={x("Play SinePalace short about character flaws")}>
              <span className="tag r">
                {tag(x("Play"))}
              </span>
            </button>
          </div>
          <div className="v" style={{"--ar": "0.5625"} as CSSProperties}>
            <video src="/video/dexter.mp4" poster="/video/dexter.webp" preload="none" playsInline aria-label={x("SinePalace short, Dexter review")}></video>
            <button className="play" aria-label={x("Play SinePalace short, Dexter review")}>
              <span className="tag r">
                {tag(x("Play"))}
              </span>
            </button>
          </div>
          <div className="v" style={{"--ar": "0.5625"} as CSSProperties}>
            <video src="/video/it-welcome-to-derry.mp4" poster="/video/it-welcome-to-derry.webp" preload="none" playsInline aria-label={x("SinePalace short, IT: Welcome to Derry")}></video>
            <button className="play" aria-label={x("Play SinePalace short, IT: Welcome to Derry")}>
              <span className="tag r">
                {tag(x("Play"))}
              </span>
            </button>
          </div>
          <div className="v" style={{"--ar": "0.5625"} as CSSProperties}>
            <video src="/video/the-mist.mp4" poster="/video/the-mist.webp" preload="none" playsInline aria-label={x("SinePalace short, The Mist")}></video>
            <button className="play" aria-label={x("Play SinePalace short, The Mist")}>
              <span className="tag r">
                {tag(x("Play"))}
              </span>
            </button>
          </div>
          {/* Sixth place, kept for the next short: copy one of the blocks above in its place. */}
          <div className="v soon" style={{"--ar": ".5625"} as CSSProperties}>
            <span className="tag y">
              {tag(x("Coming soon"))}
            </span>
          </div>
        </div>
        <div className="v wide" style={{"--ar": "1.7778"} as CSSProperties}>
          <video src="/video/sinepalace-posts.mp4" poster="/video/sinepalace-posts.webp" autoPlay muted loop playsInline aria-label={x("SinePalace posts in motion")}></video>
        </div>
      </div>
    </section>
    <section className="sec yellow" id="cinemention">
      <div className="sec-in">
        <div className="reel flip">
          <div className="lead-v">
            <h2>
              {x("Cine")}
              <span className="mark">
                {x("Mention")}
              </span>
            </h2>
            <div className="v" style={{"--ar": "1.7778"} as CSSProperties}>
              <video src="/video/cinepersona.mp4" poster="/video/cinepersona.webp" preload="none" playsInline aria-label={x("CinePersona product video")}></video>
              <button className="play" aria-label={x("Play CinePersona product video")}>
                <span className="tag r">
                  {tag(x("Play"))}
                </span>
              </button>
            </div>
          </div>
          <div className="v" style={{"--ar": "0.5625"} as CSSProperties}>
            <video src="/video/cinemention-1.mp4" poster="/video/cinemention-1.webp" preload="none" playsInline aria-label={x("CineMention short, films for you")}></video>
            <button className="play" aria-label={x("Play CineMention short, films for you")}>
              <span className="tag r">
                {tag(x("Play"))}
              </span>
            </button>
          </div>
          <div className="v" style={{"--ar": "0.5625"} as CSSProperties}>
            <video src="/video/cinemention-2.mp4" poster="/video/cinemention-2.webp" preload="none" playsInline aria-label={x("CineMention short, weekend night")}></video>
            <button className="play" aria-label={x("Play CineMention short, weekend night")}>
              <span className="tag r">
                {tag(x("Play"))}
              </span>
            </button>
          </div>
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
    </div>
    </main>
  );
}
