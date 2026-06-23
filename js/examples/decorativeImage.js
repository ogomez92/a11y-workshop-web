// Decorative images — purely ornamental imagery should be hidden from assistive
// tech so it doesn't clutter the screen-reader experience.
//
// No real images ship in this workshop, so CSS-drawn sparkles and a divider rule
// stand in for the flourishes around a card. The lesson is the *absence* of a
// text alternative, the mirror image of the Informative images demo.

import { h, uid } from "../dom.js";

// A small CSS-drawn sparkle (a rotated square "star") used purely as decoration.
function sparkle(extra) {
  return h("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-block",
      width: "0.7rem",
      height: "0.7rem",
      background: "#c79a2e",
      transform: "rotate(45deg)",
      borderRadius: "2px",
      ...extra,
    },
  });
}

function inaccessible() {
  // ANTI-PATTERN: the decorative flourishes are exposed to assistive tech.
  // We model an <img alt="..."> with a role=img + aria-label so a screen reader
  // announces "sparkles divider, image" on either side of the real heading —
  // noise that buries the one thing that matters.
  const decoration = (label) =>
    h(
      "div",
      {
        // role=img + a label means this ornament is announced as content.
        role: "img",
        "aria-label": label,
        class: "row",
        style: { gap: "0.4rem" },
      },
      sparkle(),
      h("span", {
        "aria-hidden": "true",
        style: {
          display: "inline-block",
          width: "4rem",
          height: "2px",
          background: "#c79a2e",
        },
      }),
      sparkle(),
    );

  return h(
    "div",
    { class: "demo stack" },
    decoration("sparkles divider image"),
    h("h3", { style: { margin: "0" } }, "Our spring collection"),
    decoration("sparkles divider image"),
    h(
      "p",
      { class: "note" },
      "A screen reader hears “sparkles divider, image” twice, " +
        "smothering the heading between them.",
    ),
  );
}

function accessible() {
  // FIX: the same ornaments, but hidden from the accessibility tree. A real
  // <img> here would carry alt="" (empty, not missing); CSS/SVG ornaments take
  // aria-hidden="true". role="presentation" strips any implicit semantics.
  const headingId = uid("dec-heading");

  const decoration = () =>
    h(
      "div",
      {
        // aria-hidden removes the whole ornament from what's announced;
        // role="presentation" makes doubly sure nothing leaks through.
        "aria-hidden": "true",
        role: "presentation",
        class: "row",
        style: { gap: "0.4rem" },
      },
      sparkle(),
      h("span", {
        style: {
          display: "inline-block",
          width: "4rem",
          height: "2px",
          background: "#c79a2e",
        },
      }),
      sparkle(),
    );

  return h(
    "div",
    { class: "demo stack", "aria-labelledby": headingId },
    decoration(),
    h("h3", { id: headingId, style: { margin: "0" } }, "Our spring collection"),
    decoration(),
    h(
      "p",
      { class: "note" },
      "Only the heading is announced; the sparkles stay decorative.",
    ),
  );
}

export const decorativeImageExample = {
  id: "decorative-image",
  title: "Decorative images",
  summary:
    "Hide purely decorative images so they don't clutter the screen reader.",
  category: "media",
  icon: "✨",
  affects: ["screenReader", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Turn on a screen reader and read down the broken card: you hear " +
      "“sparkles divider, image” before and after the heading, so the actual " +
      "content is buried in ornament. In the fixed card the flourishes are " +
      "silent and you hear only the heading.",
    problems: [
      "A decorative <img> with descriptive alt (or a labelled role=\"img\") is announced as meaningful content when it carries none.",
      "Repeated ornaments add verbose, distracting noise that obscures the real message — worse for screen-reader and cognitively-fatigued users.",
      "A missing alt attribute is also wrong: many screen readers then read the file name instead.",
    ],
    fixes: [
      "Give a decorative <img> an empty alt (alt=\"\") so it is removed from the accessibility tree — note that this is different from omitting alt entirely.",
      "For CSS or inline-SVG ornaments, add aria-hidden=\"true\" (and focusable=\"false\" on SVG).",
      "Use role=\"presentation\" to strip implicit semantics where an element would otherwise be announced.",
      "Decide per image: does it convey information? If yes, label it (see Informative images); if no, hide it.",
    ],
    inaccessibleCode: `<!-- Ornament announced as content -->
<img src="sparkles.png"
     alt="decorative sparkles divider">
<h3>Our spring collection</h3>

<!-- Missing alt is also wrong: many
     screen readers read the file name -->
<img src="sparkles.png">`,
    accessibleCode: `<!-- Empty alt: removed from the
     accessibility tree -->
<img src="sparkles.png" alt="">
<h3>Our spring collection</h3>

<!-- CSS / SVG ornament -->
<span aria-hidden="true" class="sparkle">
</span>`,
    wcag: [{ sc: "1.1.1", title: "Non-text Content", level: "A" }],
  },
};
