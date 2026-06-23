// Live regions — announce status changes without moving focus.
//
// A "cart" counter and a status line. In the broken version the count updates
// silently; in the fixed version an aria-live region speaks the change.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: the status text changes, but nothing tells a screen reader.
// ---------------------------------------------------------------------------
function inaccessible() {
  let count = 0;
  const status = h("span", { style: { fontWeight: "600" } }, "Cart: 0 items");

  return h(
    "div",
    { class: "demo stack" },
    h(
      "button",
      {
        class: "btn",
        type: "button",
        onClick: () => {
          count += 1;
          // Visual-only update. A sighted user sees it; a screen-reader user,
          // focus still on the button, hears silence.
          status.textContent = `Cart: ${count} item${count === 1 ? "" : "s"}`;
        },
      },
      "Add to cart",
    ),
    status,
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a polite live region announces each change; an alert for errors.
// ---------------------------------------------------------------------------
function accessible() {
  let count = 0;
  const statusId = uid("cart");

  // role="status" is an implicit aria-live="polite" region. It must exist in
  // the DOM *before* its text changes for the change to be announced.
  const status = h(
    "span",
    { id: statusId, role: "status", style: { fontWeight: "600" } },
    "Cart: 0 items",
  );

  // A separate assertive region for the "removed" message (interrupts).
  const alert = h("span", { role: "alert", class: "field__error" });

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { class: "row" },
      h(
        "button",
        {
          class: "btn",
          type: "button",
          onClick: () => {
            count += 1;
            status.textContent = `Cart: ${count} item${count === 1 ? "" : "s"}`;
            alert.textContent = "";
          },
        },
        "Add to cart",
      ),
      h(
        "button",
        {
          class: "btn btn--secondary",
          type: "button",
          onClick: () => {
            if (count === 0) {
              alert.textContent = "Cart is already empty.";
              return;
            }
            count -= 1;
            status.textContent = `Cart: ${count} item${count === 1 ? "" : "s"}`;
            alert.textContent = "Item removed.";
          },
        },
        "Remove",
      ),
    ),
    status,
    alert,
    h(
      "p",
      { class: "note" },
      "Focus stays on the button; the count is announced anyway.",
    ),
  );
}

export const liveRegionExample = {
  id: "live-region",
  title: "Live regions & status messages",
  summary: "Announce status changes (cart count, “saved”, errors) without moving focus.",
  category: "status",
  icon: "📣",
  affects: ["screenReader", "lowVision", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "With a screen reader on, press “Add to cart”. In the broken version nothing is " +
      "spoken — the number changes silently. In the fixed version you hear “Cart: 1 item” " +
      "each time, even though focus never leaves the button.",
    problems: [
      "The cart count updates visually only; a screen-reader user with focus on the button hears nothing.",
      "A low-vision user zoomed into another part of the screen can miss the change too.",
      "Moving focus to the status text instead would yank the user away from what they were doing.",
    ],
    fixes: [
      "Put the status text in a live region: role=\"status\" (polite) for routine updates, role=\"alert\" (assertive) for errors.",
      "The region must be in the DOM before its content changes — toggle the text, not the element.",
      "Use polite for non-urgent updates so it doesn’t interrupt; reserve assertive/alert for things that can’t wait.",
      "Keep messages short; screen readers read the whole region on change.",
    ],
    inaccessibleCode: `<button onclick="add()">Add to cart</button>
<span id="cart">Cart: 0 items</span>

<script>
  function add(){ cart.textContent = "Cart: 1 item"; }
  // changes silently — not announced
</script>`,
    accessibleCode: `<button onclick="add()">Add to cart</button>

<!-- exists up front; polite -->
<span id="cart" role="status">Cart: 0 items</span>
<!-- assertive: interrupts -->
<span id="msg" role="alert"></span>

<script>
  function add(){ cart.textContent = "Cart: 1 item"; }
  // announced automatically
</script>`,
    wcag: [{ sc: "4.1.3", title: "Status Messages", level: "AA" }],
  },
};
