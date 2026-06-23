// Menu button — open a menu with aria-expanded, Escape, and focus return.
//
// A hover-only dropdown disappears the moment you stop hovering, can't be
// reached or closed with a keyboard, and tells a screen reader nothing. The
// accessible version is a real menu button: a <button aria-haspopup
// aria-expanded> that opens a menu, closes on Escape (returning focus to the
// button), closes on an outside click, and supports arrow-key roving inside.

import { h, uid } from "../dom.js";

const ACTIONS = ["Edit", "Duplicate", "Delete"];

// ---------------------------------------------------------------------------
// INACCESSIBLE: a hover-only dropdown. It opens on mouseenter and vanishes on
// mouseleave, has no aria, isn't keyboard reachable, and there's no way to close
// it from the keyboard.
// ---------------------------------------------------------------------------
function inaccessible() {
  const menu = h(
    "div",
    {
      style: {
        position: "absolute",
        top: "100%",
        left: "0",
        minWidth: "10rem",
        background: "#fff",
        border: "1px solid #bbb",
        borderRadius: "6px",
        boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
        display: "none",
        zIndex: "5",
      },
    },
    // Menu "items" are plain divs — not focusable, no roles.
    ACTIONS.map((a) =>
      h("div", { style: { padding: "0.5rem 0.9rem", cursor: "pointer" } }, a),
    ),
  );

  const wrap = h(
    "div",
    {
      style: { position: "relative", display: "inline-block" },
      // Hover only: keyboard users can never see this, and it vanishes the
      // instant the pointer leaves.
      onMouseenter: () => {
        menu.style.display = "block";
      },
      onMouseleave: () => {
        menu.style.display = "none";
      },
    },
    h(
      "div",
      {
        style: {
          padding: "0.55rem 1rem",
          background: "#1f5fbf",
          color: "#fff",
          borderRadius: "6px",
          cursor: "pointer",
          display: "inline-block",
        },
      },
      "Actions ▾",
    ),
    menu,
  );

  return h(
    "div",
    { class: "demo stack" },
    wrap,
    h("p", { class: "note" }, "Hover-only — Tab can't reach it and Escape can't close it."),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a <button aria-haspopup="true" aria-expanded> that toggles a menu.
// Escape closes it and returns focus to the button; an outside click closes it;
// aria-expanded stays in sync. Bonus: Up/Down/Home/End rove between items.
// ---------------------------------------------------------------------------
function accessible() {
  const menuId = uid("menu");
  let open = false;
  /** @type {HTMLButtonElement[]} */
  const items = [];

  const button = h(
    "button",
    {
      type: "button",
      class: "btn",
      "aria-haspopup": "true",
      "aria-expanded": "false",
      "aria-controls": menuId,
      onClick: () => (open ? close() : openMenu({ focusFirst: true })),
      onKeydown: (e) => {
        // Down / Up open the menu and place focus on an item.
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          openMenu({ focusFirst: e.key === "ArrowDown" });
        }
      },
    },
    "Actions ▾",
  );

  const menu = h(
    "div",
    {
      id: menuId,
      role: "menu",
      "aria-label": "Actions",
      hidden: true,
      style: {
        position: "absolute",
        top: "100%",
        left: "0",
        minWidth: "10rem",
        marginTop: "0.25rem",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        boxShadow: "var(--shadow)",
        padding: "0.25rem",
        zIndex: "5",
      },
    },
    ACTIONS.map((label, i) =>
      h(
        "button",
        {
          type: "button",
          role: "menuitem",
          tabindex: "-1",
          ref: (el) => items.push(el),
          onClick: () => {
            // (A real app would run the action here.)
            close({ focusButton: true });
          },
          onKeydown: (e) => onItemKeydown(e, i),
          style: {
            display: "block",
            width: "100%",
            textAlign: "left",
            font: "inherit",
            padding: "0.5rem 0.9rem",
            border: "none",
            background: "transparent",
            color: "var(--text)",
            borderRadius: "4px",
            cursor: "pointer",
          },
        },
        label,
      ),
    ),
  );

  function openMenu({ focusFirst = true } = {}) {
    open = true;
    menu.hidden = false;
    button.setAttribute("aria-expanded", "true");
    const target = focusFirst ? items[0] : items[items.length - 1];
    if (target) target.focus();
  }

  function close({ focusButton = false } = {}) {
    open = false;
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
    // Return focus to the button so the keyboard user isn't stranded.
    if (focusButton) button.focus();
  }

  function onItemKeydown(event, index) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        items[(index + 1) % items.length].focus();
        break;
      case "ArrowUp":
        event.preventDefault();
        items[(index - 1 + items.length) % items.length].focus();
        break;
      case "Home":
        event.preventDefault();
        items[0].focus();
        break;
      case "End":
        event.preventDefault();
        items[items.length - 1].focus();
        break;
      case "Escape":
        event.preventDefault();
        // Escape closes the menu AND returns focus to the button.
        close({ focusButton: true });
        break;
      default:
        break;
    }
  }

  // An outside click closes the menu (no focus move — the pointer is elsewhere).
  function onDocPointer(e) {
    if (open && !wrap.contains(e.target)) close();
  }
  document.addEventListener("click", onDocPointer);

  const wrap = h(
    "div",
    { style: { position: "relative", display: "inline-block" } },
    button,
    menu,
  );

  return h(
    "div",
    { class: "demo stack" },
    wrap,
    h("p", { class: "note" }, "Open with Enter/Space or the arrow keys; Escape closes and returns focus to the button."),
  );
}

export const menuButtonExample = {
  id: "menu-button",
  title: "Menu button",
  summary: "A button that opens a menu, with aria-expanded, Escape, and focus return.",
  category: "controls",
  icon: "▾",
  affects: ["screenReader", "keyboard", "switchControl", "motor"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "The broken menu only appears while the pointer hovers it, so a keyboard " +
      "user can never open it and a screen reader never sees it. The fixed menu " +
      "button takes a Tab stop, opens with Enter, Space, or the arrow keys, lets " +
      "you move through items with Up/Down, and closes with Escape — and crucially " +
      "Escape puts focus back on the button instead of dumping it at the top of " +
      "the page.",
    problems: [
      "The menu opens on hover only, so it's unreachable by keyboard, Switch Control, or voice.",
      "It has no aria-haspopup or aria-expanded, so a screen reader can't tell there's a menu or whether it's open.",
      "The items are <div>s with no menuitem role and no focus, so they can't be operated without a mouse.",
      "There's no way to dismiss it from the keyboard, and focus is never managed.",
    ],
    fixes: [
      "Use a <button aria-haspopup=\"true\" aria-expanded> and keep aria-expanded in sync as it opens and closes.",
      "Make Escape close the menu and return focus to the button so the user isn't stranded.",
      "Close the menu on an outside click as well.",
      "Give items role=\"menuitem\" and rove focus between them with Up/Down/Home/End.",
    ],
    inaccessibleCode: `<!-- Hover only, no aria, no keyboard -->
<div class="menu-wrap"
     onmouseenter="show()"
     onmouseleave="hide()">
  <div class="trigger">Actions &#9662;</div>
  <div class="menu">
    <div>Edit</div>
    <div>Delete</div>
  </div>
</div>`,
    accessibleCode: `<button aria-haspopup="true"
        aria-expanded="false"
        aria-controls="m"
        onclick="toggle()">
  Actions &#9662;
</button>
<div id="m" role="menu" hidden>
  <button role="menuitem"
          tabindex="-1">Edit</button>
  <button role="menuitem"
          tabindex="-1">Delete</button>
</div>
<!-- Escape closes and refocuses the
     button; outside click also closes -->`,
    wcag: [
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
      { sc: "2.1.1", title: "Keyboard", level: "A" },
    ],
  },
};
