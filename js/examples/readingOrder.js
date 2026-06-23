// Reading & focus order — keep DOM order matching the visual order.
//
// Screen readers read, and Tab moves, in DOM order. If CSS reorders elements
// visually (order, row-reverse) the spoken order and focus order no longer
// match what the eye sees, scrambling the experience.

import { h } from "../dom.js";

const btn = {
  padding: "0.55rem 1rem",
  minHeight: "2.75rem",
  borderRadius: "var(--radius-sm)",
  border: "1px solid var(--brand)",
  background: "var(--brand)",
  color: "var(--brand-contrast)",
  font: "inherit",
  fontWeight: "600",
  cursor: "pointer",
};

// ---------------------------------------------------------------------------
// INACCESSIBLE: the buttons are in DOM order 3, 2, 1, then CSS row-reverse
// paints them as 1, 2, 3. They LOOK right but Tab and the screen reader go
// 3 → 2 → 1.
// ---------------------------------------------------------------------------
function inaccessible() {
  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      {
        style: {
          display: "flex",
          // Anti-pattern: CSS reverses the visual order only. DOM order is
          // still 3, 2, 1 — so Tab and reading order are 3 → 2 → 1.
          flexDirection: "row-reverse",
          justifyContent: "flex-end",
          gap: "0.5rem",
        },
      },
      // Authored 3, 2, 1 on purpose.
      h("button", { style: btn }, "3"),
      h("button", { style: btn }, "2"),
      h("button", { style: btn }, "1"),
    ),
    h(
      "p",
      { class: "note" },
      "They read 1, 2, 3 left to right, but Tab moves 3 → 2 → 1 and a " +
        "screen reader reads them in that scrambled order too.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: DOM order is 1, 2, 3 and laid out normally — no order/reverse
// trickery — so visual, focus and reading order all agree.
// ---------------------------------------------------------------------------
function accessible() {
  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      {
        style: {
          display: "flex",
          // Normal flow: DOM order is the visual order.
          gap: "0.5rem",
        },
      },
      // Authored 1, 2, 3 — matching what the eye sees.
      h("button", { style: btn }, "1"),
      h("button", { style: btn }, "2"),
      h("button", { style: btn }, "3"),
    ),
    h(
      "p",
      { class: "note" },
      "Tab through both versions and watch the focus ring: here it moves " +
        "1 → 2 → 3, exactly as they appear.",
    ),
  );
}

export const readingOrderExample = {
  id: "reading-order",
  title: "Reading & focus order",
  summary:
    "Keep DOM order matching the visual order so reading and focus " +
    "don't scramble.",
  category: "structure",
  icon: "🔀",
  affects: ["screenReader", "keyboard", "switchControl", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Tab through each row and watch the focus ring. In the broken row " +
      "it jumps 3 → 2 → 1 even though the buttons read 1, 2, 3. In the " +
      "fixed row it moves 1 → 2 → 3 in step with the layout. A screen " +
      "reader reads the buttons in the same (DOM) order the focus follows.",
    problems: [
      "CSS row-reverse changes only the visual order, leaving DOM order at 3, 2, 1.",
      "Tab and the screen reader follow DOM order, so focus and reading run backwards.",
      "Visual order and focus order disagree, which is disorienting for keyboard and cognitive users.",
    ],
    fixes: [
      "Author elements in the order they should be read and focused.",
      "Avoid CSS order and flex-direction: row-reverse for content whose sequence matters.",
      "Never use tabindex above 0 to patch the order — fix the DOM instead.",
      "Tab through the page and confirm the focus ring follows the visual flow.",
    ],
    inaccessibleCode: `<div style="display:flex;
            flex-direction:row-reverse">
  <button>3</button>
  <button>2</button>
  <button>1</button>
</div>
<!-- Looks 1 2 3; Tab goes 3 2 1 -->`,
    accessibleCode: `<div style="display:flex">
  <button>1</button>
  <button>2</button>
  <button>3</button>
</div>
<!-- DOM order = visual = focus order -->`,
    wcag: [
      { sc: "1.3.2", title: "Meaningful Sequence", level: "A" },
      { sc: "2.4.3", title: "Focus Order", level: "A" },
    ],
  },
};
