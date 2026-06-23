// Disabled controls — truly disable, and say why.
//
// Dimming a button with opacity while it stays clickable and focusable is a
// trap: it looks unavailable but isn't, and nothing tells assistive tech it's
// off. Either use the real disabled attribute, or use aria-disabled plus a
// visible reason so people can discover what to do.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: a "disabled" Submit that's only dimmed with opacity. It's still
// in the tab order, still clickable, and nothing announces it as unavailable —
// and there's no hint about what unlocks it.
// ---------------------------------------------------------------------------
function inaccessible() {
  let accepted = false;
  const status = h("p", { class: "note", style: { minHeight: "1.2rem" } });

  const submit = h(
    "button",
    {
      type: "button",
      style: {
        appearance: "none",
        font: "inherit",
        fontWeight: "600",
        padding: "0.55rem 1rem",
        borderRadius: "6px",
        border: "1px solid #1f5fbf",
        background: "#1f5fbf",
        color: "#fff",
        // Looks unavailable — but it's a lie. Still clickable and focusable.
        opacity: accepted ? "1" : "0.4",
        cursor: "pointer",
      },
      onClick: () => {
        // It fires whether or not the box is ticked — the dimming is cosmetic.
        status.textContent = accepted
          ? "Submitted."
          : "Submitted anyway (the “disabled” look did nothing).";
      },
    },
    "Submit",
  );

  const check = h("input", {
    id: "accept-bad",
    type: "checkbox",
    onChange: (e) => {
      accepted = e.target.checked;
      submit.style.opacity = accepted ? "1" : "0.4";
    },
  });

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { class: "row" },
      check,
      h("label", { htmlFor: "accept-bad" }, "I accept"),
    ),
    submit,
    status,
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a real disabled attribute, so the button is skipped by Tab and
// announced as unavailable — plus visible text saying what enables it. The
// code snippet also shows the aria-disabled alternative that keeps focus.
// ---------------------------------------------------------------------------
function accessible() {
  const hintId = uid("submit-hint");
  const status = h("p", { class: "note", style: { minHeight: "1.2rem" } });

  const submit = h(
    "button",
    {
      type: "button",
      class: "btn",
      // The real attribute: skipped in the tab order, announced "dimmed".
      disabled: true,
      "aria-describedby": hintId,
      onClick: () => {
        status.textContent = "Submitted.";
      },
    },
    "Submit",
  );

  const check = h("input", {
    id: "accept-good",
    type: "checkbox",
    onChange: (e) => {
      submit.disabled = !e.target.checked;
    },
  });

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { class: "row" },
      check,
      h("label", { htmlFor: "accept-good" }, "I accept the terms"),
    ),
    submit,
    // The visible reason — so nobody is left wondering why it won't work.
    h(
      "p",
      { id: hintId, class: "field__hint" },
      "Tick “I accept the terms” to enable Submit.",
    ),
    status,
  );
}

export const disabledStateExample = {
  id: "disabled-state",
  title: "Disabled controls",
  summary: "Truly disable, or use aria-disabled with a reason — don't just dim.",
  category: "controls",
  icon: "🚫",
  affects: ["screenReader", "cognitive", "keyboard"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "In the broken demo, Tab still lands on the dimmed Submit and pressing it " +
      "submits even though “I accept” is unticked; a screen reader announces an " +
      "ordinary button with no hint that it's off or why. In the fixed demo the " +
      "disabled button is skipped by Tab and announced as unavailable, and a " +
      "visible line explains that ticking the box enables it.",
    problems: [
      "The button is only dimmed with opacity, so it stays clickable and still does its action.",
      "It remains in the tab order and is announced as an ordinary, available button.",
      "Nothing tells assistive tech the control is unavailable — the “disabled” state is purely visual.",
      "There's no visible reason explaining what the user must do to enable it.",
    ],
    fixes: [
      "Use the real disabled attribute so the control can't be clicked or focused and is announced as unavailable.",
      "Add visible text (linked with aria-describedby) saying exactly what enables the control.",
      "Keep the enabling condition obvious and nearby, not hidden in a tooltip.",
      "If users need to discover the reason, prefer aria-disabled=\"true\" — it keeps the control focusable so the explanation can be read — and block the action in your handler.",
    ],
    inaccessibleCode: `<!-- Dimmed but still clickable & focusable -->
<input type="checkbox" id="ok"> I accept
<button style="opacity:.4" onclick="submit()">
  Submit
</button>
<!-- Fires even when "I accept" is unticked -->`,
    accessibleCode: `<!-- Real disabled: skipped & announced -->
<input type="checkbox" id="ok"> I accept
<button disabled aria-describedby="why">
  Submit
</button>
<p id="why">Tick "I accept" to enable Submit.</p>

<!-- Alternative: stays focusable so the -->
<!-- reason is discoverable -->
<button aria-disabled="true"
        aria-describedby="why">
  Submit
</button>
<!-- and block the action in onclick -->`,
    wcag: [
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
      { sc: "3.3.2", title: "Labels or Instructions", level: "A" },
    ],
  },
};
