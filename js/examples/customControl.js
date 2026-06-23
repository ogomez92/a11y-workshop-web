// Custom control — a <div> that pretends to be a button.
//
// Styling a <div> to look clickable gives you none of what a button is: no
// role, no place in the tab order, no Enter/Space handling. The accessible
// version shows the right answer (a real <button>) and the careful fallback
// (div with role, tabindex and a keydown handler) side by side.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: a <div onclick> dressed up as a button. It works with a mouse
// and nothing else — no role, not focusable, no keyboard, no name for voice.
// ---------------------------------------------------------------------------
function inaccessible() {
  const status = h("p", { class: "note", style: { minHeight: "1.2rem" } });

  // A clickable div: mouse-only. Not in the tab order, no role, no keys.
  const fakeButton = h(
    "div",
    {
      style: {
        display: "inline-block",
        background: "#1f5fbf",
        color: "#fff",
        padding: "0.6rem 1rem",
        borderRadius: "6px",
        cursor: "pointer",
        userSelect: "none",
      },
      onClick: () => {
        status.textContent = "Saved (mouse only).";
      },
    },
    "Save",
  );

  return h("div", { class: "demo stack" }, fakeButton, status);
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: the primary answer is a real <button>. Alongside it we wire a
// custom div[role="button"] done correctly — focusable and operable with both
// Enter and Space — to show the fallback pattern actually working.
// ---------------------------------------------------------------------------
function accessible() {
  const status = h("p", { class: "note", style: { minHeight: "1.2rem" } });

  // The right answer: a real button — role, focus, and keys for free.
  const realButton = h(
    "button",
    {
      type: "button",
      class: "btn",
      onClick: () => {
        status.textContent = "Saved with the real <button>.";
      },
    },
    "Save",
  );

  // The careful fallback: a div given a role, a tab stop, and key handlers.
  function activate() {
    status.textContent = "Saved with the custom div button.";
  }
  const customButton = h(
    "div",
    {
      role: "button",
      tabindex: "0",
      style: {
        display: "inline-block",
        background: "transparent",
        color: "var(--brand)",
        border: "1px solid var(--brand)",
        padding: "0.6rem 1rem",
        borderRadius: "6px",
        cursor: "pointer",
        userSelect: "none",
      },
      onClick: activate,
      // A real button fires on Enter and Space; we must do that by hand.
      onKeydown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault(); // stop Space scrolling the page
          activate();
        }
      },
    },
    "Save (custom)",
  );

  return h(
    "div",
    { class: "demo stack" },
    h("div", { class: "row" }, realButton, customButton),
    status,
    h(
      "p",
      { class: "note" },
      "Prefer the native <button>. Use the role/tabindex/keydown div only when you truly can't.",
    ),
  );
}

export const customControlExample = {
  id: "custom-control",
  title: "Custom control (div as button)",
  summary: "Styled clickable text needs a role, focusability and key handlers.",
  category: "controls",
  icon: "👆",
  affects: ["screenReader", "keyboard", "switchControl", "voiceControl"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Try to reach the broken “Save” with the Tab key — you can't, and Enter or " +
      "Space do nothing. A screen reader never announces it as a button. In the " +
      "fixed demo both the real button and the custom div take focus with Tab, " +
      "show a focus ring, activate with Enter and Space, and announce “button”.",
    problems: [
      "The control is a <div>, so it has no button role and screen readers don't announce it as one.",
      "It isn't in the tab order, so keyboard, Switch Control and many other input methods can't reach it.",
      "Even if focused, it has no Enter/Space handling — a real button activates on both.",
      "With no role or name, voice control has nothing to target.",
    ],
    fixes: [
      "Use a real <button> — you get the role, focusability, keyboard activation and naming for free.",
      "If you must reuse a <div>, add role=\"button\" so it's announced as one.",
      "Add tabindex=\"0\" so it joins the tab order, and a visible focus style.",
      "Add a keydown handler that activates on Enter and Space (and preventDefault on Space so the page doesn't scroll).",
    ],
    inaccessibleCode: `<!-- Mouse-only: no role, no focus, no keys -->
<div class="btn" onclick="save()">
  Save
</div>`,
    accessibleCode: `<!-- Best: a real button -->
<button type="button" onclick="save()">
  Save
</button>

<!-- Fallback: a div done correctly -->
<div role="button" tabindex="0"
     onclick="save()"
     onkeydown="onKey(event)">
  Save
</div>

<script>
function onKey(e) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault(); // Space scrolls otherwise
    save();
  }
}
</script>`,
    wcag: [
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
      { sc: "2.1.1", title: "Keyboard", level: "A" },
    ],
  },
};
