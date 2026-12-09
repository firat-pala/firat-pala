/**
 * Label text for Slackey / Chelsea Market tags. Neither font has İ, so each İ is
 * drawn as a plain I with a CSS dot (.dotted-i) and screen readers still get "İ".
 * Pass the label already in upper case: CSS upper-casing would not know Turkish.
 */
export default function TagText({ text }: { text: string }) {
  const parts = text.split("İ");
  if (parts.length === 1) return <>{text}</>;
  return (
    <span aria-label={text}>
      {parts.map((part, i) => (
        <span key={i} aria-hidden>
          {part}
          {i < parts.length - 1 && <span className="dotted-i">I</span>}
        </span>
      ))}
    </span>
  );
}
