// Auto-updating content — give moving content a pause control.
//
// An auto-advancing promo carousel. The broken version cycles forever every
// ~2s with no way to stop it. The fixed version shows the same slides with a
// working Pause/Play button (starting paused if the user prefers reduced
// motion), and genuinely clears the interval when paused.

import { h, uid } from "../dom.js";

const SLIDES = [
  "50% off all annual plans this week.",
  "New: dark mode and keyboard shortcuts.",
  "Refer a friend, you both get a month free.",
];

// ---------------------------------------------------------------------------
// INACCESSIBLE: a setInterval that advances forever. No pause, no stop — it
// keeps moving under everyone, distracting and impossible to settle on.
// ---------------------------------------------------------------------------
function inaccessible() {
  let i = 0;
  const slide = h(
    "div",
    {
      style: {
        padding: "1rem",
        borderRadius: "10px",
        background: "var(--surface-2)",
        minHeight: "3.5rem",
        display: "flex",
        alignItems: "center",
        width: "100%",
        maxWidth: "26rem",
      },
    },
    SLIDES[0],
  );

  // ANTI-PATTERN: advances forever with no control to stop it.
  setInterval(() => {
    i = (i + 1) % SLIDES.length;
    slide.textContent = SLIDES[i];
  }, 2000);

  return h(
    "div",
    { class: "demo stack" },
    slide,
    h(
      "p",
      { class: "note" },
      "It changes every 2s forever — no way to pause and read at your pace.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: the same slides with a real Pause/Play toggle. Pausing CLEARS
// the interval (it truly stops), and we start paused when the user prefers
// reduced motion. The slide is a polite live region only while playing.
// ---------------------------------------------------------------------------
function accessible() {
  let i = 0;
  let timer = null;

  const slide = h(
    "div",
    {
      // Announced politely while auto-advancing; harmless when paused.
      role: "status",
      style: {
        padding: "1rem",
        borderRadius: "10px",
        background: "var(--surface-2)",
        minHeight: "3.5rem",
        display: "flex",
        alignItems: "center",
        width: "100%",
        maxWidth: "26rem",
      },
    },
    SLIDES[0],
  );

  function advance() {
    i = (i + 1) % SLIDES.length;
    slide.textContent = SLIDES[i];
  }

  function play() {
    if (timer != null) return; // never stack intervals
    timer = setInterval(advance, 2000);
    toggle.setAttribute("aria-pressed", "false");
    toggle.textContent = "Pause";
  }

  function pause() {
    // Truly stop: clear the interval, don't just ignore ticks.
    clearInterval(timer);
    timer = null;
    toggle.setAttribute("aria-pressed", "true");
    toggle.textContent = "Play";
  }

  const toggle = h(
    "button",
    {
      type: "button",
      class: "btn",
      "aria-label": "Pause carousel",
      onClick: () => (timer == null ? play() : pause()),
    },
    "Pause",
  );

  // Respect reduced motion: start paused so nothing moves unbidden.
  // Feature-detect matchMedia so the demo never throws where it's unavailable.
  const startPaused =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (startPaused) pause();
  else play();

  return h(
    "div",
    { class: "demo stack" },
    slide,
    h("div", { class: "row" }, toggle),
    h(
      "p",
      { class: "note" },
      "Pause truly stops the timer; it starts paused if you prefer reduced motion.",
    ),
  );
}

export const autoplayExample = {
  id: "autoplay",
  title: "Auto-updating content",
  summary: "Moving or auto-updating content needs a pause/stop control.",
  category: "visual",
  icon: "⏯️",
  affects: ["cognitive", "lowVision", "vestibular", "screenReader"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Watch the broken carousel: it advances every two seconds and there is no way " +
      "to stop it, so you can never finish reading a slow slide. In the fixed carousel " +
      "press Pause — the content stays put until you press Play. With a screen reader, " +
      "the endless broken version would also chatter; the fixed one stays quiet once paused.",
    problems: [
      "Content that moves or updates automatically with no control is hard to read for slow readers and many cognitive conditions.",
      "Motion that can't be stopped is distracting for everyone and can be nauseating for vestibular users.",
      "If the moving region is a live region it announces every change, flooding a screen reader with chatter.",
    ],
    fixes: [
      "Provide a visible pause/stop/hide control for anything that auto-updates for more than five seconds (WCAG 2.2.2).",
      "Make pause genuinely stop the work: clearInterval, don't merely skip updates.",
      "Consider starting paused, and respect prefers-reduced-motion by not auto-advancing.",
      "Don't stack timers — guard so one render starts at most one interval, and clear it before starting another.",
    ],
    inaccessibleCode: `// Advances forever, no control
setInterval(() => {
  i = (i + 1) % slides.length;
  el.textContent = slides[i];
}, 2000);

// Nothing can pause or stop it.`,
    accessibleCode: `let timer = null;
function play() {
  if (timer != null) return;
  timer = setInterval(advance, 2000);
}
function pause() {
  clearInterval(timer); // truly stops
  timer = null;
}
// <button> toggles play()/pause();
// start paused if reduced-motion.`,
    wcag: [{ sc: "2.2.2", title: "Pause, Stop, Hide", level: "A" }],
  },
};
