// The home screen: an intro card plus the catalogue of topics, grouped by
// category. Each card links to that topic's three-tab demo screen.
//
// The grouping is itself a small lesson in heading hierarchy: the page <h1>
// lives in the shell, each category is an <h2>, and each card title is an <h3>
// — no levels skipped.

import { h } from "../dom.js";
import { CATEGORIES, examplesByCategory } from "../registry.js";

export function homeScreen() {
  const grouped = examplesByCategory();

  return h(
    "div",
    { class: "home" },
    h("h1", { class: "page-title", tabindex: "-1" }, "Web accessibility, side by side"),
    h(
      "p",
      { class: "intro" },
      "Pick a component. Each one has an ",
      h("strong", null, "inaccessible"),
      " version, an ",
      h("strong", null, "accessible"),
      " version, and a ",
      h("strong", null, "why & how"),
      " explanation. Turn on a screen reader (or just unplug your mouse) and feel the difference.",
    ),

    CATEGORIES.map((category) => {
      const items = grouped.get(category.id) || [];
      if (items.length === 0) return null;
      return h(
        "section",
        { class: "category", "aria-labelledby": `cat-${category.id}` },
        h("h2", { class: "category__title", id: `cat-${category.id}` }, category.label),
        h(
          "ul",
          { class: "card-grid" },
          items.map((ex) =>
            h(
              "li",
              null,
              h(
                "a",
                { class: "card", href: `#/topic/${ex.id}` },
                h("span", { class: "card__icon", "aria-hidden": "true" }, ex.icon || "•"),
                h(
                  "span",
                  { class: "card__text" },
                  // The title is the link text (a real heading visually), so
                  // the link purpose is clear from the text alone.
                  h("span", { class: "card__title" }, ex.title),
                  h("span", { class: "card__summary" }, ex.summary),
                ),
              ),
            ),
          ),
        ),
      );
    }),
  );
}
