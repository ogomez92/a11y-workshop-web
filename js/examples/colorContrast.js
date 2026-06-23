// Colour contrast — meet the minimum contrast ratios.
//
// A purely visual demo: the same card twice, once with washed-out text below
// the WCAG ratio and once meeting it. No interactivity — the lesson is the CSS.

import { h } from "../dom.js";

function card({ bg, heading, body, headingColor, bodyColor, ratioNote }) {
  return h(
    "div",
    {
      style: {
        background: bg,
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "1rem 1.25rem",
        flex: "1 1 16rem",
      },
    },
    h("h4", { style: { margin: "0 0 0.35rem", color: headingColor } }, heading),
    h("p", { style: { margin: "0 0 0.5rem", color: bodyColor } }, body),
    h(
      "p",
      { style: { margin: "0", fontSize: "0.8rem", color: bodyColor, opacity: "0.9" } },
      ratioNote,
    ),
  );
}

function inaccessible() {
  return h(
    "div",
    { class: "demo row", style: { alignItems: "stretch" } },
    card({
      bg: "#ffffff",
      heading: "Checkout",
      headingColor: "#9aa0a6",
      body: "Light-grey text on white. Easy to design, hard to read.",
      bodyColor: "#b3b8bd",
      ratioNote: "Body text ≈ 1.9:1 — fails (needs 4.5:1).",
    }),
    card({
      bg: "#2f6fed",
      heading: "On sale",
      headingColor: "#7fa8f5",
      body: "Mid-blue text on a blue button.",
      bodyColor: "#6f9bf2",
      ratioNote: "≈ 1.6:1 — fails.",
    }),
  );
}

function accessible() {
  return h(
    "div",
    { class: "demo row", style: { alignItems: "stretch" } },
    card({
      bg: "#ffffff",
      heading: "Checkout",
      headingColor: "#16223a",
      body: "Dark text on white reads in sunlight, on cheap screens, for ageing eyes.",
      bodyColor: "#33373d",
      ratioNote: "Body text ≈ 11:1 — passes AA and AAA.",
    }),
    card({
      bg: "#1b4fc0",
      heading: "On sale",
      headingColor: "#ffffff",
      body: "White text on a sufficiently dark blue.",
      bodyColor: "#eef2fb",
      ratioNote: "≈ 8:1 — passes.",
    }),
  );
}

export const colorContrastExample = {
  id: "color-contrast",
  title: "Colour contrast",
  summary: "Meet the 4.5:1 (3:1 for large text) minimum so text is readable.",
  category: "visual",
  icon: "🌗",
  affects: ["lowVision", "colorBlind", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Look at the two cards, then check the foreground/background pairs in a contrast " +
      "tool (browser DevTools shows the ratio right in the colour picker, with a pass/fail " +
      "badge). Or turn your screen brightness down, or view it in sunlight — the low-contrast " +
      "text disappears first.",
    problems: [
      "Light-grey body text on white can fall well below WCAG 1.4.3’s 4.5:1 ratio (3:1 for large text).",
      "Low contrast is hardest on low-vision users, many colour-blind users, ageing eyes, and anyone on a dim screen or in bright light.",
      "It raises reading effort for everyone, not just people with a diagnosed impairment.",
    ],
    fixes: [
      "Meet at least 4.5:1 for body text and 3:1 for large text (≥ 24px, or ≥ 19px bold).",
      "Check ratios with DevTools’ colour picker, a contrast checker, or an automated audit (axe, Lighthouse).",
      "Don’t rely on default greys; pick foregrounds against the actual background they sit on.",
      "Remember 1.4.11: UI components and meaningful graphics need 3:1 too, not just text.",
    ],
    inaccessibleCode: `/* ~1.9:1 — fails */
.card { background: #fff; }
.card p { color: #b3b8bd; }

/* mid-blue on blue — fails */
.btn { background: #2f6fed; color: #6f9bf2; }`,
    accessibleCode: `/* ~11:1 — passes AA + AAA */
.card { background: #fff; }
.card p { color: #33373d; }

/* white on a dark-enough blue — ~8:1 */
.btn { background: #1b4fc0; color: #fff; }`,
    wcag: [
      { sc: "1.4.3", title: "Contrast (Minimum)", level: "AA" },
      { sc: "1.4.11", title: "Non-text Contrast", level: "AA" },
    ],
  },
};
