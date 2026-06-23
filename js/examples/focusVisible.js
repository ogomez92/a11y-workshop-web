// Visible focus indicator — keyboard users must see where focus is.
//
// A row of controls twice. The broken version strips the outline with nothing
// in its place, so Tabbing through it shows no sign of where you are. The fixed
// version draws a strong :focus-visible ring instead.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: a scoped style sets outline:none on every control and offers
// no replacement, so keyboard focus is completely invisible.
// ---------------------------------------------------------------------------
function inaccessible() {
  const cls = uid("nofocus");

  // ANTI-PATTERN: outline:none with no substitute. Focus becomes a guess.
  const style = h(
    "style",
    null,
    "." +
      cls +
      " button, ." +
      cls +
      " a { outline: none; }",
  );

  return h(
    "div",
    { class: "demo stack " + cls },
    style,
    h(
      "div",
      { class: "row" },
      h("button", { type: "button", class: "btn" }, "Save"),
      h("button", { type: "button", class: "btn btn--secondary" }, "Cancel"),
      h(
        "a",
        { href: "#", onClick: (e) => e.preventDefault() },
        "Learn more",
      ),
    ),
    h(
      "p",
      { class: "note" },
      "Click into the demo, then Tab. Nothing shows where focus landed.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a scoped style gives a strong :focus-visible ring. Using
// :focus-visible (not :focus) means mouse clicks don't get a ring, but every
// keyboard tab does.
// ---------------------------------------------------------------------------
function accessible() {
  const cls = uid("focus");

  // :focus-visible draws the ring only for keyboard/AT focus, not mouse clicks.
  const style = h(
    "style",
    null,
    "." +
      cls +
      " :focus-visible {\n" +
      "  outline: 3px solid #1f5fbf;\n" +
      "  outline-offset: 2px;\n" +
      "  border-radius: 4px;\n" +
      "}",
  );

  return h(
    "div",
    { class: "demo stack " + cls },
    style,
    h(
      "div",
      { class: "row" },
      h("button", { type: "button", class: "btn" }, "Save"),
      h("button", { type: "button", class: "btn btn--secondary" }, "Cancel"),
      h(
        "a",
        { href: "#", onClick: (e) => e.preventDefault() },
        "Learn more",
      ),
    ),
    h(
      "p",
      { class: "note" },
      "Click into the demo, then Tab. A clear ring follows every control.",
    ),
  );
}

export const focusVisibleExample = {
  id: "focus-visible",
  title: "Visible focus indicator",
  summary:
    "Keyboard users must see where focus is — never remove the outline with nothing in its place.",
  category: "visual",
  icon: "🎯",
  affects: ["keyboard", "lowVision", "switchControl", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Put the mouse down and use the keyboard. Click once inside each demo, then " +
      "press Tab repeatedly to move through Save, Cancel and the link. In the broken " +
      "version nothing changes on screen — you have no idea which control is focused. " +
      "In the fixed version a thick ring tracks focus on every step.",
    problems: [
      "outline:none with no replacement leaves keyboard and switch users with no visible focus at all.",
      "Without a focus indicator you cannot tell which control will activate when you press Enter or Space.",
      "Low-vision and cognitive users are hit hardest: a faint default ring is already hard, none is impossible.",
    ],
    fixes: [
      "Never remove the outline without providing an equally clear replacement indicator.",
      "Prefer :focus-visible so the ring shows for keyboard focus but not on mouse click, matching user expectations.",
      "Make the indicator strong: a 2–3px outline with an offset, contrasting against the background (2.4.11/2.4.13).",
      "If you restyle, keep the indicator on ALL focusable controls — buttons, links, inputs and custom widgets.",
    ],
    inaccessibleCode: `/* Strips focus, replaces nothing */
button, a { outline: none; }

/* Keyboard users now see no */
/* indication of focus at all. */`,
    accessibleCode: `/* Strong ring, keyboard focus only */
:focus-visible {
  outline: 3px solid #1f5fbf;
  outline-offset: 2px;
  border-radius: 4px;
}

/* :focus would also ring mouse */
/* clicks; :focus-visible is tidier. */`,
    wcag: [{ sc: "2.4.7", title: "Focus Visible", level: "AA" }],
  },
};
