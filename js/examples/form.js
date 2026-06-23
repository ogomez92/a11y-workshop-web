// Form — labels, errors, and required fields.
//
// The single most common accessibility failure on the web: inputs without real
// labels, validation shown only in red, and <div>s pretending to be controls.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: placeholder "labels", a fake checkbox, a fake submit, and an
// error message that's wired to nothing.
// ---------------------------------------------------------------------------
function inaccessible() {
  const error = h(
    "div",
    { style: { color: "#c0303a", fontWeight: "600", display: "none" } },
    "Please enter your email.",
  );

  let accepted = false;
  const fakeBox = h("span", {
    style: {
      display: "inline-block",
      width: "1.1rem",
      height: "1.1rem",
      border: "1px solid #888",
      background: "transparent",
    },
  });

  const emailField = h("input", {
    type: "text",
    // The "label" is only a placeholder — it vanishes the moment you type, and
    // a screen reader announces just "edit text".
    placeholder: "Email",
    style: {
      padding: "0.55rem 0.7rem",
      border: "1px solid #888",
      borderRadius: "6px",
      width: "100%",
      maxWidth: "24rem",
    },
  });

  return h(
    "form",
    {
      class: "demo stack",
      // Prevent a real navigation; this is a demo.
      onSubmit: (e) => e.preventDefault(),
    },
    // No <label>, no association — placeholder only.
    emailField,
    error,

    // A "checkbox" that is really a clickable span: no role, no checked state.
    h(
      "div",
      {
        class: "row",
        style: { cursor: "pointer" },
        onClick: () => {
          accepted = !accepted;
          fakeBox.style.background = accepted ? "#1f5fbf" : "transparent";
        },
      },
      fakeBox,
      h("span", null, "I accept the terms"),
    ),

    // A "button" that is really a clickable div: not in the tab order, no role.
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
        onClick: () => {
          // The error is shown only in colour, and focus is never moved to it.
          error.style.display = emailField.value ? "none" : "block";
        },
      },
      "Submit",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: real <label>s, a hint via aria-describedby, a real checkbox, a
// real button, and an error that's announced and associated with its field.
// ---------------------------------------------------------------------------
function accessible() {
  const emailId = uid("email");
  const hintId = uid("hint");
  const errId = uid("err");

  const errorEl = h("p", {
    id: errId,
    class: "field__error",
    // role=alert so a screen reader announces it the moment it appears.
    role: "alert",
    hidden: true,
  });

  const input = h("input", {
    id: emailId,
    type: "email",
    name: "email",
    autocomplete: "email",
    required: true,
    "aria-describedby": hintId,
  });

  const submit = h("button", { class: "btn", type: "submit" }, "Submit");

  function validate(event) {
    event.preventDefault();
    const valid = input.value.includes("@");
    if (valid) {
      errorEl.hidden = true;
      input.setAttribute("aria-invalid", "false");
      input.removeAttribute("aria-describedby");
      input.setAttribute("aria-describedby", hintId);
      return;
    }
    errorEl.textContent = "Enter a valid email address (it must contain “@”).";
    errorEl.hidden = false;
    input.setAttribute("aria-invalid", "true");
    // Describe the field by BOTH the hint and the error.
    input.setAttribute("aria-describedby", `${hintId} ${errId}`);
    input.focus();
  }

  return h(
    "form",
    { class: "demo stack", onSubmit: validate, novalidate: true },

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: emailId }, "Email address"),
      input,
      h("span", { id: hintId, class: "field__hint" }, "We’ll only use this to reply."),
      errorEl,
    ),

    // A real checkbox: its <label> names it and clicking the text toggles it.
    h(
      "div",
      { class: "row" },
      h("input", { id: "accept", type: "checkbox", name: "accept" }),
      h("label", { htmlFor: "accept" }, "I accept the terms"),
    ),

    submit,
  );
}

export const formExample = {
  id: "form",
  title: "Form labels & errors",
  summary: "Real labels, a real checkbox and button, and errors that are announced.",
  category: "forms",
  icon: "📝",
  affects: ["screenReader", "cognitive", "motor", "lowVision"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Turn on a screen reader and Tab through each field. In the broken form the " +
      "input is announced as a bare “edit text” with no name, the checkbox and the " +
      "Submit “button” can’t be reached by Tab at all, and the validation message is " +
      "shown only in red — nothing is spoken. Then try the same with the fixed form.",
    problems: [
      "The input has only a placeholder, so its accessible name disappears as soon as you type and a screen reader announces just “edit text”.",
      "The checkbox is a clickable <span> with no role and no checked/unchecked state.",
      "“Submit” is a clickable <div>: it isn’t in the tab order and isn’t announced as a button.",
      "The error is conveyed by red text alone, isn’t linked to the field, and focus is never moved to it.",
    ],
    fixes: [
      "Every input has a <label for> (or wraps one), giving it a permanent accessible name.",
      "A real <input type=\"checkbox\"> with a <label> exposes its role and checked state for free.",
      "A real <button type=\"submit\"> is keyboard-reachable and announced as a button.",
      "On error, aria-invalid is set, the message is linked with aria-describedby, role=\"alert\" announces it, and focus moves to the field.",
    ],
    inaccessibleCode: `<!-- Placeholder is not a label -->
<input type="text" placeholder="Email">

<!-- Fake checkbox: no role, no state -->
<div onclick="toggle()">
  <span class="box"></span> I accept the terms
</div>

<!-- Fake button: not focusable, no role -->
<div onclick="submit()">Submit</div>

<!-- Error: colour only, linked to nothing -->
<div style="color:red">Please enter your email.</div>`,
    accessibleCode: `<label for="email">Email address</label>
<input id="email" type="email" name="email"
       autocomplete="email" required
       aria-describedby="hint email-err"
       aria-invalid="true">
<span id="hint">We'll only use this to reply.</span>
<p id="email-err" role="alert">Enter a valid email address.</p>

<input id="accept" type="checkbox">
<label for="accept">I accept the terms</label>

<button type="submit">Submit</button>`,
    wcag: [
      { sc: "1.3.1", title: "Info and Relationships", level: "A" },
      { sc: "3.3.1", title: "Error Identification", level: "A" },
      { sc: "3.3.2", title: "Labels or Instructions", level: "A" },
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
    ],
  },
};
