// Accordion / disclosure — announce expanded or collapsed.
//
// A clickable header that opens a panel is the classic disclosure widget. Done
// as a bare <div> it's invisible to the keyboard and gives a screen reader no
// hint that it expands. Done as a <button aria-expanded aria-controls> it's
// focusable, operable with Enter/Space for free, and announces its state.

import { h, uid } from "../dom.js";

const ITEMS = [
  {
    q: "Do you ship internationally?",
    a: "Yes — to over 60 countries, with tracked delivery.",
  },
  {
    q: "What is your returns policy?",
    a: "Return any item within 30 days for a full refund.",
  },
  {
    q: "How do I track my order?",
    a: "We email a tracking link the moment it ships.",
  },
];

// ---------------------------------------------------------------------------
// INACCESSIBLE: a clickable <div> header toggles a panel. No aria-expanded, no
// role, no tabindex — so it's not focusable and a screen reader never learns
// that it's a control or whether it's open.
// ---------------------------------------------------------------------------
function inaccessible() {
  return h(
    "div",
    { class: "demo stack" },
    ITEMS.map((item) => {
      let open = false;

      const panel = h(
        "div",
        { style: { padding: "0.6rem 0.9rem", display: "none" } },
        item.a,
      );

      // A plain <div>: no role, no aria-expanded, not in the tab order.
      const header = h(
        "div",
        {
          onClick: () => {
            open = !open;
            panel.style.display = open ? "block" : "none";
            arrow.textContent = open ? "▾" : "▸";
          },
          style: {
            padding: "0.6rem 0.9rem",
            background: "#e7eaee",
            cursor: "pointer",
            fontWeight: "600",
            borderRadius: "6px",
          },
        },
        h("span", { style: { marginRight: "0.5rem" } }, "▸"),
        item.q,
      );
      const arrow = header.firstChild;

      return h(
        "div",
        { style: { border: "1px solid #bbb", borderRadius: "6px", width: "100%", maxWidth: "30rem" } },
        header,
        panel,
      );
    }),
    h("p", { class: "note" }, "Tab never lands on these headers."),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: each header is a real <button aria-expanded aria-controls> that
// toggles its region. aria-expanded stays in sync, and a <button> handles Enter
// and Space natively, so no extra key handling is needed.
// ---------------------------------------------------------------------------
function accessible() {
  return h(
    "div",
    { class: "demo stack" },
    ITEMS.map((item) => {
      const panelId = uid("acc-panel");
      const btnId = uid("acc-btn");
      let open = false;

      const region = h(
        "div",
        {
          id: panelId,
          role: "region",
          "aria-labelledby": btnId,
          hidden: true,
          style: { padding: "0.6rem 0.9rem" },
        },
        item.a,
      );

      const arrow = h("span", { "aria-hidden": "true", style: { marginRight: "0.5rem" } }, "▸");

      const button = h(
        "button",
        {
          type: "button",
          id: btnId,
          // aria-expanded announces the open/closed state; aria-controls links
          // the button to the region it shows.
          "aria-expanded": "false",
          "aria-controls": panelId,
          onClick: () => {
            open = !open;
            button.setAttribute("aria-expanded", open ? "true" : "false");
            // Toggle the native hidden property so closed content is removed
            // from the accessibility tree, not just hidden by CSS.
            region.hidden = !open;
            arrow.textContent = open ? "▾" : "▸";
          },
          style: {
            display: "flex",
            alignItems: "center",
            width: "100%",
            textAlign: "left",
            font: "inherit",
            fontWeight: "600",
            padding: "0.6rem 0.9rem",
            background: "var(--surface-2)",
            color: "var(--text)",
            border: "none",
            cursor: "pointer",
          },
        },
        arrow,
        item.q,
      );
      // A <button> toggles on Enter and Space already — no key handler needed.

      return h(
        "div",
        {
          style: {
            border: "1px solid var(--border)",
            borderRadius: "6px",
            overflow: "hidden",
            width: "100%",
            maxWidth: "30rem",
          },
        },
        h("h3", { style: { margin: "0" } }, button),
        region,
      );
    }),
    h("p", { class: "note" }, "Each header is reachable with Tab and announces expanded or collapsed."),
  );
}

export const accordionExample = {
  id: "accordion",
  title: "Accordion / disclosure",
  summary: "A button that expands a region and announces expanded or collapsed.",
  category: "controls",
  icon: "🪗",
  affects: ["screenReader", "keyboard", "switchControl", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Tab through the broken FAQ: the headers are skipped entirely, so you can " +
      "only open them with a mouse, and a screen reader reads them as plain text " +
      "with no hint that they expand. In the fixed version every header is a " +
      "button you can reach with Tab, toggle with Enter or Space, and it " +
      "announces “collapsed” / “expanded” as you open and close it.",
    problems: [
      "The header is a <div>, so it isn't focusable and can't be operated by keyboard, Switch Control, or voice.",
      "It has no aria-expanded, so a screen reader can't say whether the panel is open or closed.",
      "Without a button role it isn't announced as something you can activate.",
      "Showing the arrow glyph alone conveys state visually but exposes nothing programmatically.",
    ],
    fixes: [
      "Make each header a real <button>, which is focusable and operates on Enter and Space for free.",
      "Add aria-expanded and keep it in sync as the panel opens and closes.",
      "Link the button to its panel with aria-controls, and label the region with aria-labelledby.",
      "Toggle the panel's hidden attribute so closed content leaves the accessibility tree.",
    ],
    inaccessibleCode: `<!-- Not focusable, no state -->
<div class="head" onclick="toggle()">
  <span>&#9656;</span> Do you ship abroad?
</div>
<div class="panel" style="display:none">
  Yes, to over 60 countries.
</div>`,
    accessibleCode: `<h3>
  <button aria-expanded="false"
          aria-controls="p1" id="b1"
          onclick="toggle()">
    Do you ship abroad?
  </button>
</h3>
<div id="p1" role="region"
     aria-labelledby="b1" hidden>
  Yes, to over 60 countries.
</div>
<!-- a button toggles on Enter / Space -->`,
    wcag: [
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
      { sc: "2.1.1", title: "Keyboard", level: "A" },
    ],
  },
};
