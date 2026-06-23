// Tabs widget — a real tab role, selected state, and arrow-key navigation.
//
// A row of coloured boxes that swap content "looks like" tabs but exposes
// nothing: no roles, no selected state a screen reader can read, and no
// keyboard. The accessible version is the WAI-ARIA Authoring Practices
// "Tabs" pattern — role=tablist/tab/tabpanel, roving tabindex, and the full
// set of arrow / Home / End keys.

import { h, uid } from "../dom.js";

const PANELS = [
  { label: "Overview", body: "A lightweight laptop for everyday work." },
  { label: "Specs", body: "14-inch screen, 16 GB RAM, 512 GB SSD." },
  { label: "Reviews", body: "Rated 4.6 out of 5 by 312 buyers." },
];

// ---------------------------------------------------------------------------
// INACCESSIBLE: three <div>s painted to look like tabs. The active one is shown
// by colour ONLY, they react to click only, and the content swaps with no roles,
// no selected state, and nothing in the tab order.
// ---------------------------------------------------------------------------
function inaccessible() {
  let active = 0;

  const body = h(
    "div",
    {
      style: {
        padding: "1rem",
        border: "1px solid #bbb",
        borderTop: "none",
        minHeight: "3rem",
      },
    },
    PANELS[0].body,
  );

  const fakeTabs = PANELS.map((p, i) =>
    h(
      "div",
      {
        // No role, no tabindex, no aria-selected — a plain clickable box.
        onClick: () => select(i),
        style: {
          padding: "0.6rem 1rem",
          cursor: "pointer",
          // The ONLY signal of which tab is active is the colour.
          background: i === 0 ? "#1f5fbf" : "#d7dbe0",
          color: i === 0 ? "#fff" : "#1a1d21",
          borderRadius: "6px 6px 0 0",
        },
      },
      p.label,
    ),
  );

  function select(i) {
    active = i;
    fakeTabs.forEach((t, j) => {
      t.style.background = j === i ? "#1f5fbf" : "#d7dbe0";
      t.style.color = j === i ? "#fff" : "#1a1d21";
    });
    body.textContent = PANELS[i].body;
  }

  return h(
    "div",
    { class: "demo stack" },
    h("div", { class: "row", style: { gap: "0.25rem" } }, fakeTabs),
    body,
    h(
      "p",
      { class: "note" },
      "Try Tab and the arrow keys — nothing reaches or moves these.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: the APG Tabs pattern. role=tablist/tab/tabpanel, roving tabindex
// (only the selected tab is tabbable), Left/Right/Home/End move between tabs,
// aria-selected tracks the state, and each panel is aria-controls-linked to and
// labelled by its tab.
// ---------------------------------------------------------------------------
function accessible() {
  const base = uid("tabs");
  /** @type {HTMLButtonElement[]} */
  const tabButtons = [];

  const panel = h("div", {
    id: `${base}-panel`,
    role: "tabpanel",
    tabindex: "0",
    style: {
      padding: "1rem",
      border: "1px solid var(--border)",
      borderTop: "none",
      minHeight: "3rem",
    },
  });

  function select(index, { focusTab = false } = {}) {
    PANELS.forEach((_, i) => {
      const selected = i === index;
      const btn = tabButtons[i];
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      // Roving tabindex: only the selected tab is in the Tab sequence.
      btn.tabIndex = selected ? 0 : -1;
      // Don't lean on colour alone — give the active tab a clear underline too.
      btn.style.background = selected ? "var(--surface-2)" : "transparent";
      btn.style.borderBottomColor = selected ? "var(--brand)" : "transparent";
      btn.style.color = selected ? "var(--brand)" : "var(--text-muted)";
      if (selected && focusTab) btn.focus();
    });
    // The panel is named by its own tab.
    panel.setAttribute("aria-labelledby", `${base}-tab-${index}`);
    panel.textContent = PANELS[index].body;
  }

  function onKeydown(event, index) {
    let next = null;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % PANELS.length;
        break;
      case "ArrowLeft":
        next = (index - 1 + PANELS.length) % PANELS.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = PANELS.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next, { focusTab: true });
  }

  const tablist = h(
    "div",
    { role: "tablist", "aria-label": "Product details", style: { display: "flex", gap: "0.25rem" } },
    PANELS.map((p, i) =>
      h(
        "button",
        {
          type: "button",
          role: "tab",
          id: `${base}-tab-${i}`,
          "aria-controls": `${base}-panel`,
          "aria-selected": i === 0 ? "true" : "false",
          tabindex: i === 0 ? "0" : "-1",
          ref: (el) => tabButtons.push(el),
          onClick: () => select(i),
          onKeydown: (e) => onKeydown(e, i),
          style: {
            font: "inherit",
            fontWeight: "600",
            padding: "0.6rem 1rem",
            cursor: "pointer",
            border: "none",
            borderBottom: "3px solid transparent",
            background: "transparent",
            color: "var(--text-muted)",
            borderRadius: "6px 6px 0 0",
          },
        },
        p.label,
      ),
    ),
  );

  const view = h("div", { class: "demo stack" }, tablist, panel);

  // Start on the first tab.
  select(0);
  return view;
}

export const tabsExample = {
  id: "tabs",
  title: "Tabs widget",
  summary: "A real tab role, selected state, and arrow-key navigation.",
  category: "controls",
  icon: "🗂️",
  affects: ["screenReader", "keyboard", "switchControl", "colorBlind"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Try the broken tabs with the keyboard: Tab skips straight past them and " +
      "the arrow keys do nothing, so you can only switch with a mouse. A screen " +
      "reader announces three pieces of plain text, never “tab, selected”. The " +
      "accessible strip takes one Tab stop; Left/Right (and Home/End) move " +
      "between tabs, each is announced as “tab, selected”, and Tab then steps " +
      "into the panel.",
    problems: [
      "The tabs are <div>s, so they aren't focusable and can't be operated by keyboard, Switch Control, or voice.",
      "There are no tab/tablist/tabpanel roles, so a screen reader can't tell it's a tab widget.",
      "Which tab is active is shown by colour alone — invisible to screen readers and hard for colour-blind users.",
      "No arrow-key navigation: the expected Left/Right/Home/End keys do nothing.",
    ],
    fixes: [
      "Use role=\"tablist\" with role=\"tab\" buttons and a role=\"tabpanel\" region.",
      "Track the active tab with aria-selected, not colour alone, and add a non-colour cue like an underline.",
      "Use a roving tabindex so the strip is one Tab stop and the panel is reachable with Tab.",
      "Wire Left/Right to move between tabs and Home/End to jump to the first/last.",
    ],
    inaccessibleCode: `<!-- Not focusable, no roles, no state -->
<div class="tabs">
  <div onclick="show(0)">Overview</div>
  <div onclick="show(1)">Specs</div>
  <div onclick="show(2)">Reviews</div>
</div>
<div class="panel">...</div>
<!-- active tab shown by colour only -->`,
    accessibleCode: `<div role="tablist" aria-label="Product">
  <button role="tab" id="t0"
          aria-controls="p"
          aria-selected="true"
          tabindex="0">Overview</button>
  <button role="tab" id="t1"
          aria-controls="p"
          aria-selected="false"
          tabindex="-1">Specs</button>
</div>
<div id="p" role="tabpanel"
     tabindex="0" aria-labelledby="t0">
  ...
</div>
<!-- Left/Right move; only the selected
     tab has tabindex="0" -->`,
    wcag: [
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
      { sc: "2.1.1", title: "Keyboard", level: "A" },
    ],
  },
};
