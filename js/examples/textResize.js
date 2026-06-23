// Text resize & zoom — let text grow without clipping.
//
// A card of text with a "simulate large text" toggle. The broken card fixes
// the font in px and the box at a fixed height with overflow:hidden, so bigger
// text is sliced off. The fixed card uses relative units and a min-height, so
// the box grows with the text and nothing is lost.

import { h, uid } from "../dom.js";

const HEADING = "Booking confirmed";
const BODY =
  "Your room is held until 4pm. Bring photo ID and the card used to book. " +
  "Reception is on the second floor, left of the lifts.";

// ---------------------------------------------------------------------------
// INACCESSIBLE: px font and a fixed height with overflow:hidden. When the user
// enlarges text, the words below the cut-off line simply vanish.
// ---------------------------------------------------------------------------
function inaccessible() {
  let big = false;

  const heading = h(
    "h4",
    { style: { margin: "0 0 0.35rem", fontSize: "16px" } },
    HEADING,
  );
  const body = h("p", { style: { margin: "0", fontSize: "13px" } }, BODY);

  // ANTI-PATTERN: fixed px height + overflow:hidden clips enlarged text.
  const card = h(
    "div",
    {
      style: {
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "0.85rem 1rem",
        height: "96px",
        overflow: "hidden",
        background: "var(--surface)",
        width: "100%",
        maxWidth: "22rem",
      },
    },
    heading,
    body,
  );

  const toggle = h(
    "button",
    {
      type: "button",
      class: "btn btn--secondary",
      "aria-pressed": "false",
      onClick: () => {
        big = !big;
        // px values scaled by hand to mimic a user bumping their font size.
        heading.style.fontSize = big ? "26px" : "16px";
        body.style.fontSize = big ? "21px" : "13px";
        toggle.setAttribute("aria-pressed", String(big));
      },
    },
    "Simulate large text",
  );

  return h(
    "div",
    { class: "demo stack" },
    toggle,
    card,
    h(
      "p",
      { class: "note" },
      "Turn it on: the box can't grow, so the last lines are clipped away.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: rem/em font and min-height instead of a fixed height. The box
// reflows and grows with the text, so enlarging never clips.
// ---------------------------------------------------------------------------
function accessible() {
  let big = false;

  const heading = h(
    "h4",
    { style: { margin: "0 0 0.35rem", fontSize: "1rem" } },
    HEADING,
  );
  const body = h("p", { style: { margin: "0", fontSize: "0.9rem" } }, BODY);

  // min-height sets a floor but lets the box expand; no overflow clipping.
  const card = h(
    "div",
    {
      style: {
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "0.85rem 1rem",
        minHeight: "6rem",
        background: "var(--surface)",
        width: "100%",
        maxWidth: "22rem",
      },
    },
    heading,
    body,
  );

  const toggle = h(
    "button",
    {
      type: "button",
      class: "btn btn--secondary",
      "aria-pressed": "false",
      onClick: () => {
        big = !big;
        // Relative units scale together; the box reflows to fit.
        heading.style.fontSize = big ? "1.6rem" : "1rem";
        body.style.fontSize = big ? "1.4rem" : "0.9rem";
        toggle.setAttribute("aria-pressed", String(big));
      },
    },
    "Simulate large text",
  );

  return h(
    "div",
    { class: "demo stack" },
    toggle,
    card,
    h(
      "p",
      { class: "note" },
      "Turn it on: the box grows and reflows — every word stays visible.",
    ),
  );
}

export const textResizeExample = {
  id: "text-resize",
  title: "Text resize & zoom",
  summary: "Size text in rem and let boxes grow so nothing clips at 200%.",
  category: "visual",
  icon: "🔠",
  affects: ["lowVision", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Press the toggle to enlarge the text, or really test it: set your browser " +
      "zoom to 200% and raise the browser's base font size. In the broken card the " +
      "fixed-height box clips the lower lines out of sight. In the fixed card the box " +
      "grows to fit and the text reflows, so nothing is lost at any size.",
    problems: [
      "Text set in px doesn't respond to the user's chosen base font size the way rem/em does.",
      "A fixed height plus overflow:hidden cuts off any text that no longer fits when enlarged.",
      "Low-vision users who rely on 200% zoom lose content silently — it's clipped, not scrolled.",
    ],
    fixes: [
      "Size text in relative units (rem/em) so it scales with the user's and browser's settings.",
      "Use min-height, not a fixed height, so containers can grow with their content.",
      "Avoid overflow:hidden on text containers; let content reflow rather than be clipped.",
      "Test at 200% zoom and with a larger base font — WCAG 1.4.4 and 1.4.10 both expect content to survive.",
    ],
    inaccessibleCode: `/* px font + fixed, clipping box */
.card { height: 96px; overflow: hidden; }
.card h4 { font-size: 16px; }
.card p  { font-size: 13px; }

/* Enlarge the text and the lower */
/* lines are sliced off. */`,
    accessibleCode: `/* rem font + a box that can grow */
.card { min-height: 6rem; }
.card h4 { font-size: 1rem; }
.card p  { font-size: 0.9rem; }

/* The box reflows to fit, so */
/* nothing is ever clipped. */`,
    wcag: [
      { sc: "1.4.4", title: "Resize Text", level: "AA" },
      { sc: "1.4.10", title: "Reflow", level: "AA" },
    ],
  },
};
