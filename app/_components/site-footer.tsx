"use client";

import { useState } from "react";
import TagText from "./tag-text";
import { contact } from "./contact";
import type { Lang } from "../_i18n";

const COPY = {
  en: { before: "Got a ", mark: "story", after: " to tell?", copy: "Copy email", done: "Copied", place: "Istanbul, Türkiye" },
  tr: { before: "Anlatacak bir ", mark: "hikâyen", after: " mi var?", copy: "E-POSTAYI KOPYALA", done: "KOPYALANDI", place: "İstanbul, Türkiye" },
} as const;

export default function SiteFooter({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const [copied, setCopied] = useState(false);

  async function copyMail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      // No clipboard access: select the address so it can be copied by hand.
      const mail = document.getElementById("mail");
      if (mail) getSelection()?.selectAllChildren(mail);
    }
  }

  return (
    <footer className="end yellow">
      <div className="pat"></div>
      <div className="end-in">
        <h2>
          {t.before}
          <span className="mark">{t.mark}</span>
          {t.after}
        </h2>
        <p className="mail" id="mail">
          {contact.email}
        </p>
        <button className="tag r" id="copy" type="button" onClick={copyMail}>
          <TagText text={copied ? t.done : t.copy} />
        </button>
        <small>© 2026 Fırat Pala · {t.place}</small>
      </div>
    </footer>
  );
}
