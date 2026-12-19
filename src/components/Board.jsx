import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  BORDER_COLORS,
  DEFAULT_USER_COLOR,
  createMockupStickers,
  getBorderColor,
} from '../lib/boardData.js';
import '../Styles/Board.css';

const clamp01 = (value) => Math.min(1, Math.max(0, value));

// Mockups stack into three tidy two-column rows on narrow boards.
const COMPACT_ROWS = [
  ['mock-diary', 'mock-todo'],
  ['mock-idea', 'mock-quote'],
  ['mock-reminder'],
];

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function EditIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.6 3.7l2.7 2.7L7 15.7l-3.4.7.7-3.4L13.6 3.7z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 6.2h11M8 6.2V4.6h4v1.6M6.2 6.2l.6 9.2h6.4l.6-9.2M8.6 9v3.6M11.4 9v3.6" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.2 8.4A6.2 6.2 0 1 1 5 14" />
      <path d="M4 4.6v4h4" />
    </svg>
  );
}

function StickerContent({ sticker }) {
  const isTodo = sticker.variant === 'todo';
  const isQuote = sticker.variant === 'quote';
  const isScribble = sticker.variant === 'scribble';

  return (
    <>
      <span className="sticker-tape" aria-hidden="true" />
      <header className="sticker-head">
        <span className="sticker-tag">
          <span className="sticker-tag-dot" aria-hidden="true" />
          <span className="sticker-tag-text">{sticker.tag || 'Your sticker'}</span>
        </span>
        {!sticker.mockup && (
          <span className="sticker-tools" data-no-drag>
            <button
              type="button"
              className="sticker-tool"
              onClick={(event) => sticker.onEdit?.(event, sticker)}
              aria-label={`Edit sticker: ${sticker.headline || sticker.body.slice(0, 32)}`}
              title="Edit sticker"
            >
              <EditIcon />
            </button>
            <button
              type="button"
              className="sticker-tool sticker-tool--danger"
              onClick={(event) => sticker.onDelete?.(event, sticker)}
              aria-label={`Delete sticker: ${sticker.headline || sticker.body.slice(0, 32)}`}
              title="Delete sticker"
            >
              <TrashIcon />
            </button>
          </span>
        )}
      </header>

      {sticker.headline && (
        <h3 className={`sticker-title ${isQuote ? 'is-quote' : ''}`}>{sticker.headline}</h3>
      )}

      {isTodo ? (
        <ul className="sticker-checklist">
          {sticker.items.map((item) => (
            <li key={item.text} className={item.done ? 'is-done' : ''}>
              <span className="sticker-check" aria-hidden="true">
                {item.done ? '✓' : ''}
              </span>
              <span>
                <span className="sr-only">{item.done ? 'Done: ' : 'To do: '}</span>
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        sticker.body && (
          <p className={`sticker-body ${isScribble ? 'is-scribble' : ''}`}>{sticker.body}</p>
        )
      )}

      {sticker.footer && <p className="sticker-footer">{sticker.footer}</p>}
    </>
  );
}

const Board = forwardRef(function Board(_props, ref) {
  const [mode, setMode] = useState('showcase');
  const [stickers, setStickers] = useState(createMockupStickers);
  const [boardSize, setBoardSize] = useState({ width: 0, height: 0 });
  const [cardSizes, setCardSizes] = useState({});
  const [isCompact, setIsCompact] = useState(false);
  const [draggingId, setDraggingId] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [headline, setHeadline] = useState('');
  const [note, setNote] = useState('');
  const [colorId, setColorId] = useState(DEFAULT_USER_COLOR);
  const [toast, setToast] = useState('');

  const deskRef = useRef(null);
  const boardRef = useRef(null);
  const noteRef = useRef(null);
  const dragRef = useRef(null);
  const zRef = useRef(10);
  const toastTimerRef = useRef(null);
  const focusTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2600);
  }, []);

  const resetComposer = useCallback(() => {
    setEditingId(null);
    setHeadline('');
    setNote('');
    setColorId(DEFAULT_USER_COLOR);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimerRef.current);
      window.clearTimeout(focusTimerRef.current);
    },
    [],
  );

  // Track the canvas size so stickers stay inside the board at every viewport.
  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return undefined;

    const measureBoard = () => {
      const width = board.clientWidth;
      const height = board.clientHeight;
      setBoardSize((prev) => (prev.width === width && prev.height === height ? prev : { width, height }));
      const compact = width > 0 && width <= 590;
      setIsCompact((prev) => (prev === compact ? prev : compact));
    };

    measureBoard();
    const observer = new ResizeObserver(measureBoard);
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  const visibleStickers = useMemo(
    () => (mode === 'live' ? stickers : stickers.filter((sticker) => sticker.mockup)),
    [mode, stickers],
  );

  const userCount = useMemo(() => stickers.filter((sticker) => !sticker.mockup).length, [stickers]);

  // Compact boards fit two columns of fluid-width cards. Compute each mockup's
  // resting spot from its real rendered height so rows never collide on phones.
  const compactAnchors = useMemo(() => {
    if (!isCompact || !boardSize.width || !boardSize.height) return {};
    const byId = new Map(visibleStickers.map((sticker) => [sticker.id, sticker]));
    const rows = COMPACT_ROWS.map((row) => row.map((id) => byId.get(id)).filter(Boolean)).filter(
      (row) => row.length > 0,
    );
    if (!rows.length || rows.some((row) => row.some((sticker) => !cardSizes[sticker.id]))) return {};

    const width = boardSize.width;
    const height = boardSize.height;
    const topPad = 8;
    const rowHeights = rows.map((row) => Math.max(...row.map((sticker) => cardSizes[sticker.id].h)));
    const totalHeight = rowHeights.reduce((sum, value) => sum + value, 0);
    const free = height - 84 - topPad - totalHeight;
    const gap = Math.max(12, Math.min(36, free / Math.max(1, rows.length - 1)));

    const anchors = {};
    let top = topPad;
    rows.forEach((row, rowIndex) => {
      row.forEach((sticker, columnIndex) => {
        const size = cardSizes[sticker.id];
        const center = columnIndex === 0 ? width * 0.25 : width * 0.75;
        const maxLeft = Math.max(0, width - size.w);
        const maxTop = Math.max(0, height - size.h);
        const left = Math.min(maxLeft, Math.max(0, center - size.w / 2));
        anchors[sticker.id] = {
          x: maxLeft ? left / maxLeft : 0,
          y: maxTop ? Math.min(maxTop, top) / maxTop : 0,
        };
      });
      top += rowHeights[rowIndex] + gap;
    });
    return anchors;
  }, [boardSize, cardSizes, isCompact, visibleStickers]);

  const anchorFor = useCallback(
    (sticker, compact = isCompact) => {
      if (compact && sticker.mockup && sticker.mobileAnchor && compactAnchors[sticker.id]) {
        return compactAnchors[sticker.id];
      }
      return sticker.anchor;
    },
    [compactAnchors, isCompact],
  );

  const measureKey = useMemo(
    () =>
      `${mode}|${isCompact}|` +
      visibleStickers
        .map((s) => `${s.id}:${s.headline || ''}:${s.body || ''}:${s.items?.length || 0}:${s.colorId}`)
        .join('|'),
    [visibleStickers, mode, isCompact],
  );

  // Measure every card (including rotated borders' untransformed box) so normalized anchors clamp nicely.
  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return undefined;

    const measureCards = () => {
      const next = {};
      board.querySelectorAll('[data-sticker-id]').forEach((el) => {
        next[el.dataset.stickerId] = { w: el.offsetWidth, h: el.offsetHeight };
      });
      setCardSizes((prev) => {
        const prevKeys = Object.keys(prev);
        const nextKeys = Object.keys(next);
        if (prevKeys.length === nextKeys.length) {
          let same = true;
          for (const key of nextKeys) {
            const a = prev[key];
            const b = next[key];
            if (!a || Math.abs(a.w - b.w) > 0.5 || Math.abs(a.h - b.h) > 0.5) {
              same = false;
              break;
            }
          }
          if (same) return prev;
        }
        return next;
      });
    };

    measureCards();
    const observer = new ResizeObserver(measureCards);
    board.querySelectorAll('[data-sticker-id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [measureKey]);

  const scrollToDesk = useCallback((focusNote = false) => {
    const desk = deskRef.current;
    if (!desk) return;
    desk.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    window.clearTimeout(focusTimerRef.current);
    if (focusNote) {
      const delay = prefersReducedMotion() ? 60 : 430;
      focusTimerRef.current = window.setTimeout(() => {
        noteRef.current?.focus({ preventScroll: true });
      }, delay);
    }
  }, []);

  const switchMode = useCallback(
    (nextMode, { scroll = false, focus = false } = {}) => {
      setMode(nextMode);
      resetComposer();
      window.clearTimeout(focusTimerRef.current);
      if (scroll) {
        scrollToDesk(nextMode === 'live' && focus);
      } else if (nextMode === 'live' && focus) {
        focusTimerRef.current = window.setTimeout(() => {
          noteRef.current?.focus({ preventScroll: true });
        }, 70);
      }
    },
    [resetComposer, scrollToDesk],
  );

  useImperativeHandle(
    ref,
    () => ({
      enterLive() {
        if (mode === 'live') {
          scrollToDesk(true);
          return;
        }
        switchMode('live', { scroll: true, focus: true });
      },
      showShowcase() {
        switchMode('showcase', { scroll: true });
        showToast('Showcase mode — just the mockups.');
      },
      scrollToDesk() {
        scrollToDesk(false);
      },
    }),
    [mode, scrollToDesk, showToast, switchMode],
  );

  const handleReset = () => {
    dragRef.current = null;
    zRef.current = 10;
    setDraggingId(null);
    setStickers(createMockupStickers());
    resetComposer();
    showToast(mode === 'live' ? 'Desk cleared — mockups are back.' : 'Mockups back in their original spots.');
  };

  const handleStickerPointerDown = (event, sticker) => {
    if (editingId === sticker.id) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target.closest('button, a, input, textarea, select, [data-no-drag]')) return;

    const board = boardRef.current;
    const card = event.currentTarget;
    const size = cardSizes[sticker.id];
    if (!board || !card || !size) return;

    dragRef.current = {
      id: sticker.id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startLeft: Number.parseFloat(card.style.left) || 0,
      startTop: Number.parseFloat(card.style.top) || 0,
      cardW: size.w,
      cardH: size.h,
    };

    card.setPointerCapture?.(event.pointerId);
    card.focus({ preventScroll: true });
    setDraggingId(sticker.id);
    zRef.current += 1;
    const topZ = zRef.current;
    setStickers((prev) => prev.map((s) => (s.id === sticker.id ? { ...s, z: topZ } : s)));
    event.preventDefault();
  };

  const handleStickerPointerMove = (event, sticker) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== sticker.id || drag.pointerId !== event.pointerId) return;
    const board = boardRef.current;
    if (!board) return;

    const maxLeft = Math.max(0, board.clientWidth - drag.cardW);
    const maxTop = Math.max(0, board.clientHeight - drag.cardH);
    const left = Math.min(maxLeft, Math.max(0, drag.startLeft + (event.clientX - drag.startX)));
    const top = Math.min(maxTop, Math.max(0, drag.startTop + (event.clientY - drag.startY)));
    const anchor = {
      x: maxLeft ? left / maxLeft : 0,
      y: maxTop ? top / maxTop : 0,
    };

    setStickers((prev) =>
      prev.map((s) => (s.id === sticker.id ? { ...s, anchor, mobileAnchor: undefined } : s)),
    );
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (event?.pointerId !== undefined && drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDraggingId(null);
  };

  const handleStickerKeyDown = (event, sticker) => {
    if (event.target !== event.currentTarget) return;
    const step = event.shiftKey ? 0.06 : 0.02;
    let dx = 0;
    let dy = 0;
    if (event.key === 'ArrowLeft') dx = -step;
    else if (event.key === 'ArrowRight') dx = step;
    else if (event.key === 'ArrowUp') dy = -step;
    else if (event.key === 'ArrowDown') dy = step;
    else return;

    event.preventDefault();
    zRef.current += 1;
    const topZ = zRef.current;
    setStickers((prev) =>
      prev.map((s) => {
        if (s.id !== sticker.id) return s;
        const base = s.mobileAnchor && isCompact ? (compactAnchors[s.id] || s.anchor) : s.anchor;
        return {
          ...s,
          anchor: { x: clamp01(base.x + dx), y: clamp01(base.y + dy) },
          mobileAnchor: undefined,
          z: topZ,
        };
      }),
    );
  };

  const focusComposerNote = () => {
    window.setTimeout(() => {
      noteRef.current?.focus();
      const length = noteRef.current?.value.length ?? 0;
      noteRef.current?.setSelectionRange?.(length, length);
    }, 40);
  };

  const handleEditSticker = (event, sticker) => {
    event.stopPropagation();
    setEditingId(sticker.id);
    setHeadline(sticker.headline || '');
    setNote(sticker.body || '');
    setColorId(sticker.colorId);
    showToast('Editing your sticker — update it in the tray above the board.');
    focusComposerNote();
  };

  const handleDeleteSticker = (event, sticker) => {
    event.stopPropagation();
    setStickers((prev) => prev.filter((s) => s.id !== sticker.id));
    if (editingId === sticker.id) resetComposer();
    showToast('Sticker removed from the desk.');
  };

  const handleCancelEdit = () => {
    resetComposer();
    showToast('Edit cancelled.');
  };

  const handlePinSubmit = (event) => {
    event.preventDefault();
    const trimmedNote = note.trim();
    const trimmedHeadline = headline.trim();
    if (!trimmedNote) {
      showToast('Write a little something first.');
      noteRef.current?.focus();
      return;
    }

    if (editingId) {
      setStickers((prev) =>
        prev.map((s) =>
          s.id === editingId && !s.mockup
            ? { ...s, headline: trimmedHeadline, body: trimmedNote, colorId }
            : s,
        ),
      );
      showToast('Sticker updated.');
      resetComposer();
      return;
    }

    const count = stickers.filter((s) => !s.mockup).length;
    const desktopSlots = [
      { x: 0.12, y: 0.08 },
      { x: 0.55, y: 0.2 },
      { x: 0.3, y: 0.48 },
      { x: 0.7, y: 0.62 },
      { x: 0.06, y: 0.74 },
      { x: 0.62, y: 0.05 },
    ];
    const compactSlots = [
      { x: 0.03, y: 0.04 },
      { x: 0.55, y: 0.16 },
      { x: 0.22, y: 0.36 },
      { x: 0.72, y: 0.5 },
      { x: 0.06, y: 0.62 },
      { x: 0.48, y: 0.78 },
    ];
    const slots = isCompact ? compactSlots : desktopSlots;
    const anchor = slots[count % slots.length];

    zRef.current += 1;
    const newSticker = {
      id: `user-${Date.now()}-${count}`,
      mockup: false,
      variant: 'user',
      size: 'user',
      colorId,
      tag: 'Your sticker',
      headline: trimmedHeadline,
      body: trimmedNote,
      footer: 'Clears when you refresh',
      rotation: ((count % 5) - 2) * 0.9,
      z: zRef.current,
      anchor,
    };

    setStickers((prev) => [...prev, newSticker]);
    resetComposer();
    showToast('Pinned! Drag your sticker anywhere.');
    window.setTimeout(() => noteRef.current?.focus({ preventScroll: true }), 40);
  };

  return (
    <section className="desk-section" id="desk" ref={deskRef} aria-label="WriteSpace interactive writing board">
      <div className={`desk ${isCompact ? 'is-compact' : ''} ${mode === 'live' ? 'is-live' : ''}`}>
        <div className="desk-topbar">
          <div className="desk-switch" role="group" aria-label="Board mode">
            <button
              type="button"
              className={`desk-switch-btn ${mode === 'showcase' ? 'is-active' : ''}`}
              aria-pressed={mode === 'showcase'}
              onClick={() => switchMode('showcase')}
            >
              Showcase
            </button>
            <button
              type="button"
              className={`desk-switch-btn desk-switch-btn--live ${mode === 'live' ? 'is-active' : ''}`}
              aria-pressed={mode === 'live'}
              onClick={() => switchMode('live', { focus: mode !== 'live' })}
            >
              <span className="live-dot" aria-hidden="true" />
              Live mode
            </button>
          </div>

          <div className="desk-topbar-right">
            <span className={`desk-status ${mode === 'live' ? 'is-live' : ''}`}>
              {mode === 'live'
                ? `Live · ${userCount ? `${userCount} of yours` : 'your turn'}`
                : '5 mockups · drag anything'}
            </span>
            <button
              type="button"
              className="desk-reset"
              onClick={handleReset}
              title="Put the mockups back and clear your stickers"
            >
              <ResetIcon />
              Reset desk
            </button>
          </div>
        </div>

        {mode === 'live' && (
          <form className="desk-composer" onSubmit={handlePinSubmit} noValidate>
            <div className="composer-head">
              <span className="composer-kicker">{editingId ? 'Editing your sticker' : 'New sticker'}</span>
              <span className="composer-sub">
                {editingId
                  ? 'Change the words or the border color, then save.'
                  : 'A diary line, a tiny to-do, a thought — write it and pin it.'}
              </span>
            </div>

            <div className="composer-row">
              <input
                id="sticker-headline"
                className="composer-input composer-headline"
                type="text"
                maxLength={44}
                placeholder="Headline (optional)"
                value={headline}
                onChange={(event) => setHeadline(event.target.value)}
                aria-label="Sticker headline (optional)"
                autoComplete="off"
              />
              <textarea
                id="sticker-note"
                ref={noteRef}
                className="composer-input composer-note"
                rows={2}
                maxLength={220}
                placeholder="Today I noticed…"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                onKeyDown={(event) => {
                  if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                aria-label="Sticker note"
              />
            </div>

            <div className="composer-bottom">
              <div className="composer-palette" role="group" aria-label="Choose a border color">
                {BORDER_COLORS.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    className={`color-swatch ${colorId === color.id ? 'is-selected' : ''}`}
                    style={{ '--swatch': color.border, '--swatch-wash': color.wash }}
                    onClick={() => setColorId(color.id)}
                    aria-label={`${color.name} border`}
                    aria-pressed={colorId === color.id}
                    title={color.name}
                  >
                    <span aria-hidden="true" />
                  </button>
                ))}
              </div>

              <span className="composer-hint">Ctrl / ⌘ + Enter to pin</span>

              <div className="composer-actions">
                {editingId && (
                  <button type="button" className="composer-btn composer-btn--ghost" onClick={handleCancelEdit}>
                    Cancel
                  </button>
                )}
                <button type="submit" className="composer-btn composer-btn--primary">
                  {editingId ? 'Save changes' : 'Pin sticker'}
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="board-canvas" ref={boardRef}>
          {visibleStickers.map((sticker) => {
            const palette = getBorderColor(sticker.colorId);
            const size = cardSizes[sticker.id];
            const ready = boardSize.width > 0 && boardSize.height > 0 && Boolean(size);
            const anchor = anchorFor(sticker);
            const maxLeft = ready ? Math.max(0, boardSize.width - size.w) : 0;
            const maxTop = ready ? Math.max(0, boardSize.height - size.h) : 0;

            return (
              <article
                key={sticker.id}
                data-sticker-id={sticker.id}
                data-color={sticker.colorId}
                data-variant={sticker.variant || 'user'}
                data-size={sticker.size || 'md'}
                className={[
                  'sticker',
                  `sticker--${sticker.variant || 'user'}`,
                  sticker.mockup ? 'is-mockup' : 'is-user',
                  draggingId === sticker.id ? 'is-dragging' : '',
                  editingId === sticker.id ? 'is-editing' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{
                  '--sticker-border': palette.border,
                  '--sticker-tape': palette.tape,
                  '--sticker-ink': palette.ink,
                  '--sticker-wash': palette.wash,
                  '--rot': `${sticker.rotation || 0}deg`,
                  left: ready ? `${Math.round(anchor.x * maxLeft)}px` : '0px',
                  top: ready ? `${Math.round(anchor.y * maxTop)}px` : '0px',
                  zIndex: sticker.z || 1,
                  visibility: ready ? 'visible' : 'hidden',
                }}
                tabIndex={0}
                role="group"
                aria-roledescription="draggable sticker"
                aria-label={`${sticker.mockup ? 'Mockup' : 'Your'} sticker: ${
                  sticker.headline || sticker.body.slice(0, 60)
                }. Drag with mouse or touch, or use arrow keys to move it.`}
                onPointerDown={(event) => handleStickerPointerDown(event, sticker)}
                onPointerMove={(event) => handleStickerPointerMove(event, sticker)}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onLostPointerCapture={endDrag}
                onKeyDown={(event) => handleStickerKeyDown(event, sticker)}
              >
                <StickerContent
                  sticker={{
                    ...sticker,
                    onEdit: handleEditSticker,
                    onDelete: handleDeleteSticker,
                  }}
                />
              </article>
            );
          })}

          {mode === 'showcase' && (
            <button
              type="button"
              className="board-ghost"
              onClick={() => switchMode('live', { scroll: true, focus: true })}
              aria-label="Add your own sticker — open live mode"
            >
              <span className="board-ghost-plus" aria-hidden="true">
                +
              </span>
              <span className="board-ghost-text">
                <strong>Your sticker here</strong>
                <span>write one in live mode</span>
              </span>
            </button>
          )}

          <div className={`board-toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
            {toast}
          </div>
        </div>

        <div className="desk-foot">
          <span className="desk-foot-item">
            <span className="foot-dot foot-dot--mock" aria-hidden="true" />
            Mockups stay on refresh
          </span>
          <span className="desk-foot-item">
            <span className="foot-dot foot-dot--user" aria-hidden="true" />
            Your stickers vanish — no account, no storage
          </span>
        </div>
      </div>
    </section>
  );
});

export default Board;
