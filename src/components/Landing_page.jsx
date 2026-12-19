import { useRef } from 'react';
import Board from './Board.jsx';
import SiteHeader from './SiteHeader.jsx';
import { BORDER_COLORS } from '../lib/boardData.js';
import '../Styles/Landing.css';

const STEPS = [
  {
    number: '01',
    title: 'Read the mockups',
    color: '#e3a008',
    wash: '#fbf0cb',
    text: 'Five sample notes are already on the desk — a diary entry, a to-do list, an overheard line and two ideas. Everything is out in the open.',
  },
  {
    number: '02',
    title: 'Flip to live mode',
    color: '#ea6042',
    wash: '#fde3d9',
    text: 'The writing tray slides in. Jot a note, give it a headline if you like, and pick one of six border colors.',
  },
  {
    number: '03',
    title: 'Pin it. Drag it.',
    color: '#128f84',
    wash: '#d9f1ec',
    text: 'Hit Pin sticker and it lands on the board. Move any card with a mouse, a finger or the arrow keys — it stays where you drop it.',
  },
  {
    number: '04',
    title: 'Refresh to tidy up',
    color: '#4468e6',
    wash: '#e1e8ff',
    text: 'Reload the page and your stickers vanish. The original mockups snap right back to their starting spots, good as new.',
  },
];

const TICKER_ITEMS = [
  'Diary entries',
  'Trello-ish cards',
  'Six border colors',
  'Draggable stickers',
  'Session-only notes',
  'Refresh-safe mockups',
];

function TickerGroup() {
  return (
    <span className="ticker-group">
      {TICKER_ITEMS.map((item) => (
        <span className="ticker-item" key={item}>
          {item}
          <span className="ticker-star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </span>
  );
}

function SectionHeading({ eyebrow, title, children, align = 'split' }) {
  return (
    <div className={`section-heading ${align === 'center' ? 'is-center' : ''}`}>
      <div>
        <p className="eyebrow">
          <span className="eyebrow-mark" aria-hidden="true">
            ✦
          </span>
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {children && <div className="section-heading-side">{children}</div>}
    </div>
  );
}

export default function LandingPage() {
  const boardRef = useRef(null);

  const enterLive = () => boardRef.current?.enterLive();
  const showShowcase = () => boardRef.current?.showShowcase();

  return (
    <div className="ws-page" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader onEnterLive={enterLive} />

      <main id="main">
        {/* ============================ HERO ============================ */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="ws-container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="eyebrow-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                A diary that behaves like a board
              </p>

              <h1 id="hero-title" className="hero-title">
                Write it down.
                <br />
                <span className="hero-title-em">
                  Pin it{' '}
                  <span className="scribble-word">
                    anywhere
                    <svg viewBox="0 0 240 22" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M5 15C44 5 97 4 138 10c37 5 68 4 97-2" />
                      <path d="M18 20c39-6 78-6 117-2 26 3 48 2 74-2" />
                    </svg>
                  </span>
                </span>
              </h1>

              <p className="hero-lede">
                WriteSpace is a tiny writing desk that lives in your browser. Scribble diary notes
                and to-do cards, pick a sticker with a colored border, then drag everything exactly
                where it feels right.
              </p>

              <div className="hero-actions">
                <button type="button" className="btn btn--ink" onClick={enterLive}>
                  Start writing — it’s live
                  <span className="btn-glyph" aria-hidden="true">
                    ✎
                  </span>
                </button>
                <a className="btn btn--ghost" href="#how">
                  See how it works
                  <span className="btn-arrow" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>

              <ul className="hero-facts" aria-label="WriteSpace at a glance">
                <li>
                  <strong>5</strong> mockups already pinned
                </li>
                <li>
                  <strong>0</strong> sign-ups
                </li>
                <li>
                  <strong>∞</strong> fresh starts
                </li>
              </ul>
            </div>

            <div className="hero-visual">
              <div className="drag-doodle" aria-hidden="true">
                <span>go on, drag them</span>
                <svg viewBox="0 0 72 38" width="72" height="38" fill="none">
                  <path d="M3 8c14 1 28 7 39 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M31 25l11 3 3-11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <Board ref={boardRef} />
            </div>
          </div>
        </section>

        {/* ============================ TICKER ============================ */}
        <div className="ticker-wrap" aria-hidden="true">
          <div className="ticker">
            <div className="ticker-track">
              <TickerGroup />
              <TickerGroup />
            </div>
          </div>
        </div>

        {/* ============================ HOW IT WORKS ============================ */}
        <section className="section how" id="how" aria-labelledby="how-title">
          <div className="ws-container">
            <SectionHeading eyebrow="How the desk works" title={<span id="how-title">Four small moves. That’s the whole app.</span>}>
              <p>
                No onboarding tour, no empty dashboard. The board is the landing page — poke at it,
                then make it yours for as long as this tab stays open.
              </p>
            </SectionHeading>

            <ol className="steps-grid">
              {STEPS.map((step) => (
                <li
                  className="step-card"
                  key={step.number}
                  style={{ '--step-color': step.color, '--step-wash': step.wash }}
                >
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className="step-stitch" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================ MODES ============================ */}
        <section className="section modes" id="modes" aria-labelledby="modes-title">
          <div className="ws-container">
            <SectionHeading eyebrow="Showcase vs live" title={<span id="modes-title">Two ways to sit at the same desk.</span>}>
              <p>
                Stay in showcase mode to admire the mockups, or switch to live mode and start
                pinning thoughts of your own.
              </p>
            </SectionHeading>

            <div className="modes-grid">
              <article className="mode-card mode-card--showcase">
                <div className="mode-topline">
                  <span className="mode-pill">Showcase mode</span>
                  <span className="mode-aside">the shop window</span>
                </div>
                <h3>
                  Just the mockups.
                  <br />
                  Still yours to move.
                </h3>
                <p className="mode-copy">
                  The page opens looking lived-in: a diary page, a three-item to-do list, a line
                  overheard on the train and two half-formed ideas — every card outlined in a
                  different color.
                </p>
                <ul className="mode-list">
                  <li>
                    <span aria-hidden="true">✓</span> Five pre-written mockups, exposed from the first second
                  </li>
                  <li>
                    <span aria-hidden="true">✓</span> Drag them around or nudge them with arrow keys
                  </li>
                  <li>
                    <span aria-hidden="true">✓</span> Refresh the page and they return to their original spots
                  </li>
                </ul>

                <div className="showcase-mini" aria-hidden="true">
                  <span className="mini-card mini-card--marigold">
                    <i />
                    <i />
                  </span>
                  <span className="mini-card mini-card--coral">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="mini-card mini-card--teal">
                    <i />
                    <i />
                  </span>
                  <span className="mini-card mini-card--violet">
                    <i />
                  </span>
                </div>

                <button type="button" className="btn btn--outline mode-btn" onClick={showShowcase}>
                  Show me the showcase
                  <span className="btn-arrow" aria-hidden="true">
                    ↑
                  </span>
                </button>
              </article>

              <article className="mode-card mode-card--live">
                <div className="mode-topline">
                  <span className="mode-pill mode-pill--live">
                    <span className="live-dot" aria-hidden="true" />
                    Live mode
                  </span>
                  <span className="mode-aside mode-aside--dark">your turn at the desk</span>
                </div>
                <h3>
                  Write a little.
                  <br />
                  Pin it somewhere.
                </h3>
                <p className="mode-copy">
                  A writing tray appears above the board. Type a diary line or a tiny to-do, pick a
                  border color and press Pin sticker. Your note joins the mockups and can be dragged,
                  edited or removed.
                </p>
                <ul className="mode-list mode-list--dark">
                  <li>
                    <span aria-hidden="true">✓</span> Write as many session stickers as you like
                  </li>
                  <li>
                    <span aria-hidden="true">✓</span> Six border colors: marigold, coral, teal, cobalt, violet, rose
                  </li>
                  <li>
                    <span aria-hidden="true">✓</span> Edit or delete your own notes; refresh wipes them clean
                  </li>
                </ul>

                <div className="live-mini" aria-hidden="true">
                  <div className="live-mini-head">
                    <span>New sticker</span>
                    <span className="live-mini-dots">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                  <div className="live-mini-field">
                    <span className="live-mini-title">Today, on paper</span>
                    <span className="live-mini-line" />
                    <span className="live-mini-line live-mini-line--short" />
                  </div>
                  <div className="live-mini-foot">
                    <span className="live-mini-pill">Pin sticker ↗</span>
                  </div>
                </div>

                <button type="button" className="btn btn--cream mode-btn" onClick={enterLive}>
                  Enter live mode
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* ============================ DETAILS / BENTO ============================ */}
        <section className="section details" id="details" aria-labelledby="details-title">
          <div className="ws-container">
            <SectionHeading eyebrow="Why it feels nice" title={<span id="details-title">A notebook with a little more bounce.</span>}>
              <p>
                Small, deliberate details make WriteSpace feel like stationery you can push around
                instead of another form to fill in.
              </p>
            </SectionHeading>

            <div className="bento">
              <article className="bento-card bento-card--diary">
                <div className="bento-tag-row">
                  <span className="bento-tag">Diary, but movable</span>
                  <span className="bento-stamp">Tue · 14</span>
                </div>
                <h3>Write like a journal. Arrange like a pinboard.</h3>
                <p>
                  A page of ruled lines meets a desk you can rearrange. Start with a small win, an
                  overheard sentence or the thing you keep meaning to remember — then put it wherever
                  it belongs.
                </p>
                <div className="diary-lines">
                  <span className="diary-hand">Wrote three pages before checking my phone.</span>
                  <span className="diary-hand diary-hand--muted">The blank page blinked first.</span>
                </div>
              </article>

              <article className="bento-card bento-card--todo">
                <span className="bento-tag">Trello-ish, minus setup</span>
                <h3>Cards for the three tiny things.</h3>
                <ul className="bento-checklist">
                  <li className="is-done">
                    <span aria-hidden="true">✓</span> Draft the letter
                  </li>
                  <li className="is-done">
                    <span aria-hidden="true">✓</span> Water the basil
                  </li>
                  <li>
                    <span aria-hidden="true" /> Send the email
                  </li>
                </ul>
                <p className="bento-small">Mockups look like lists. Live mode keeps things just as simple.</p>
              </article>

              <article className="bento-card bento-card--colors">
                <span className="bento-tag">Border wardrobe</span>
                <h3>Six colors. Zero debate.</h3>
                <div className="color-wardrobe">
                  {BORDER_COLORS.map((color) => (
                    <span
                      key={color.id}
                      className="wardrobe-item"
                      style={{ '--swatch': color.border, '--swatch-wash': color.wash }}
                    >
                      <i aria-hidden="true" />
                      {color.name}
                    </span>
                  ))}
                </div>
              </article>

              <article className="bento-card bento-card--keys">
                <span className="bento-tag">Any input</span>
                <h3>Mouse, finger or arrow keys.</h3>
                <div className="keycaps" aria-hidden="true">
                  <kbd className="keycap">↑</kbd>
                  <kbd className="keycap">←</kbd>
                  <kbd className="keycap">↓</kbd>
                  <kbd className="keycap">→</kbd>
                </div>
                <p className="bento-small">
                  Focus any sticker with Tab, then nudge it around the board. Hold Shift for bigger
                  steps.
                </p>
              </article>

              <article className="bento-card bento-card--privacy">
                <div className="privacy-copy">
                  <span className="bento-tag">No cloud, no clutter</span>
                  <h3>Nothing leaves this tab.</h3>
                  <p>
                    No account, no sign-up, no server, no cookies. Your notes live in ordinary React
                    state for this visit only, and keys never touch anything but your own keyboard.
                  </p>
                </div>
                <div className="privacy-stamp" aria-hidden="true">
                  <span>LOCAL ONLY</span>
                  <small>this tab · this visit</small>
                </div>
              </article>

              <article className="bento-card bento-card--refresh">
                <span className="bento-tag">Refresh = clean slate</span>
                <h3>Your desk tidies itself.</h3>
                <p>
                  Reload the page and the five mockups return to their starting positions. Nothing
                  you wrote sticks around — which is the whole point.
                </p>
                <div className="refresh-doodle" aria-hidden="true">
                  <svg viewBox="0 0 90 90" width="84" height="84" fill="none">
                    <circle cx="45" cy="45" r="33" stroke="currentColor" strokeWidth="2.4" strokeDasharray="6 7" />
                    <path d="M45 27v18l12 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M70 21l6 9-11 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>poof, gone</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============================ FINAL CTA ============================ */}
        <section className="final-cta" aria-labelledby="cta-title">
          <div className="ws-container">
            <div className="cta-panel">
              <span className="cta-note cta-note--one" aria-hidden="true">
                write it
              </span>
              <span className="cta-note cta-note--two" aria-hidden="true">
                drag it
              </span>
              <span className="cta-note cta-note--three" aria-hidden="true">
                let it go
              </span>

              <p className="eyebrow eyebrow--dark">
                <span className="eyebrow-mark" aria-hidden="true">
                  ✦
                </span>
                The desk is open
              </p>
              <h2 id="cta-title">
                Leave a note.
                <br />
                <em>Then let it go.</em>
              </h2>
              <p className="cta-copy">
                No sign-up, no cloud, no leftovers. Step onto the desk, pin a sticker, drag it
                around — then let refresh wipe the slate clean.
              </p>
              <div className="cta-actions">
                <button type="button" className="btn btn--cream" onClick={enterLive}>
                  Open live mode
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
                <button type="button" className="btn btn--dark-ghost" onClick={showShowcase}>
                  Reset to mockups
                </button>
              </div>
              <p className="cta-footnote">No account · Session-only · Mockups stay</p>
            </div>
          </div>
        </section>
      </main>

      {/* ============================ FOOTER ============================ */}
      <footer className="ws-footer">
        <div className="ws-container">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="#top" className="footer-logo">
                Write<span>Space</span>
                <i aria-hidden="true" />
              </a>
              <p>A small writing desk for thoughts that don’t need to be saved.</p>
            </div>

            <nav className="footer-nav" aria-label="Footer">
              <span className="footer-kicker">Wander</span>
              <a href="#desk">The desk</a>
              <a href="#how">How it works</a>
              <a href="#modes">Showcase vs live</a>
              <a href="#details">Details</a>
            </nav>

            <div className="footer-rules">
              <span className="footer-kicker">Session rules</span>
              <p>
                Mockups stay.
                <br />
                Your notes vanish.
                <br />
                Refresh freely.
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 WriteSpace. Made for the in-between thoughts.</span>
            <span className="footer-mono">No account · No cloud · No leftovers</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
