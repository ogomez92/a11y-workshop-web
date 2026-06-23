// Accessible SVG icons — inline <svg> is invisible to assistive tech by default,
// so a meaningful icon needs a name and a decorative one needs to be hidden.
//
// We show two inline SVGs: a warning triangle that *means* "Error: payment
// failed", and a sparkle flourish that means nothing. The same markup pattern
// fixes both — one gets labelled, the other gets silenced.

import { h, uid } from "../dom.js";

// The warning-triangle path, reused by both variants. Children are passed in so
// each variant can wire its own role / title / aria-hidden.
function warningTriangle(props, ...children) {
  return h(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: "28",
      height: "28",
      fill: "#c0303a",
      ...props,
    },
    ...children,
    h("path", {
      d: "M12 2 1 21h22L12 2zm1 14h-2v2h2v-2zm0-7h-2v5h2V9z",
    }),
  );
}

// A decorative sparkle "star" drawn with four points.
function sparkleSvg(props, ...children) {
  return h(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: "20",
      height: "20",
      fill: "#c79a2e",
      ...props,
    },
    ...children,
    h("path", { d: "M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" }),
  );
}

function inaccessible() {
  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { class: "row" },
      // ANTI-PATTERN: a meaningful icon with no role and no label. The colour
      // (red) and shape carry the "error" meaning visually, but a screen reader
      // gets an empty graphic — the message is conveyed by icon alone.
      warningTriangle({}),
      h("span", null, "Payment failed"),
    ),
    h(
      "div",
      { class: "row" },
      h("span", null, "Spring sale"),
      // ANTI-PATTERN: a decorative icon, also unlabelled. With no aria-hidden it
      // may be announced as "image"/"graphic" or, in some browsers, take focus.
      sparkleSvg({}),
    ),
    h(
      "p",
      { class: "note" },
      "The red triangle conveys “error” only to people who can see it.",
    ),
  );
}

function accessible() {
  const titleId = uid("svg-title");

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { class: "row" },
      // FIX: role="img" promotes the SVG to a single labelled graphic, and the
      // <title> (referenced by aria-labelledby) gives it an accessible name
      // that states the meaning, not the shape.
      warningTriangle(
        {
          role: "img",
          "aria-labelledby": titleId,
        },
        h("title", { id: titleId }, "Error: payment failed"),
      ),
      h("span", null, "Payment failed"),
    ),
    h(
      "div",
      { class: "row" },
      h("span", null, "Spring sale"),
      // FIX: the decorative icon is hidden. aria-hidden removes it from the
      // accessibility tree; focusable="false" stops IE/legacy Edge focusing it.
      sparkleSvg({ "aria-hidden": "true", focusable: "false" }),
    ),
    h(
      "p",
      { class: "note" },
      "Now the triangle announces “Error: payment failed”; the sparkle is silent.",
    ),
  );
}

export const svgIconExample = {
  id: "svg-icon",
  title: "Accessible SVG icons",
  summary: "Inline SVG: hide decorative ones, label meaningful ones.",
  category: "media",
  icon: "🔺",
  affects: ["screenReader", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "With a screen reader on, move to each icon in the broken version: the " +
      "warning triangle announces nothing (or a bare “graphic”), so the error " +
      "meaning is lost, and the decorative sparkle may be announced or even " +
      "take focus. In the fixed version the triangle says “Error: payment " +
      "failed” and the sparkle is skipped entirely.",
    problems: [
      "An inline <svg> has no implicit accessible name, so a meaningful icon with no role/label conveys nothing to a screen reader.",
      "Meaning carried by icon (shape + colour) alone fails colour-blind and screen-reader users.",
      "An unlabelled decorative <svg> can be announced as “image” or take keyboard focus in some browsers, adding noise.",
    ],
    fixes: [
      "Give a meaningful SVG role=\"img\" plus an accessible name — a <title> referenced by aria-labelledby, or aria-label.",
      "Make the name state the meaning (“Error: payment failed”), not the picture (“red triangle”).",
      "Hide a decorative SVG with aria-hidden=\"true\" and focusable=\"false\".",
      "Pair an icon-only status with visible text too, so meaning never rests on the icon alone.",
    ],
    inaccessibleCode: `<!-- Meaningful, but nameless -->
<svg viewBox="0 0 24 24">
  <path d="M12 2 1 21h22L12 2z"/>
</svg>
Payment failed

<!-- Decorative, but exposed -->
<svg viewBox="0 0 24 24"><path d="…"/></svg>`,
    accessibleCode: `<!-- Meaningful: named via <title> -->
<svg role="img" viewBox="0 0 24 24"
     aria-labelledby="t1">
  <title id="t1">Error: payment failed</title>
  <path d="M12 2 1 21h22L12 2z"/>
</svg>

<!-- Decorative: hidden -->
<svg aria-hidden="true" focusable="false"
     viewBox="0 0 24 24"><path d="…"/></svg>`,
    wcag: [
      { sc: "1.1.1", title: "Non-text Content", level: "A" },
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
    ],
  },
};
