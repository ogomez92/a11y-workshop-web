// Informative images — images that carry meaning need real alt text.
//
// No real images ship in this workshop, so a CSS-drawn "chart" and an inline
// SVG badge stand in. The point is the text alternative, not the picture.

import { h } from "../dom.js";

// A small bar "chart" drawn with divs so we don't ship a binary asset.
function barChart() {
  const bars = [
    { label: "Mon", h: 40 },
    { label: "Tue", h: 75 },
    { label: "Wed", h: 55 },
    { label: "Thu", h: 90 },
    { label: "Fri", h: 65 },
  ];
  return h(
    "div",
    {
      class: "chart",
      style: {
        display: "flex",
        alignItems: "flex-end",
        gap: "0.5rem",
        height: "6rem",
      },
    },
    bars.map((b) =>
      h("div", {
        style: {
          width: "1.75rem",
          height: `${b.h}%`,
          background: "#1f5fbf",
          borderRadius: "3px 3px 0 0",
        },
      }),
    ),
  );
}

function inaccessible() {
  return h(
    "div",
    { class: "demo stack" },
    h("p", null, "Sales this week:"),
    // The chart conveys information but exposes no text alternative at all — a
    // screen reader user gets nothing.
    barChart(),
    h(
      "p",
      { class: "note" },
      "(Imagine this were an <img> with no alt, or alt=\"chart\" — same result.)",
    ),
  );
}

function accessible() {
  return h(
    "div",
    { class: "demo stack" },
    h("p", null, "Sales this week:"),
    // Wrap the decorative drawing in a labelled img role so its meaning is
    // available. A real <img> would simply carry that text in alt.
    h(
      "figure",
      { style: { margin: "0" } },
      h(
        "div",
        {
          role: "img",
          "aria-label":
            "Bar chart of sales Monday to Friday: Monday low, Tuesday high, " +
            "Wednesday medium, Thursday highest, Friday medium.",
        },
        barChart(),
      ),
      h(
        "figcaption",
        { class: "note", style: { marginTop: "0.5rem" } },
        "Thursday was the strongest day; Monday the weakest.",
      ),
    ),
  );
}

export const informativeImageExample = {
  id: "informative-image",
  title: "Informative images",
  summary: "Images that carry meaning need a real text alternative, not “image”.",
  category: "media",
  icon: "🖼️",
  affects: ["screenReader", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "With a screen reader on, move to the chart in the broken version — you hear " +
      "nothing useful, or just “image”. In the fixed version you hear a sentence that " +
      "conveys what the chart actually shows.",
    problems: [
      "An informative <img> with no alt is announced by its filename or skipped; a generic alt=\"chart\" says nothing.",
      "A chart or photo that carries data leaves screen-reader users without information everyone else can see.",
    ],
    fixes: [
      "Give informative images an alt that conveys the information, not just the type (“Bar chart: Thursday highest, Monday lowest”).",
      "For CSS/SVG graphics, use role=\"img\" with aria-label, or an SVG <title>.",
      "Put longer detail in a caption, nearby text, or a data table the image summarises.",
      "Reserve empty alt (alt=\"\") for purely decorative images — see the Decorative images demo.",
    ],
    inaccessibleCode: `<!-- no alt, or a useless one -->
<img src="sales.png">
<img src="sales.png" alt="chart">`,
    accessibleCode: `<img src="sales.png"
     alt="Bar chart of weekly sales: Thursday
          highest, Monday lowest.">

<!-- CSS / SVG graphic -->
<div role="img"
     aria-label="Bar chart of weekly sales: …">
  …bars…
</div>`,
    wcag: [{ sc: "1.1.1", title: "Non-text Content", level: "A" }],
  },
};
