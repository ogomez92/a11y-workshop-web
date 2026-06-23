// Slider — adjustable, keyboard-operable, and reports its value.
//
// A drag-only custom track is the worst of both worlds: it needs fine pointer
// control and exposes nothing to assistive tech. A native <input type="range">
// with a <label> and an <output> is adjustable from the keyboard and announces
// its value as it changes.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: a custom track + thumb you can only drag with a pointer. No
// role, no value, no keyboard, not in the tab order.
// ---------------------------------------------------------------------------
function inaccessible() {
  let pct = 50; // 0–100, internal only — never exposed to anyone

  const thumb = h("span", {
    style: {
      position: "absolute",
      top: "-0.35rem",
      left: "calc(50% - 0.6rem)",
      width: "1.2rem",
      height: "1.2rem",
      borderRadius: "50%",
      background: "#1f5fbf",
      cursor: "grab",
    },
  });

  const track = h(
    "div",
    {
      style: {
        position: "relative",
        width: "16rem",
        maxWidth: "100%",
        height: "0.5rem",
        borderRadius: "999px",
        background: "#bbb",
      },
    },
    thumb,
  );

  // Pointer drag only — no keyboard, no exposed value.
  let dragging = false;
  function moveTo(clientX) {
    const rect = track.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    pct = Math.round((x / rect.width) * 100);
    thumb.style.left = `calc(${pct}% - 0.6rem)`;
  }
  thumb.addEventListener("pointerdown", () => {
    dragging = true;
  });
  window.addEventListener("pointermove", (e) => {
    if (dragging) moveTo(e.clientX);
  });
  window.addEventListener("pointerup", () => {
    dragging = false;
  });

  return h(
    "div",
    { class: "demo stack" },
    // A label-looking span, associated with nothing.
    h("span", { style: { fontWeight: "600" } }, "Volume"),
    track,
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a native range input with a real <label> and a live <output>.
// Arrow keys, Home/End and Page Up/Down all work, and the value is announced.
// ---------------------------------------------------------------------------
function accessible() {
  const id = uid("volume");
  const out = h("output", { htmlFor: id }, "50");

  const range = h("input", {
    id,
    type: "range",
    min: "0",
    max: "100",
    step: "1",
    value: "50",
    style: { width: "16rem", maxWidth: "100%" },
    // Mirror the value into the <output> for a visible, live read-out.
    onInput: (e) => {
      out.textContent = e.target.value;
    },
  });

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: id }, "Volume"),
      range,
      h("div", { class: "row" }, h("span", null, "Value: "), out),
    ),
    h(
      "p",
      { class: "note" },
      "Focus the slider and use the arrow keys (or Home/End) — the value updates and is announced.",
    ),
  );
}

export const sliderExample = {
  id: "slider",
  title: "Slider",
  summary: "An adjustable, keyboard-operable slider that reports its value.",
  category: "controls",
  icon: "🎚️",
  affects: ["screenReader", "keyboard", "motor", "switchControl"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Try to reach the broken slider with Tab — you can't, and the arrow keys do " +
      "nothing; a screen reader never announces a slider or any value, and dragging " +
      "the thumb demands fine pointer control. The fixed slider takes focus with " +
      "Tab, moves with the arrow keys and Home/End, and announces “Volume, slider, " +
      "50” and each new value.",
    problems: [
      "The control is a custom <div> track and thumb that you can only operate by dragging with a pointer.",
      "It isn't focusable, so keyboard, Switch Control and motor-impaired users can't reach or adjust it.",
      "It has no slider role and exposes no minimum, maximum or current value to assistive tech.",
      "Its label is a nearby span, not programmatically associated with the control.",
    ],
    fixes: [
      "Use a native <input type=\"range\"> with min, max and step — it's focusable and the arrow keys, Home/End and Page Up/Down all adjust it.",
      "Associate a real <label for> so the slider has a name.",
      "Show the live value in an <output> so it's visible and announced as it changes.",
      "If you must build a custom one, use role=\"slider\" with aria-valuemin/-max/-now (and aria-valuetext) plus Arrow-key handlers.",
    ],
    inaccessibleCode: `<!-- Drag-only: no role, no value, no keys -->
<span>Volume</span>
<div class="track">
  <span class="thumb"></span>
</div>
<script>
thumb.onpointerdown = startDrag; // mouse only
</script>`,
    accessibleCode: `<!-- Native: keyboard + announced value -->
<label for="vol">Volume</label>
<input id="vol" type="range"
       min="0" max="100" step="1" value="50"
       oninput="out.value = this.value">
<output id="out" for="vol">50</output>

<!-- Custom alternative: -->
<!-- role="slider" tabindex="0" -->
<!-- aria-valuemin="0" aria-valuemax="100" -->
<!-- aria-valuenow="50" aria-valuetext="50%" -->
<!-- plus Arrow / Home / End handlers -->`,
    wcag: [
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
      { sc: "2.1.1", title: "Keyboard", level: "A" },
    ],
  },
};
