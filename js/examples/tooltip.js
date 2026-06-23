// Tooltip — show on hover AND focus, link with aria-describedby, dismiss on Esc.
//
// The native title attribute is unreliable: it never shows on keyboard focus,
// is invisible to low-vision users who can't hover precisely, and screen-reader
// support is patchy. A real tooltip is a role="tooltip" element linked with
// aria-describedby, shown on both focus and hover, dismissible with Escape, and
// hoverable so it doesn't vanish when you move the pointer toward it (1.4.13).

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: help text via the native title attribute only. It never appears
// on keyboard focus, is hard for low-vision and zoom users to trigger, and its
// screen-reader support is inconsistent.
// ---------------------------------------------------------------------------
function inaccessible() {
  const id = uid("inp");
  return h(
    "form",
    { class: "demo stack", onSubmit: (e) => e.preventDefault() },
    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: id }, "Coupon code"),
      // The only help is a title attribute: no focus support, unreliable for AT.
      h("input", {
        id,
        type: "text",
        title: "Enter the 6-character code from your email.",
      }),
    ),
    h("p", { class: "note" }, "Tab to the field — no help appears. The hint hides in a title attribute."),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a role="tooltip" element linked with aria-describedby. It shows on
// BOTH focus and mouseenter, hides on blur/mouseleave, dismisses with Escape,
// and stays open while the pointer is over the tooltip itself (1.4.13).
// ---------------------------------------------------------------------------
function accessible() {
  const inputId = uid("inp");
  const tipId = uid("tip");

  const tooltip = h(
    "div",
    {
      id: tipId,
      role: "tooltip",
      hidden: true,
      style: {
        position: "absolute",
        top: "100%",
        left: "0",
        marginTop: "0.35rem",
        maxWidth: "18rem",
        padding: "0.5rem 0.7rem",
        background: "var(--text)",
        color: "var(--bg)",
        borderRadius: "6px",
        fontSize: "0.85rem",
        zIndex: "5",
        boxShadow: "var(--shadow)",
      },
    },
    "Enter the 6-character code from your email.",
  );

  let hideTimer = null;

  function show() {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
    tooltip.hidden = false;
  }

  // Hide on a short delay so the pointer can travel from the field onto the
  // tooltip without it vanishing — the tooltip is "hoverable" (WCAG 1.4.13).
  function scheduleHide() {
    hideTimer = setTimeout(() => {
      tooltip.hidden = true;
    }, 120);
  }

  const input = h("input", {
    id: inputId,
    type: "text",
    // aria-describedby links the field to the tooltip text.
    "aria-describedby": tipId,
    // Show on focus as well as hover, so the keyboard works too.
    onFocus: show,
    onBlur: () => (tooltip.hidden = true),
    onMouseenter: show,
    onMouseleave: scheduleHide,
    // Escape dismisses the tooltip without moving focus (WCAG 1.4.13).
    onKeydown: (e) => {
      if (e.key === "Escape") tooltip.hidden = true;
    },
  });

  // Keep it open while the pointer is over the tooltip itself.
  tooltip.addEventListener("mouseenter", show);
  tooltip.addEventListener("mouseleave", scheduleHide);

  const wrap = h(
    "div",
    { style: { position: "relative", display: "inline-block" } },
    input,
    tooltip,
  );

  return h(
    "form",
    { class: "demo stack", onSubmit: (e) => e.preventDefault() },
    h(
      "div",
      { class: "field" },
      h("label", { htmlFor: inputId }, "Coupon code"),
      wrap,
    ),
    h("p", { class: "note" }, "The hint shows on focus and hover, is announced via aria-describedby, and Escape dismisses it."),
  );
}

export const tooltipExample = {
  id: "tooltip",
  title: "Tooltip (aria-describedby)",
  summary: "A tooltip that shows on hover AND focus, links via aria-describedby, and dismisses with Escape.",
  category: "controls",
  icon: "💬",
  affects: ["screenReader", "keyboard", "lowVision", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Tab to the broken field: no hint appears, because a title attribute only " +
      "shows on mouse hover and many screen readers ignore it. In the fixed " +
      "version the hint appears when you focus the field with the keyboard and " +
      "when you hover it, a screen reader reads it as the field's description, " +
      "Escape dismisses it, and moving the pointer onto the tooltip keeps it open " +
      "rather than snapping it shut.",
    problems: [
      "Help lives in a title attribute, which never appears on keyboard focus.",
      "title tooltips are unreliable for screen readers and awkward for low-vision and zoom users.",
      "A hover-only <div> tooltip can't be triggered by keyboard at all.",
      "Tooltips that vanish on mouseleave disappear before the user can move the pointer onto them (fails 1.4.13).",
    ],
    fixes: [
      "Put the help in a role=\"tooltip\" element and link it with aria-describedby so it's announced.",
      "Show the tooltip on both focus and mouseenter; hide on blur and mouseleave.",
      "Let Escape dismiss the tooltip without moving focus.",
      "Keep the tooltip visible while the pointer is over it (hoverable), per WCAG 1.4.13.",
    ],
    inaccessibleCode: `<!-- title: no focus support,
     unreliable for screen readers -->
<label for="c">Coupon code</label>
<input id="c" type="text"
       title="Enter the 6-character code.">`,
    accessibleCode: `<label for="c">Coupon code</label>
<input id="c" type="text"
       aria-describedby="tip">
<div id="tip" role="tooltip" hidden>
  Enter the 6-character code.
</div>

<script>
  input.onfocus = input.onmouseenter = show;
  input.onblur = hide;
  input.onmouseleave = scheduleHide;
  input.onkeydown = e =>
    e.key === "Escape" && hide();
  // keep open while hovering the tooltip
  tip.onmouseenter = show;
  tip.onmouseleave = scheduleHide;
</script>`,
    wcag: [
      { sc: "1.4.13", title: "Content on Hover or Focus", level: "AA" },
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
    ],
  },
};
