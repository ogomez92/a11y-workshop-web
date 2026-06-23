// Keyboard focus order — Tab should follow the order people read.
//
// Positive tabindex values let you hand-pick the tab order, and they almost
// always make it worse: Tab jumps around the page in a sequence that has nothing
// to do with the visual layout. The fix is to write the DOM in reading order
// and never reach for a positive tabindex.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: positive tabindex values scramble the tab order. Visually the
// form reads First name → Last name → Submit, but Tab visits Last name, then
// Submit, then First name.
// ---------------------------------------------------------------------------
function inaccessible() {
  const firstId = uid("first");
  const lastId = uid("last");

  return h(
    "form",
    { class: "demo stack", onSubmit: (e) => e.preventDefault() },

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: firstId }, "First name"),
      // Anti-pattern: tabindex="3" sends this field LAST in the tab order.
      h("input", { id: firstId, type: "text", tabindex: "3" }),
    ),

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: lastId }, "Last name"),
      // Anti-pattern: tabindex="1" pulls this field to the FRONT of the order.
      h("input", { id: lastId, type: "text", tabindex: "1" }),
    ),

    // Anti-pattern: tabindex="2" puts Submit in the MIDDLE, before First name.
    h("button", { class: "btn", type: "submit", tabindex: "2" }, "Submit"),

    h(
      "p",
      { class: "note" },
      "Press Tab from the First name field and feel the jumble: focus jumps " +
        "Last name → Submit → First name instead of top to bottom.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: identical form in natural DOM order with no positive tabindex.
// Tab simply follows the source, which here matches the visual order.
// ---------------------------------------------------------------------------
function accessible() {
  const firstId = uid("first");
  const lastId = uid("last");

  return h(
    "form",
    { class: "demo stack", onSubmit: (e) => e.preventDefault() },

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: firstId }, "First name"),
      // No tabindex: source order IS the tab order.
      h("input", { id: firstId, type: "text" }),
    ),

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: lastId }, "Last name"),
      h("input", { id: lastId, type: "text" }),
    ),

    h("button", { class: "btn", type: "submit" }, "Submit"),

    h(
      "p",
      { class: "note" },
      "The fix is simply to write the DOM in the order people read it: " +
        "Tab now goes First name → Last name → Submit.",
    ),
  );
}

export const focusOrderExample = {
  id: "focus-order",
  title: "Keyboard focus order",
  summary: "Tab order should follow the visual order — and never use positive tabindex.",
  category: "forms",
  icon: "↹",
  affects: ["keyboard", "switchControl", "screenReader", "motor"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Click the First name field of the broken form, then press Tab repeatedly. " +
      "Focus jumps Last name → Submit → First name — a sequence that has nothing " +
      "to do with where the fields sit on screen, so a keyboard or switch user " +
      "loses their place. Do the same in the fixed form and focus moves top to " +
      "bottom, exactly as the form reads.",
    problems: [
      "Positive tabindex values (1, 2, 3) override the natural order, so Tab visits the fields out of sequence.",
      "The on-screen order and the tab order disagree, which disorients keyboard, switch and screen-reader users (WCAG 2.4.3).",
      "Any positive tabindex jumps ahead of every element with tabindex 0, so the whole page's order becomes fragile and hard to maintain.",
      "There is no visual cue for the jump, so a sighted keyboard user can't predict where focus will land next.",
    ],
    fixes: [
      "Remove every positive tabindex; let the source order be the focus order.",
      "Write the DOM in the order people read the page, so visual order and tab order match.",
      "Reserve tabindex=\"0\" (make focusable) and tabindex=\"-1\" (focusable only by script) for the rare cases that truly need them.",
      "If the visual order must differ from the source, reorder the DOM rather than patching it with tabindex.",
    ],
    inaccessibleCode: `<!-- Visual order: First, Last, Submit -->
<input id="first" tabindex="3">
<input id="last"  tabindex="1">
<button tabindex="2">Submit</button>
<!-- Tab order: Last, Submit, First -->`,
    accessibleCode: `<!-- Source order = reading order -->
<input id="first">
<input id="last">
<button type="submit">Submit</button>
<!-- No positive tabindex needed -->`,
    wcag: [{ sc: "2.4.3", title: "Focus Order", level: "A" }],
  },
};
