// The per-topic screen: a heading, a back link, and a three-tab widget —
// Inaccessible · Accessible · Why & how.
//
// The tab strip is a hand-built implementation of the WAI-ARIA Authoring
// Practices "Tabs" pattern, so the workshop's own chrome is exemplary:
//   • role="tablist" / role="tab" / role="tabpanel"
//   • roving tabindex (only the active tab is in the Tab sequence)
//   • Left/Right/Home/End move between tabs; the panel is reachable with Tab
//   • aria-selected + aria-controls + aria-labelledby wire it all together
//
// Each tab panel is rebuilt when shown, so a demo's internal state (focus,
// live-region history, slider values) starts fresh every time.

import { h, uid, render } from "../dom.js";
import {
  variantBanner,
  sectionTitle,
  markerList,
  audienceChips,
  wcagRefs,
  codeCompare,
} from "./components.js";

const TABS = [
  { key: "inaccessible", label: "Inaccessible" },
  { key: "accessible", label: "Accessible" },
  { key: "why", label: "Why & how" },
];

export function topicScreen(example) {
  const base = uid("tabs");
  const panel = h("div", {
    class: "tabpanel",
    id: `${base}-panel`,
    role: "tabpanel",
    tabindex: "0",
  });

  /** @type {HTMLButtonElement[]} */
  const tabButtons = [];

  function select(index, { focusTab = false } = {}) {
    TABS.forEach((tab, i) => {
      const selected = i === index;
      const btn = tabButtons[i];
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      // Roving tabindex: only the selected tab is tabbable.
      btn.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) btn.focus();
    });
    panel.setAttribute("aria-labelledby", `${base}-tab-${index}`);
    renderPanel(panel, example, TABS[index].key);
  }

  const tablist = h(
    "div",
    {
      class: "tablist",
      role: "tablist",
      "aria-label": `${example.title}: choose a version`,
    },
    TABS.map((tab, i) =>
      h(
        "button",
        {
          class: "tab",
          id: `${base}-tab-${i}`,
          role: "tab",
          type: "button",
          "aria-controls": `${base}-panel`,
          "aria-selected": i === 0 ? "true" : "false",
          tabindex: i === 0 ? "0" : "-1",
          ref: (el) => tabButtons.push(el),
          onClick: () => select(i),
          onKeydown: (e) => onTabKeydown(e, i),
        },
        tab.label,
      ),
    ),
  );

  function onTabKeydown(event, index) {
    let next = null;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = (index + 1) % TABS.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = (index - 1 + TABS.length) % TABS.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = TABS.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next, { focusTab: true });
  }

  const screen = h(
    "div",
    { class: "topic" },
    h("h1", { class: "page-title", tabindex: "-1" }, example.title),
    h("p", { class: "topic__summary" }, example.summary),
    h(
      "p",
      { class: "topic__back" },
      h("a", { href: "#/", class: "back-link" }, "← All components"),
    ),
    tablist,
    panel,
  );

  // Start on the inaccessible tab.
  select(0);
  return screen;
}

function renderPanel(panel, example, key) {
  if (key === "inaccessible") {
    render(panel, variantBanner(false), example.inaccessible());
  } else if (key === "accessible") {
    render(panel, variantBanner(true), example.accessible());
  } else {
    render(panel, whyContent(example));
  }
}

function whyContent(example) {
  const ex = example.explanation;
  return h(
    "div",
    { class: "why" },

    sectionTitle("Who this affects"),
    audienceChips(example.affects || []),

    sectionTitle("How to test it"),
    h("p", { class: "why__test" }, ex.howToTest),

    sectionTitle("What's wrong with the inaccessible version"),
    markerList(ex.problems, "bad"),

    sectionTitle("What the accessible version does"),
    markerList(ex.fixes, "good"),

    codeCompare(ex.inaccessibleCode, ex.accessibleCode),

    ex.wcag && ex.wcag.length
      ? h("div", { class: "why__wcag" },
          sectionTitle("WCAG success criteria"),
          wcagRefs(ex.wcag),
        )
      : null,
  );
}
