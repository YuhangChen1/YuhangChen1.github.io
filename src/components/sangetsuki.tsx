import { motto } from "@/data/site";

// Artwork built around the 山月記 quote in content/home.md (`note`, `noteEmphasis`, `noteTranslation`, `noteSourceEn`).
// The Japanese text uses the subset fonts in public/fonts, which only contain the characters of this quote.

function Emphasized({ text }: { text: string }) {
  return Array.from(text).map((char, index) =>
    motto.emphasis.includes(char) ? <em key={index}>{char}</em> : char,
  );
}

export function Seal({ small = false }: { small?: boolean }) {
  return (
    <span className={`seal${small ? " seal--small" : ""}`} lang="ja" aria-hidden="true">
      <span>山</span>
      <span>月</span>
    </span>
  );
}

export function MottoScroll() {
  return (
    <div className="motto">
      <span className="motto-moon" aria-hidden="true" />
      <figure className="motto-figure">
        <blockquote className="motto-text" lang="ja">
          {motto.columns.map((column, index) => (
            <span key={column} className={`motto-column${index === 0 ? " motto-column--first" : ""}`}>
              <Emphasized text={column} />
            </span>
          ))}
        </blockquote>
        <figcaption className="motto-source">
          <span lang="ja">{motto.source}</span>
          <Seal />
        </figcaption>
      </figure>
      {motto.translation ? (
        <p className="motto-translation">
          {motto.translation}
          {motto.sourceEn ? <span>— {motto.sourceEn}</span> : null}
        </p>
      ) : null}
    </div>
  );
}

export function MottoLine() {
  return (
    <figure className="motto-line">
      <blockquote lang="ja"><Emphasized text={motto.text} /></blockquote>
      <figcaption>
        <span lang="ja">{motto.source}</span>
        <Seal small />
      </figcaption>
    </figure>
  );
}

// Faint brush calligraphy of the quote behind the page, visible in the margins beside the content.
export function InkBackdrop() {
  const text = motto.text.replace(/[「」]/g, "");
  return (
    <div className="ink-backdrop" aria-hidden="true">
      <p lang="ja">{Array.from({ length: 6 }, () => text).join("　")}</p>
    </div>
  );
}

export function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <span className="hero-glyph hero-glyph--tama" lang="ja">珠</span>
      <span className="hero-glyph hero-glyph--kawara" lang="ja">瓦</span>
      <svg className="hero-mountains" viewBox="0 0 1440 220" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ridge-wash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.16" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="hero-ridge hero-ridge--far"
          fill="url(#ridge-wash)"
          d="M0 150 C 90 128 170 92 260 104 S 420 52 540 84 S 700 132 820 96 S 1010 30 1130 70 S 1330 118 1440 92 L 1440 220 L 0 220 Z"
        />
        <path
          className="hero-ridge hero-ridge--near"
          fill="url(#ridge-wash)"
          d="M0 186 C 130 160 250 170 370 150 S 590 182 740 160 S 980 118 1110 150 S 1330 184 1440 164 L 1440 220 L 0 220 Z"
        />
      </svg>
    </div>
  );
}
