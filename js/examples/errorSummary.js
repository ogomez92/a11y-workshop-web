// Error summary — list the problems and move focus to them.
//
// On a form with several errors, turning the bad fields red is not enough: a
// screen-reader or low-vision user has no idea anything failed, nor where the
// errors are. The pattern is a summary box (role="alert") at the top of the
// form, each problem a link that jumps focus straight to its field.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: on submit, invalid fields just turn red. No summary, no
// announcement, and focus stays on the Submit button.
// ---------------------------------------------------------------------------
function inaccessible() {
  const inputStyle = {
    padding: "0.55rem 0.7rem",
    border: "1px solid #888",
    borderRadius: "6px",
    width: "100%",
    maxWidth: "24rem",
  };

  const email = h("input", { type: "text", placeholder: "Email", style: inputStyle });
  const password = h("input", {
    type: "password",
    placeholder: "Password",
    style: inputStyle,
  });

  function markInvalid(input, bad) {
    // The ONLY feedback is a red border — no text, no announcement, no link.
    input.style.border = bad ? "2px solid #c0303a" : "1px solid #888";
  }

  return h(
    "form",
    { class: "demo stack", onSubmit: (e) => e.preventDefault() },

    // Placeholders instead of labels, to make the gap worse.
    email,
    password,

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
          // Colour the bad fields and... that's it. Focus never moves; a screen
          // reader hears nothing change.
          markInvalid(email, !email.value.includes("@"));
          markInvalid(password, password.value.length < 8);
        },
      },
      "Submit",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: on submit with errors, render a summary box (role="alert") with a
// heading and a list of links to each field. Focus moves to the summary; each
// field gets aria-invalid and an inline error tied via aria-describedby.
// ---------------------------------------------------------------------------
function accessible() {
  const emailId = uid("email");
  const passId = uid("pass");
  const emailErrId = uid("email-err");
  const passErrId = uid("pass-err");
  const summaryId = uid("summary");

  const email = h("input", {
    id: emailId,
    type: "email",
    name: "email",
    autocomplete: "email",
  });
  const emailErr = h("p", { id: emailErrId, class: "field__error", hidden: true });

  const password = h("input", {
    id: passId,
    type: "password",
    name: "password",
    autocomplete: "new-password",
  });
  const passErr = h("p", { id: passErrId, class: "field__error", hidden: true });

  // A slot we fill with the summary box on submit; it starts empty.
  const summarySlot = h("div");

  function setError(input, errEl, message) {
    if (message) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", errEl.id);
      errEl.textContent = message;
      errEl.hidden = false;
    } else {
      input.setAttribute("aria-invalid", "false");
      input.removeAttribute("aria-describedby");
      errEl.textContent = "";
      errEl.hidden = true;
    }
  }

  function validate(event) {
    event.preventDefault();

    const errors = [];
    if (!email.value.includes("@")) {
      const message = "Enter a valid email address (it must contain “@”).";
      setError(email, emailErr, message);
      errors.push({ id: emailId, message });
    } else {
      setError(email, emailErr, null);
    }

    if (password.value.length < 8) {
      const message = "Use a password of at least 8 characters.";
      setError(password, passErr, message);
      errors.push({ id: passId, message });
    } else {
      setError(password, passErr, null);
    }

    if (errors.length === 0) {
      summarySlot.replaceChildren();
      return;
    }

    // Build the summary: role="alert" announces it, the heading counts the
    // problems, and each link's href is "#fieldId" so it focuses that field.
    const links = errors.map((err) =>
      h(
        "li",
        null,
        h(
          "a",
          {
            href: `#${err.id}`,
            onClick: (e) => {
              e.preventDefault();
              document.getElementById(err.id).focus();
            },
          },
          err.message,
        ),
      ),
    );

    const summary = h(
      "div",
      {
        id: summaryId,
        role: "alert",
        // tabindex=-1 lets us move focus here without making it a tab stop.
        tabindex: "-1",
        class: "banner banner--bad",
        style: { display: "block" },
      },
      h(
        "h3",
        { style: { margin: "0 0 0.5rem" } },
        `There ${errors.length === 1 ? "is" : "are"} ${errors.length} ` +
          `problem${errors.length === 1 ? "" : "s"}`,
      ),
      h("ul", { style: { margin: "0", paddingLeft: "1.25rem" } }, links),
    );

    summarySlot.replaceChildren(summary);
    // Move focus to the summary so a screen reader lands on it and reads it.
    summary.focus();
  }

  return h(
    "form",
    { class: "demo stack", onSubmit: validate, novalidate: true },

    summarySlot,

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: emailId }, "Email address"),
      email,
      emailErr,
    ),

    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: passId }, "Password"),
      password,
      passErr,
    ),

    h("button", { class: "btn", type: "submit" }, "Submit"),
  );
}

export const errorSummaryExample = {
  id: "error-summary",
  title: "Error summary",
  summary: "On submit, list each error as links that move focus to the field.",
  category: "forms",
  icon: "⚠️",
  affects: ["screenReader", "cognitive", "lowVision", "motor"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Turn on a screen reader, leave both fields empty in the broken form and " +
      "press Submit: the fields turn red but nothing is spoken and focus stays " +
      "on the button, so you don't know what went wrong or where to go. Do the " +
      "same in the fixed form: a summary is announced (“There are 2 problems”), " +
      "focus lands on it, and activating a link jumps straight to the bad field.",
    problems: [
      "Errors are shown with a red border only — invisible to a screen reader and to many colour-blind users.",
      "There is no summary, so a user can't tell how many fields failed or which ones.",
      "Nothing is announced and focus stays on the Submit button, so a screen-reader user may not notice the submission failed (WCAG 4.1.3).",
      "No way to jump to an error; the user must hunt through the form to find each red field.",
    ],
    fixes: [
      "On submit, render a summary box at the top of the form listing every error.",
      "Give the summary role=\"alert\" so it is announced, and move focus to it (tabindex=\"-1\").",
      "Make each summary item a link whose href is \"#fieldId\", so activating it focuses that field.",
      "Mark each field aria-invalid=\"true\" and tie its inline message with aria-describedby.",
    ],
    inaccessibleCode: `<!-- On submit: just turn fields red -->
<input id="email" style="border:2px solid red">
<input id="password" style="border:2px solid red">
<button>Submit</button>
<!-- No summary, no alert, focus unmoved -->`,
    accessibleCode: `<!-- Rendered on submit, focus moved here -->
<div role="alert" tabindex="-1">
  <h3>There are 2 problems</h3>
  <ul>
    <li><a href="#email">Enter a valid email.</a></li>
    <li><a href="#password">Use 8+ characters.</a></li>
  </ul>
</div>

<input id="email" aria-invalid="true"
       aria-describedby="email-err">
<p id="email-err">Enter a valid email.</p>`,
    wcag: [
      { sc: "3.3.1", title: "Error Identification", level: "A" },
      { sc: "3.3.3", title: "Error Suggestion", level: "AA" },
      { sc: "4.1.3", title: "Status Messages", level: "AA" },
    ],
  },
};
