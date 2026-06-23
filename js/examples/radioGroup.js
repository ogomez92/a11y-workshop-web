// Radio group — a real single-choice group.
//
// A set of clickable <div>s where the chosen one is just a different colour is
// not a radio group: there's no grouping, no "1 of 3", no keyboard. A native
// <fieldset>/<legend> with <input type="radio"> gives all of that for free.

import { h, uid } from "../dom.js";

const OPTIONS = [
  { value: "standard", label: "Standard (3–5 days)" },
  { value: "express", label: "Express (next day)" },
  { value: "overnight", label: "Overnight" },
];

// ---------------------------------------------------------------------------
// INACCESSIBLE: clickable <div> rows. The selected one is shown by colour only;
// there's no group, no role, no selected state in the accessibility tree, and
// no keyboard.
// ---------------------------------------------------------------------------
function inaccessible() {
  let selected = "standard";

  const rows = OPTIONS.map((opt) => {
    const row = h(
      "div",
      {
        // No role, no tabindex — a div that only listens for clicks.
        style: {
          padding: "0.6rem 0.8rem",
          borderRadius: "6px",
          cursor: "pointer",
          // Selection is conveyed by background colour ALONE.
          background: opt.value === selected ? "#1f5fbf" : "#eef1f5",
          color: opt.value === selected ? "#fff" : "#1a1d21",
        },
        onClick: () => {
          selected = opt.value;
          for (const [v, el] of rowMap) {
            const on = v === selected;
            el.style.background = on ? "#1f5fbf" : "#eef1f5";
            el.style.color = on ? "#fff" : "#1a1d21";
          }
        },
      },
      opt.label,
    );
    return [opt.value, row];
  });
  const rowMap = new Map(rows);

  return h(
    "div",
    { class: "demo stack" },
    // A heading-looking <div>, not associated with the options as a group.
    h("div", { style: { fontWeight: "600" } }, "Shipping method"),
    ...rows.map(([, el]) => el),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a native fieldset/legend wrapping real radios. The browser gives
// us the group name, "selected, 1 of 3", and arrow-key navigation for free.
// ---------------------------------------------------------------------------
function accessible() {
  const name = uid("ship");

  const fields = OPTIONS.map((opt, i) => {
    const id = `${name}-${opt.value}`;
    return h(
      "div",
      { class: "row" },
      h("input", {
        id,
        type: "radio",
        name, // the shared name is what makes them ONE group
        value: opt.value,
        checked: i === 0, // a sensible default selection
      }),
      h("label", { htmlFor: id }, opt.label),
    );
  });

  return h(
    "div",
    { class: "demo stack" },
    h(
      "fieldset",
      { style: { border: "1px solid var(--border)", borderRadius: "8px", padding: "0.85rem 1rem" } },
      // <legend> names the whole group for assistive tech.
      h("legend", { style: { fontWeight: "600", padding: "0 0.35rem" } }, "Shipping method"),
      ...fields,
    ),
    h(
      "p",
      { class: "note" },
      "Tab to the group, then use the arrow keys to choose — the browser does that for free.",
    ),
  );
}

export const radioGroupExample = {
  id: "radio-group",
  title: "Radio button group",
  summary: "A real single-choice group with a label and a selected state.",
  category: "controls",
  icon: "🔘",
  affects: ["screenReader", "keyboard", "switchControl", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "With a screen reader, move onto the broken options: each is read as plain " +
      "text, there's no “Shipping method” group name, no “1 of 3”, and no “selected” " +
      "— and you can't reach them with Tab or change them with the arrow keys. In " +
      "the fixed group, Tab lands on the selected radio, it announces the group " +
      "name and “selected, 1 of 3”, and the arrow keys move the choice.",
    problems: [
      "The options are <div>s with no radio role, so a screen reader reads them as plain text.",
      "Which option is chosen is shown by background colour alone — invisible to assistive tech and to colour-blind users.",
      "There's no group: the “Shipping method” heading isn't associated with the options, so the choice has no name.",
      "Nothing is keyboard-operable — you can't Tab to the options or pick with the arrow keys.",
    ],
    fixes: [
      "Wrap the choices in a <fieldset> with a <legend> so the group has a name.",
      "Use native <input type=\"radio\"> with a shared name attribute and a <label> each.",
      "The browser then exposes role, the checked state (“selected, 1 of 3”) and arrow-key navigation for free.",
      "If you must build a custom one, use role=\"radiogroup\"/role=\"radio\", a roving tabindex, and arrow-key handlers.",
    ],
    inaccessibleCode: `<!-- No group, no role, colour-only state -->
<div>Shipping method</div>
<div onclick="pick('standard')"
     style="background:#1f5fbf">Standard</div>
<div onclick="pick('express')">Express</div>
<div onclick="pick('overnight')">Overnight</div>`,
    accessibleCode: `<!-- Native: announces "selected, 1 of 3" -->
<fieldset>
  <legend>Shipping method</legend>
  <label>
    <input type="radio" name="ship" checked>
    Standard
  </label>
  <label>
    <input type="radio" name="ship"> Express
  </label>
  <label>
    <input type="radio" name="ship"> Overnight
  </label>
</fieldset>

<!-- Custom alternative: -->
<!-- role="radiogroup" aria-label="Shipping" -->
<!-- role="radio" aria-checked, roving -->
<!-- tabindex, and Arrow-key handlers -->`,
    wcag: [
      { sc: "1.3.1", title: "Info and Relationships", level: "A" },
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
    ],
  },
};
