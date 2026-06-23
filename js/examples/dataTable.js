// Data tables — header cells with scope and a caption.
//
// In a real data table, header cells tie every value to its row and column, so
// a screen reader can say "Standard, Price, £8". A grid of <div>s throws all
// of that meaning away.

import { h } from "../dom.js";

// A small pricing grid: 3 columns (plan, price, seats) × 3 data rows.
const COLS = ["Plan", "Price", "Seats"];
const ROWS = [
  ["Starter", "£0", "1"],
  ["Standard", "£8", "5"],
  ["Team", "£20", "20"],
];

const cell = {
  padding: "0.5rem 0.75rem",
  border: "1px solid var(--border)",
};

// ---------------------------------------------------------------------------
// INACCESSIBLE: a CSS grid of <div>s. There are no header cells, no caption,
// and no programmatic row/column relationships — the numbers lose meaning.
// ---------------------------------------------------------------------------
function inaccessible() {
  // Anti-pattern: visual columns made of divs; the "headers" are just bold
  // text with no association to the cells beneath them.
  const flat = [...COLS, ...ROWS.flat()];
  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(3, auto)",
          width: "fit-content",
        },
      },
      flat.map((text, i) =>
        h(
          "div",
          {
            style: {
              ...cell,
              // Only a visual cue that the first row is a "header".
              fontWeight: i < 3 ? "700" : "400",
            },
          },
          text,
        ),
      ),
    ),
    h(
      "p",
      { class: "note" },
      "A screen reader reads nine loose values with no headers, so “£8” " +
        "is never tied to “Standard” or “Price”.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a real <table> with a <caption>, column headers (th scope=col)
// and row headers (th scope=row), so each cell is announced with its headers.
// ---------------------------------------------------------------------------
function accessible() {
  return h(
    "div",
    { class: "demo stack" },
    h(
      "table",
      { style: { borderCollapse: "collapse" } },
      // The caption names the whole table for screen-reader users.
      h(
        "caption",
        { style: { textAlign: "left", marginBottom: "0.4rem", fontWeight: "700" } },
        "Subscription plans",
      ),
      h(
        "thead",
        null,
        h(
          "tr",
          null,
          // Column headers: scope=col ties each to its column of values.
          COLS.map((label) =>
            h(
              "th",
              { scope: "col", style: { ...cell, textAlign: "left" } },
              label,
            ),
          ),
        ),
      ),
      h(
        "tbody",
        null,
        ROWS.map((row) =>
          h(
            "tr",
            null,
            // First cell is a row header (scope=row); the rest are data.
            h(
              "th",
              { scope: "row", style: { ...cell, textAlign: "left" } },
              row[0],
            ),
            h("td", { style: cell }, row[1]),
            h("td", { style: cell }, row[2]),
          ),
        ),
      ),
    ),
    h(
      "p",
      { class: "note" },
      "Now the screen reader announces each value with its headers, e.g. " +
        "“Standard, Price, £8”.",
    ),
  );
}

export const dataTableExample = {
  id: "data-table",
  title: "Data tables",
  summary:
    "Header cells with scope and a caption tie each value to its headers.",
  category: "structure",
  icon: "▦",
  affects: ["screenReader", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "With a screen reader on, use the table-navigation keys to move " +
      "between cells. In the broken grid there is no table to navigate and " +
      "values are read with no headers. In the fixed table each cell is " +
      "announced with its row and column header, e.g. “Standard, Price, £8”.",
    problems: [
      "The data is a grid of <div>s, so there is no table, no rows and no columns for assistive tech.",
      "There are no header cells, so values are never associated with a row or column.",
      "There is no caption, so the table has no accessible name.",
    ],
    fixes: [
      "Use a real <table> with <thead>, <tbody>, <tr>, <th> and <td>.",
      "Mark column headers with <th scope=\"col\"> and row headers with <th scope=\"row\">.",
      "Add a <caption> as the table's visible, programmatic name.",
      "For complex tables, link cells to headers with headers/id when scope is not enough.",
    ],
    inaccessibleCode: `<div class="grid">
  <div>Plan</div>
  <div>Price</div>
  <div>Seats</div>
  <div>Standard</div>
  <div>£8</div>
  <div>5</div>
</div>`,
    accessibleCode: `<table>
  <caption>Subscription plans</caption>
  <thead>
    <tr>
      <th scope="col">Plan</th>
      <th scope="col">Price</th>
      <th scope="col">Seats</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Standard</th>
      <td>£8</td><td>5</td>
    </tr>
  </tbody>
</table>`,
    wcag: [{ sc: "1.3.1", title: "Info and Relationships", level: "A" }],
  },
};
