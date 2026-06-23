// Input purpose — the right keyboard, autofill, and a programmatic purpose.
//
// A field that says "Email" but is a plain type="text" with a placeholder
// can't autofill, brings up the wrong on-screen keyboard, and tells assistive
// tech nothing about what it collects. type/inputmode/autocomplete fix all three.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: type="text" everywhere, placeholders instead of <label>, and no
// autocomplete or inputmode — so no autofill, the wrong mobile keyboard, and no
// identified input purpose.
// ---------------------------------------------------------------------------
function inaccessible() {
  const inputStyle = {
    padding: "0.55rem 0.7rem",
    border: "1px solid #888",
    borderRadius: "6px",
    width: "100%",
    maxWidth: "24rem",
  };

  return h(
    "form",
    { class: "demo stack", onSubmit: (e) => e.preventDefault() },

    // Placeholder is not a label, and type="text" gives a QWERTY keyboard for a
    // phone number and no autofill for any of these.
    h("input", { type: "text", placeholder: "Name", style: inputStyle }),
    h("input", { type: "text", placeholder: "Email", style: inputStyle }),
    h("input", { type: "text", placeholder: "Phone", style: inputStyle }),

    h(
      "div",
      {
        role: null,
        style: {
          background: "#1f5fbf",
          color: "#fff",
          padding: "0.6rem 1rem",
          borderRadius: "6px",
          textAlign: "center",
          maxWidth: "24rem",
          cursor: "pointer",
        },
        onClick: () => {},
      },
      "Save",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: real <label for>, the right type, an autocomplete token that names
// each field's purpose, and inputmode for the right on-screen keyboard.
// ---------------------------------------------------------------------------
function accessible() {
  const nameId = uid("name");
  const emailId = uid("email");
  const phoneId = uid("phone");

  return h(
    "form",
    { class: "demo stack", onSubmit: (e) => e.preventDefault() },

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: nameId }, "Full name"),
      // autocomplete="name" lets the browser offer the stored name.
      h("input", {
        id: nameId,
        type: "text",
        name: "name",
        autocomplete: "name",
      }),
    ),

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: emailId }, "Email address"),
      // type="email" + autocomplete="email": the @-friendly keyboard and autofill.
      h("input", {
        id: emailId,
        type: "email",
        name: "email",
        autocomplete: "email",
      }),
    ),

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: phoneId }, "Phone number"),
      // type="tel" + inputmode="numeric" bring up the dial pad; autocomplete="tel"
      // offers the stored number.
      h("input", {
        id: phoneId,
        type: "tel",
        name: "phone",
        autocomplete: "tel",
        inputmode: "numeric",
      }),
    ),

    h("button", { class: "btn", type: "submit" }, "Save"),
    h(
      "p",
      { class: "note" },
      "The right type and autocomplete power autofill and the correct mobile keyboard.",
    ),
  );
}

export const autocompleteExample = {
  id: "autocomplete",
  title: "Input purpose (autocomplete)",
  summary: "The right keyboard, autofill, and a programmatic purpose for each field.",
  category: "forms",
  icon: "🔡",
  affects: ["motor", "cognitive", "lowVision", "screenReader"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Open the broken form on a phone (or in a mobile emulator): tapping the " +
      "“Phone” field brings up a full QWERTY keyboard, and the browser never " +
      "offers to autofill your saved name, email or number. Tab through with a " +
      "screen reader and each field is announced as a bare “edit text”. In the " +
      "fixed form the phone field shows a numeric keypad, autofill is offered, " +
      "and every field has a spoken name.",
    problems: [
      "Every field is type=\"text\", so the phone field gets a QWERTY keyboard instead of a numeric keypad.",
      "There is no autocomplete attribute, so the browser can't offer to autofill the user's saved details.",
      "Without an autocomplete token the field's purpose isn't exposed programmatically (WCAG 1.3.5).",
      "The only “label” is a placeholder, which disappears on typing and isn't a reliable accessible name.",
    ],
    fixes: [
      "Use the matching type: type=\"email\" and type=\"tel\" so the right on-screen keyboard appears.",
      "Add an autocomplete token (name, email, tel) so the browser autofills and the purpose is identified.",
      "Add inputmode=\"numeric\" where a digit pad is the best keyboard, e.g. a phone number.",
      "Give every input a real <label for> so it keeps a permanent, spoken accessible name.",
    ],
    inaccessibleCode: `<!-- Placeholder, no type, no purpose -->
<input type="text" placeholder="Name">
<input type="text" placeholder="Email">
<input type="text" placeholder="Phone">
<!-- Wrong keyboard, no autofill -->`,
    accessibleCode: `<label for="name">Full name</label>
<input id="name" type="text"
       autocomplete="name">

<label for="email">Email address</label>
<input id="email" type="email"
       autocomplete="email">

<label for="phone">Phone number</label>
<input id="phone" type="tel"
       autocomplete="tel"
       inputmode="numeric">`,
    wcag: [
      { sc: "1.3.5", title: "Identify Input Purpose", level: "AA" },
      { sc: "3.3.2", title: "Labels or Instructions", level: "A" },
    ],
  },
};
