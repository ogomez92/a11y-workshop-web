// Toggle switch — announce the on/off state.
//
// A styled on/off toggle is a classic "looks like a control, isn't one" trap.
// The accessible version shows two valid routes: a native checkbox, and a
// custom role="switch" wired up with keyboard support and aria-checked.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: a pretty pill that toggles on click only. No role, no state,
// no keyboard, not in the tab order.
// ---------------------------------------------------------------------------
function inaccessible() {
  let on = false;
  const knob = h("span", {
    style: {
      position: "absolute",
      top: "2px",
      left: "2px",
      width: "1.4rem",
      height: "1.4rem",
      borderRadius: "50%",
      background: "#fff",
      transition: "transform 0.15s ease",
    },
  });
  const track = h(
    "div",
    {
      style: {
        position: "relative",
        width: "3rem",
        height: "1.65rem",
        borderRadius: "999px",
        background: "#bbb",
        cursor: "pointer",
      },
      onClick: () => {
        on = !on;
        track.style.background = on ? "#1f5fbf" : "#bbb";
        knob.style.transform = on ? "translateX(1.35rem)" : "translateX(0)";
      },
    },
    knob,
  );

  return h(
    "div",
    { class: "demo row" },
    track,
    // The label is a separate, unassociated bit of text.
    h("span", null, "Wi-Fi"),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE (option A): a native checkbox styled as a switch — simplest path.
// ACCESSIBLE (option B): a custom role="switch" button with full keyboard.
// ---------------------------------------------------------------------------
function accessible() {
  // --- Custom switch ---
  const labelId = uid("sw-label");
  let on = false;

  const knob = h("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      top: "2px",
      left: "2px",
      width: "1.4rem",
      height: "1.4rem",
      borderRadius: "50%",
      background: "#fff",
      transition: "transform 0.15s ease",
    },
  });

  const sw = h(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": "false",
      "aria-labelledby": labelId,
      style: {
        position: "relative",
        width: "3rem",
        height: "1.65rem",
        borderRadius: "999px",
        background: "#888",
        border: "none",
        padding: "0",
        cursor: "pointer",
      },
      onClick: toggle,
    },
    knob,
  );

  function toggle() {
    on = !on;
    sw.setAttribute("aria-checked", on ? "true" : "false");
    sw.style.background = on ? "#1f5fbf" : "#888";
    knob.style.transform = on ? "translateX(1.35rem)" : "translateX(0)";
  }
  // A <button> already handles Enter and Space, so no extra key handler needed.

  return h(
    "div",
    { class: "demo stack" },

    // Option A — the boring, robust answer.
    h(
      "div",
      { class: "row" },
      h("input", { id: "native-switch", type: "checkbox", role: "switch" }),
      h("label", { htmlFor: "native-switch" }, "Wi-Fi (native checkbox as switch)"),
    ),

    // Option B — a custom switch done right.
    h(
      "div",
      { class: "row" },
      sw,
      h("span", { id: labelId }, "Bluetooth (custom role=\"switch\")"),
    ),
    h("p", { class: "note" }, "Both announce their on/off state and work from the keyboard."),
  );
}

export const toggleSwitchExample = {
  id: "toggle-switch",
  title: "Toggle switch",
  summary: "Announce on/off state and make the whole control keyboard-operable.",
  category: "controls",
  icon: "🔘",
  affects: ["screenReader", "keyboard", "switchControl", "voiceControl"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Try to reach the broken toggle with the Tab key — you can't, and a screen " +
      "reader never announces it as a switch or says whether it's on or off. The " +
      "fixed switches are reachable with Tab, toggle with Space/Enter, and announce " +
      "“switch, on/off”.",
    problems: [
      "The toggle is a <div>, so it isn't in the tab order and can't be operated by keyboard, Switch Control, or voice.",
      "It has no role, so a screen reader doesn't know it's a switch.",
      "Its on/off state is conveyed only by colour and knob position — never exposed programmatically.",
      "The “Wi-Fi” label isn't associated with the control.",
    ],
    fixes: [
      "Use a native <input type=\"checkbox\"> (optionally role=\"switch\") — it's focusable, operable, and announces its state for free.",
      "For a custom switch, use a <button> with role=\"switch\" and keep aria-checked in sync.",
      "A <button> handles Enter and Space natively, so the custom switch needs no extra key handling.",
      "Associate the label with aria-labelledby (custom) or <label for> (native).",
    ],
    inaccessibleCode: `<!-- Not focusable, no role, no state -->
<div class="track" onclick="toggle()">
  <span class="knob"></span>
</div>
<span>Wi-Fi</span>`,
    accessibleCode: `<!-- Option A: native -->
<input id="wifi" type="checkbox" role="switch">
<label for="wifi">Wi-Fi</label>

<!-- Option B: custom switch -->
<span id="bt-label">Bluetooth</span>
<button type="button" role="switch"
        aria-checked="false"
        aria-labelledby="bt-label"
        onclick="toggle()">
  <span class="knob" aria-hidden="true"></span>
</button>
<!-- a <button> already toggles on Enter / Space -->`,
    wcag: [
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
      { sc: "2.1.1", title: "Keyboard", level: "A" },
    ],
  },
};
