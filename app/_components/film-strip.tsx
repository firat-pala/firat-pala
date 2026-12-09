"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export type Frame = { src: string; alt: string };

const STEP_MS = 1700; // one frame per step
const SLIDE_MS = 500; // matches the .film-track transition

/**
 * The strip holds three copies of the frames and starts on the middle copy.
 * When it reaches the third copy it jumps back by one copy with the transition
 * off, so the loop never visibly rewinds.
 */
export default function FilmStrip({
  frames,
  href,
  label,
}: {
  frames: Frame[];
  /** Where the strip leads: the designs page in the page's language. */
  href: string;
  label: string;
}) {
  const filmRef = useRef<HTMLAnchorElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const film = filmRef.current;
    const track = trackRef.current;
    if (!film || !track) return;

    const n = frames.length;
    let i = n;
    const show = () => track.style.setProperty("--i", String(i));
    show();

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rewind: number | undefined;
    const timer = window.setInterval(() => {
      if (film.matches(":hover, :focus-visible")) return;
      i += 1;
      show();
      if (i === 2 * n) {
        rewind = window.setTimeout(() => {
          track.style.transition = "none";
          i = n;
          show();
          void track.offsetWidth; // apply the jump before the transition comes back
          track.style.transition = "";
        }, SLIDE_MS + 100);
      }
    }, STEP_MS);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(rewind);
    };
  }, [frames.length]);

  return (
    <Link ref={filmRef} href={href} className="film" aria-label={label}>
      <div ref={trackRef} className="film-track" style={{ "--i": frames.length } as React.CSSProperties}>
        {[0, 1, 2].flatMap((copy) =>
          frames.map((f) => (
            <div key={`${copy}-${f.src}`} className="film-frame" aria-hidden={copy !== 1}>
              <Image src={f.src} alt={copy === 1 ? f.alt : ""} width={640} height={800} sizes="300px" />
            </div>
          )),
        )}
      </div>
      <div className="film-gate" />
    </Link>
  );
}
