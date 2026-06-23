// Icon-only buttons — give every icon button a name.
//
// A button whose only content is a glyph has no accessible name, so a screen
// reader, voice control, and many cognitive aids have nothing to call it. The
// fix is tiny: name the action with aria-label (and ideally a visible label).

import { h, uid } from "../dom.js";

// A small palette of icon glyphs, each marked aria-hidden in real use so the
// glyph itself is never read as the name.
const GLYPHS = [
  { glyph: "🔗", label: "Share" },
  { glyph: "✏️", label: "Edit" },
  { glyph: "🗑️", label: "Delete" },
];

// ---------------------------------------------------------------------------
// INACCESSIBLE: real <button>s, but their only content is an emoji. A screen
// reader announces just "button" (or reads the emoji's own name, if any), so
// the action is a mystery and voice control has no name to match.
// ---------------------------------------------------------------------------
function inaccessible() {
  const status = h("p", { class: "note", style: { minHeight: "1.2rem" } });

  const buttons = GLYPHS.map((item) =>
    h(
      "button",
      {
        type: "button",
        style: {
          appearance: "none",
          width: "2.75rem",
          height: "2.75rem",
          fontSize: "1.2rem",
          border: "1px solid #888",
          borderRadius: "6px",
          background: "#fff",
          cursor: "pointer",
        },
        // No aria-label and no text — nothing names the action.
        onClick: () => {
          status.textContent = "An action ran (but which one?).";
        },
      },
      item.glyph,
    ),
  );

  return h(
    "div",
    { class: "demo stack" },
    h("div", { class: "row", role: "toolbar" }, buttons),
    status,
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: same buttons, each given an accessible name with aria-label and
// the decorative glyph hidden from assistive tech. A title adds a tooltip for
// sighted mouse users; a visible text label would help everyone more still.
// ---------------------------------------------------------------------------
function accessible() {
  const status = h("p", { class: "note", style: { minHeight: "1.2rem" } });

  const buttons = GLYPHS.map((item) =>
    h(
      "button",
      {
        type: "button",
        class: "btn btn--icon",
        // The accessible name a screen reader and voice control use.
        "aria-label": item.label,
        // A tooltip for sighted mouse users (not a substitute for the label).
        title: item.label,
        onClick: () => {
          status.textContent = `${item.label} ran.`;
        },
      },
      // The glyph is purely decorative now, so hide it from assistive tech.
      h("span", { "aria-hidden": "true" }, item.glyph),
    ),
  );

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { class: "row", role: "toolbar", "aria-label": "Article actions" },
      buttons,
    ),
    status,
    h(
      "p",
      { class: "note" },
      "A visible text label beside the icon helps everyone — say it with “Share”.",
    ),
  );
}

export const iconButtonExample = {
  id: "icon-button",
  title: "Icon-only buttons",
  summary: "An icon button needs a label that names the action.",
  category: "controls",
  icon: "🔣",
  affects: ["screenReader", "cognitive", "voiceControl"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Turn on a screen reader and Tab onto each toolbar button. In the broken " +
      "toolbar each one is announced as a bare “button” (or by the emoji's own " +
      "name) — you can't tell Share from Delete. Try voice control and say " +
      "“click Share”: there's no name to match. In the fixed toolbar each button " +
      "announces its action and voice control can target it by name.",
    problems: [
      "The button's only content is a decorative glyph, so it has no accessible name and a screen reader announces just “button”.",
      "Voice control users can't say “click Share” because the button exposes no name to match.",
      "An icon alone is ambiguous for many people; without a name the action is a guess.",
    ],
    fixes: [
      "Give each icon button an accessible name with aria-label (or visually-hidden text inside the button).",
      "Mark the decorative glyph aria-hidden=\"true\" so it isn't read as the name.",
      "Add a title for a mouse tooltip, and prefer a visible text label where space allows — it helps everyone.",
      "Name the toolbar itself with aria-label so its grouping is announced.",
    ],
    inaccessibleCode: `<!-- Glyph only: no accessible name -->
<button>🔗</button>
<button>✏️</button>
<button>🗑️</button>
<!-- Screen reader says just "button" -->`,
    accessibleCode: `<!-- aria-label names the action; -->
<!-- the glyph is hidden from AT -->
<button aria-label="Share" title="Share">
  <span aria-hidden="true">🔗</span>
</button>
<button aria-label="Edit" title="Edit">
  <span aria-hidden="true">✏️</span>
</button>

<!-- Even better: a visible text label -->
<button>
  <span aria-hidden="true">🔗</span> Share
</button>`,
    wcag: [{ sc: "4.1.2", title: "Name, Role, Value", level: "A" }],
  },
};
