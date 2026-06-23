// Target size — make interactive targets big enough to hit.
//
// A small pager/toolbar of icon buttons twice. The broken toolbar crams tiny
// ~16px targets together with no spacing, so they're easy to miss or mis-tap.
// The fixed toolbar gives each one at least 44×44px and room to breathe.

import { h, uid } from "../dom.js";

// Real actions, each kept as a proper <button> with an aria-label so the icon
// has an accessible name in both versions.
const ACTIONS = [
  { glyph: "⏮", label: "First page" },
  { glyph: "‹", label: "Previous page" },
  { glyph: "›", label: "Next page" },
  { glyph: "⏭", label: "Last page" },
];

// ---------------------------------------------------------------------------
// INACCESSIBLE: ~16px buttons jammed edge to edge. A precise pointer might
// cope; a tremor, a thumb on a phone, or a switch scanner will mis-hit.
// ---------------------------------------------------------------------------
function inaccessible() {
  const status = h("p", { class: "note", style: { minHeight: "1.2rem" } });

  const buttons = ACTIONS.map((a) =>
    h(
      "button",
      {
        type: "button",
        "aria-label": a.label,
        // ANTI-PATTERN: ~16px target, zero gap, easy to miss or mis-tap.
        style: {
          appearance: "none",
          width: "16px",
          height: "16px",
          padding: "0",
          margin: "0",
          border: "1px solid #888",
          background: "#fff",
          fontSize: "10px",
          lineHeight: "1",
          cursor: "pointer",
        },
        onClick: () => {
          status.textContent = a.label + " (if you managed to hit it).";
        },
      },
      h("span", { "aria-hidden": "true" }, a.glyph),
    ),
  );

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      {
        role: "toolbar",
        "aria-label": "Pager (tiny targets)",
        style: { display: "flex", gap: "0" },
      },
      buttons,
    ),
    status,
    h("p", { class: "note" }, "Try tapping these on a phone — easy to miss."),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: each target is ≥44×44px with a real gap between them, so it's
// forgiving for tremor, touch and switch users alike.
// ---------------------------------------------------------------------------
function accessible() {
  const status = h("p", { class: "note", style: { minHeight: "1.2rem" } });

  const buttons = ACTIONS.map((a) =>
    h(
      "button",
      {
        type: "button",
        "aria-label": a.label,
        // ≥44×44px target with comfortable spacing from its neighbours.
        style: {
          appearance: "none",
          minWidth: "44px",
          minHeight: "44px",
          display: "inline-grid",
          placeItems: "center",
          padding: "0.5rem",
          border: "1px solid var(--brand)",
          borderRadius: "8px",
          background: "var(--surface)",
          color: "var(--text)",
          fontSize: "1.1rem",
          cursor: "pointer",
        },
        onClick: () => {
          status.textContent = a.label + " activated.";
        },
      },
      h("span", { "aria-hidden": "true" }, a.glyph),
    ),
  );

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      {
        role: "toolbar",
        "aria-label": "Pager",
        style: { display: "flex", gap: "0.5rem", flexWrap: "wrap" },
      },
      buttons,
    ),
    status,
    h(
      "p",
      { class: "note" },
      "Big targets with spacing forgive a shaky hand or a fat finger.",
    ),
  );
}

export const targetSizeExample = {
  id: "target-size",
  title: "Target size",
  summary: "Interactive targets should be at least 24×24 CSS px (ideally ~44).",
  category: "visual",
  icon: "🎯",
  affects: ["motor", "lowVision", "switchControl"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Try to operate each pager with a touchscreen, a trackpad, or while deliberately " +
      "being imprecise. The tiny crammed buttons are very easy to miss or hit the wrong " +
      "one; the larger spaced buttons are comfortable. Measuring in DevTools, the broken " +
      "targets are ~16px and the fixed ones are ≥44px.",
    problems: [
      "Targets around 16px are hard to hit for anyone with a motor impairment, a tremor, or on a small touchscreen.",
      "With zero spacing, adjacent targets overlap the area of a fingertip, so the wrong control fires.",
      "Mis-taps are slow and frustrating, and on destructive actions they can be genuinely costly.",
    ],
    fixes: [
      "Make each target at least 24×24 CSS px to meet WCAG 2.5.8 AA; aim for ~44×44 for comfort.",
      "If a target must stay small, leave enough spacing around it so the 24px exclusion zones don't overlap.",
      "Keep them as real <button>s with accessible names so keyboard and AT work too.",
      "Use min-width/min-height and padding rather than fixed tiny dimensions.",
    ],
    inaccessibleCode: `<!-- ~16px, no spacing -->
<button style="width:16px;height:16px"
        aria-label="Next">&rsaquo;</button>

/* Targets this small, packed edge */
/* to edge, are easy to mis-tap. */`,
    accessibleCode: `<!-- >=44px with a real gap -->
<div role="toolbar" style="gap:.5rem">
  <button style="min-width:44px;
                 min-height:44px"
          aria-label="Next page">
    <span aria-hidden="true">&rsaquo;</span>
  </button>
</div>`,
    wcag: [{ sc: "2.5.8", title: "Target Size (Minimum)", level: "AA" }],
  },
};
