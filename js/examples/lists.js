// Real lists — use ul/ol so a screen reader announces "list, N items".
//
// A real list tells assistive tech how many items there are and lets the user
// step through them. Bulleted <div>s look identical but say nothing.

import { h } from "../dom.js";

const ITEMS = [
  "Water once the soil is dry",
  "Keep out of direct midday sun",
  "Feed monthly in spring and summer",
];

// ---------------------------------------------------------------------------
// INACCESSIBLE: each "item" is a <div> that starts with a typed "• " bullet.
// There is no list role, no item count, no list navigation.
// ---------------------------------------------------------------------------
function inaccessible() {
  return h(
    "div",
    { class: "demo stack" },
    h("h2", { style: { margin: "0" } }, "Plant care"),
    h(
      "div",
      null,
      // Anti-pattern: a bullet character is just text, not a list marker.
      ITEMS.map((text) => h("div", null, "• " + text)),
    ),
    h(
      "p",
      { class: "note" },
      "A screen reader reads three loose lines and never says “list” or " +
        "how many items there are.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a real <ul>/<li>, announced as "list, 3 items".
// ---------------------------------------------------------------------------
function accessible() {
  return h(
    "div",
    { class: "demo stack" },
    h("h2", { style: { margin: "0" } }, "Plant care"),
    // A real list: role and item count come for free.
    h(
      "ul",
      { style: { margin: "0", paddingLeft: "1.25rem" } },
      ITEMS.map((text) => h("li", null, text)),
    ),
    h(
      "p",
      { class: "note" },
      "A screen reader announces “list, 3 items” and lets the user step " +
        "through and skip the list as a unit.",
    ),
  );
}

export const listsExample = {
  id: "lists",
  title: "Real lists",
  summary:
    "Use ul/ol so a screen reader announces “list, N items”.",
  category: "structure",
  icon: "•",
  affects: ["screenReader", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "With a screen reader on, move through the broken version: you hear " +
      "three separate lines with a spoken bullet and no grouping. In the " +
      "fixed version you hear “list, 3 items” and can jump out of the " +
      "list or move item by item.",
    problems: [
      "Items are <div>s with a typed “• ”, so there is no list role.",
      "The screen reader never announces a list or its item count.",
      "Users lose list navigation — moving between items and skipping the whole list.",
    ],
    fixes: [
      "Use <ul> (unordered) or <ol> (ordered) with one <li> per item.",
      "Let the list marker come from the element, not a typed bullet character.",
      "Reach for <ol> when the order or numbering carries meaning.",
      "Style markers with CSS list-style if you need a different look.",
    ],
    inaccessibleCode: `<div>
  <div>• Water once the soil is dry</div>
  <div>• Keep out of direct sun</div>
  <div>• Feed monthly in spring</div>
</div>`,
    accessibleCode: `<ul>
  <li>Water once the soil is dry</li>
  <li>Keep out of direct sun</li>
  <li>Feed monthly in spring</li>
</ul>`,
    wcag: [{ sc: "1.3.1", title: "Info and Relationships", level: "A" }],
  },
};
