"use client";

import { useRef, useState } from "react";
import { contact, socials } from "./contact";
import type { Lang } from "../_i18n";

const copy = {
  tr: {
    before: "Anlatacak bir ",
    mark: "hikâyen",
    after: " mi var?",
    copy: "E-POSTAYI KOPYALA",
    copied: "KOPYALANDI",
    place: "İstanbul, Türkiye",
  },
  en: {
    before: "Got a ",
    mark: "story",
    after: " to tell?",
    copy: "COPY EMAIL",
    copied: "COPIED",
    place: "Istanbul, Türkiye",
  },
};

export default function SiteFooter({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const mailRef = useRef<HTMLParagraphElement>(null);
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      // No clipboard access (http, old browser): select the address instead.
      if (mailRef.current) getSelection()?.selectAllChildren(mailRef.current);
    }
  }

  return (
    <footer className="band-end">
      <div className="pattern" />
      <div
        className="relative flex flex-col items-center px-4 text-center"
        style={{ paddingTop: "calc(64px + var(--cut))", paddingBottom: 104 }}
      >
        <h2 className="font-black leading-[1.05] tracking-[-0.03em] text-[clamp(32px,3.3vw,62px)]">
          {t.before}
          <span className="mark">{t.mark}</span>
          {t.after}
        </h2>
        <p
          ref={mailRef}
          className="mt-7 font-medium text-[clamp(17px,1.4vw,26px)] [overflow-wrap:anywhere] select-all"
        >
          {contact.email}
        </p>
        <button
          type="button"
          onClick={copyEmail}
          className="tag tag--red mt-[26px] text-[20px] px-[26px] py-[13px]"
        >
          {copied ? t.copied : t.copy}
        </button>
        <ul className="mt-14 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/85">
          {socials.map((s) => (
            <li key={s.href}>
              <a
                className="underline-offset-4 hover:underline"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <small className="mt-4 text-sm text-white/85">
          © {new Date().getFullYear()} Fırat Pala · {t.place}
        </small>
      </div>
    </footer>
  );
}
