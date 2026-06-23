// Heading hierarchy — real, nested h2–h4 in order.
//
// Screen-reader users navigate by heading. If headings are faked with big bold
// text, or levels are skipped, that map of the page collapses.

import { h } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: the "headings" are just styled <p>/<div> with no heading
// semantics, so the screen-reader headings list is empty — and where a real
// heading IS used, a level is skipped.
// ---------------------------------------------------------------------------
function inaccessible() {
  // Anti-pattern: a fake heading is just bold text in a <p>.
  const fakeHeading = (text, size) =>
    h(
      "p",
      {
        style: {
          fontSize: size,
          fontWeight: "700",
          margin: "0.5rem 0 0.25rem",
        },
      },
      text,
    );

  return h(
    "div",
    { class: "demo stack" },
    // Fake top heading: looks big, announces nothing.
    fakeHeading("Caring for houseplants", "1.4rem"),
    h("p", null, "Most problems come down to light and water."),

    // Anti-pattern: this one IS a real heading, but it jumps from the
    // (fake) top straight to <h4>, skipping h2 and h3.
    h("h4", null, "Watering"),
    h("p", null, "Let the top inch of soil dry out first."),

    // Another fake heading via a bold <div>.
    h(
      "div",
      { style: { fontSize: "1.1rem", fontWeight: "700" } },
      "Light",
    ),
    h("p", null, "Bright, indirect light suits most species."),

    h(
      "p",
      { class: "note" },
      "A screen reader's headings list is empty here, so there is no " +
        "way to skim the article by section.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: real h2 → h3 → h4 in order, so the headings list mirrors the
// document outline and users can jump straight to a section.
// ---------------------------------------------------------------------------
function accessible() {
  return h(
    "div",
    { class: "demo stack" },
    // Starts at h2: the page already owns the single <h1>.
    h("h2", null, "Caring for houseplants"),
    h("p", null, "Most problems come down to light and water."),

    // A genuine sub-section: one level down, no skip.
    h("h3", null, "Watering"),
    h("p", null, "Let the top inch of soil dry out first."),

    // Nested deeper still, in order.
    h("h4", null, "Signs of overwatering"),
    h("p", null, "Yellow leaves and damp, musty soil."),

    h("h3", null, "Light"),
    h("p", null, "Bright, indirect light suits most species."),

    h(
      "p",
      { class: "note" },
      "Screen-reader users pull up a list of headings to skim and jump " +
        "between sections — these levels give them an accurate outline.",
    ),
  );
}

export const headingsExample = {
  id: "headings",
  title: "Heading hierarchy",
  summary:
    "Real h2–h4 in order — no skipped levels, no fake bold headings.",
  category: "structure",
  icon: "🔠",
  affects: ["screenReader", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Open your screen reader's headings list (VoiceOver rotor, NVDA " +
      "press H, or the headings list dialog). In the broken article the " +
      "list is empty or jumps from the title straight to an h4. In the " +
      "fixed article the list reads h2 → h3 → h4 in a sensible outline.",
    problems: [
      "“Headings” are big bold <p>/<div>, so they have no heading role and never appear in the headings list.",
      "Where a real heading is used, it skips from the top level to <h4>, breaking the outline.",
      "With no usable headings, screen-reader and keyboard users cannot skim or jump between sections.",
    ],
    fixes: [
      "Use real <h2>–<h6> for section titles, never styled <p>/<div>.",
      "Start the in-page content at <h2> because the page already has one <h1>.",
      "Go down one level at a time (h2 → h3 → h4); never skip a level.",
      "Style headings freely with CSS — visual size is independent of the heading level.",
    ],
    inaccessibleCode: `<!-- Fake heading: bold text, no role -->
<p style="font-size:1.4rem;font-weight:700">
  Caring for houseplants
</p>

<!-- Skips straight to h4 -->
<h4>Watering</h4>

<div style="font-weight:700">Light</div>`,
    accessibleCode: `<h2>Caring for houseplants</h2>

<h3>Watering</h3>
<h4>Signs of overwatering</h4>

<h3>Light</h3>`,
    wcag: [
      { sc: "1.3.1", title: "Info and Relationships", level: "A" },
      { sc: "2.4.6", title: "Headings and Labels", level: "AA" },
      { sc: "2.4.10", title: "Section Headings", level: "AAA" },
    ],
  },
};
