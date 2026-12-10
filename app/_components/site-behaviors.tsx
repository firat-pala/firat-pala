"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import TagText from "./tag-text";
import type { Lang } from "../_i18n";

const COPY = {
  en: { viewer: "Work viewer", back: "Back", next: "Next", close: "Close" },
  tr: { viewer: "İş görüntüleyici", back: "GERİ", next: "İLERİ", close: "KAPAT" },
} as const;

/**
 * The design's site.js, run again on every page: the changing poster in the
 * headline, the film strip, the work viewer and the videos. Every timer and
 * listener is removed when the page changes.
 */
export default function SiteBehaviors({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const t = COPY[lang];

  useEffect(() => {
    const $ = <T extends Element>(s: string) => document.querySelector<T>(`main ${s}`);
    const $$ = <T extends Element>(s: string) => [...document.querySelectorAll<T>(`main ${s}`)];
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const timers: number[] = [];
    const undo: (() => void)[] = [];
    const on = (el: EventTarget, type: string, fn: EventListener) => {
      el.addEventListener(type, fn);
      undo.push(() => el.removeEventListener(type, fn));
    };

    // Poster inside the headline: hard cut to the next image every second.
    const frame = $<HTMLElement>(".frame");
    const posters = frame ? [...frame.querySelectorAll("img")] : [];
    if (frame && posters.length && !calm) {
      let i = Math.max(0, posters.findIndex((p) => p.classList.contains("on")));
      timers.push(
        window.setInterval(() => {
          if (frame.matches(":hover")) return;
          posters[i].className = "";
          i = (i + 1) % posters.length;
          posters[i].className = "on";
        }, 1000),
      );
    }

    // Film strip: the track holds the pictures three times (see home.tsx); it
    // starts on the middle set, steps one picture at a time and rewinds unseen.
    const track = $<HTMLElement>("#track");
    const film = $<HTMLElement>("#film");
    if (track && film) {
      const n = track.children.length / 3;
      let i = n;
      const go = () => track.style.setProperty("--i", String(i));
      const jump = () => {
        track.style.transition = "none";
        go();
        void track.offsetWidth;
        track.style.transition = "";
      };
      jump();
      if (!calm)
        timers.push(
          window.setInterval(() => {
            if (film.matches(":hover")) return;
            i++;
            go();
            if (i === 2 * n)
              timers.push(
                window.setTimeout(() => {
                  i = n;
                  jump();
                }, 600),
              );
          }, 1700),
        );
    }

    // Viewer: click any work to see it large; arrow keys move on, Esc closes.
    const d = dialog.current;
    const works = $$<HTMLButtonElement>(".w");
    if (d && works.length) {
      const img = d.querySelector("img")!;
      const cap = d.querySelector("p")!;
      let at = 0;
      const show = (k: number) => {
        at = (k + works.length) % works.length;
        const thumb = works[at].querySelector("img");
        img.src = works[at].dataset.full ?? "";
        img.alt = thumb?.alt ?? "";
        cap.textContent = thumb?.alt ?? "";
      };
      works.forEach((w, k) =>
        on(w, "click", () => {
          show(k);
          d.showModal();
          document.documentElement.style.overflow = "hidden";
        }),
      );
      on(d, "close", () => {
        document.documentElement.style.overflow = "";
        img.removeAttribute("src");
        works[at]?.scrollIntoView({ block: "nearest", behavior: "instant" });
      });
      on(d, "click", (e) => {
        const target = (e.target as HTMLElement).closest<HTMLElement>("[data-go],[data-x],figure") ?? (e.target as HTMLElement);
        if (target.dataset.go) show(at + Number(target.dataset.go));
        else if ("x" in target.dataset || target.tagName === "FIGURE" || target === img) d.close();
      });
      on(d, "keydown", (e) => {
        const key = (e as KeyboardEvent).key;
        if (key === "ArrowRight") show(at + 1);
        if (key === "ArrowLeft") show(at - 1);
      });
      undo.push(() => {
        if (d.open) d.close();
      });
    }

    // Videos: looping ones play muted on their own; the rest wait for Play,
    // then play with sound, one at a time.
    const vids = $$<HTMLVideoElement>("video");
    vids
      .filter((v) => v.autoplay)
      .forEach((v) => {
        v.muted = true;
        if (!calm) v.play().catch(() => {});
      });
    $$<HTMLButtonElement>(".v .play").forEach((b) =>
      on(b, "click", () => {
        const box = b.parentElement!;
        const v = box.querySelector("video")!;
        box.classList.add("on");
        v.controls = true;
        v.play().catch(() => {});
        v.focus();
      }),
    );
    vids
      .filter((v) => !v.loop)
      .forEach((v) =>
        on(v, "play", () =>
          vids.forEach((o) => {
            if (o !== v && !o.loop) o.pause();
          }),
        ),
      );

    return () => {
      timers.forEach((id) => {
        clearInterval(id);
        clearTimeout(id);
      });
      undo.forEach((fn) => fn());
    };
  }, [pathname]);

  return (
    <dialog ref={dialog} aria-label={t.viewer}>
      <div className="view">
        <figure>
          {/* src and alt are set when a work opens */}
          <img alt="" />
        </figure>
        <div className="view-bar">
          <p></p>
          <div>
            <button className="tag y" data-go="-1" type="button">
              <TagText text={t.back} />
            </button>
            <button className="tag y" data-go="1" type="button">
              <TagText text={t.next} />
            </button>
            <button className="tag r" data-x="" type="button">
              <TagText text={t.close} />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
