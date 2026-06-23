// Links vs buttons — use the element that matches the behaviour. A link
// (<a href>) goes somewhere; a button (<button>) does something. Faking either
// with a styled <span> or the wrong native element breaks role, keyboard
// support, and assistive-tech features people rely on.

import { h, uid } from "../dom.js";

function inaccessible() {
  const status = h("p", { class: "note" }, "Nothing has happened yet.");

  // ANTI-PATTERN: a styled <span> standing in for a link. It "navigates" on
  // click, but it has no link role, isn't in the tab order, won't appear in the
  // screen-reader links list, and can't be opened in a new tab / right-clicked.
  const fakeLink = h(
    "span",
    {
      style: {
        color: "#1f5fbf",
        textDecoration: "underline",
        cursor: "pointer",
      },
      onClick: () => {
        status.textContent = "“Navigated” to Pricing (no real link).";
      },
    },
    "View pricing",
  );

  // ANTI-PATTERN: a real <a href> used to fire a JS action. It is announced as
  // a link and lives in the links rotor, so the user expects navigation — but
  // it behaves like a button, and href="#" can jump the page to the top.
  const linkAsButton = h(
    "a",
    {
      href: "#",
      onClick: (e) => {
        e.preventDefault();
        status.textContent = "Added to cart (this was a link, not a button).";
      },
    },
    "Add to cart",
  );

  return h(
    "div",
    { class: "demo stack" },
    h("div", { class: "row" }, fakeLink),
    h("div", { class: "row" }, linkAsButton),
    status,
    h(
      "p",
      { class: "note" },
      "Try Tab: the span can't be reached at all, and the link lies about " +
        "what it does.",
    ),
  );
}

function accessible() {
  const status = h("p", { class: "note" }, "Nothing has happened yet.");

  // FIX: real navigation uses a real <a href>. It is focusable, announced as a
  // link, appears in the links rotor, and supports open-in-new-tab and
  // right-click. (We point at the in-app hash so the demo doesn't navigate away.)
  const realLink = h(
    "a",
    { href: "#/", onClick: (e) => e.preventDefault() },
    "View pricing",
  );

  // FIX: a real action uses a real <button>. Focusable, announced as a button,
  // activates with both Enter and Space, and never appears in the links rotor.
  const realButton = h(
    "button",
    {
      class: "btn",
      type: "button",
      onClick: () => {
        status.textContent = "Added to cart.";
      },
    },
    "Add to cart",
  );

  return h(
    "div",
    { class: "demo stack" },
    h("div", { class: "row" }, realLink),
    h("div", { class: "row" }, realButton),
    status,
    h(
      "p",
      { class: "note" },
      "The link navigates and the button acts — each announced for what it is.",
    ),
  );
}

export const linksExample = {
  id: "links",
  title: "Links vs buttons",
  summary:
    "Use <a href> for navigation and <button> for actions — not a styled span.",
  category: "navigation",
  icon: "🔗",
  affects: ["screenReader", "keyboard", "switchControl", "voiceControl"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Tab through the broken version: the underlined “View pricing” span is " +
      "skipped entirely — keyboard and switch users can't reach it. With a " +
      "screen reader, pull up the list of links: the action “link” is in it, " +
      "lying about what it does. In the fixed version the link is a link and " +
      "the button is a button, each reachable and correctly announced.",
    problems: [
      "A styled <span onclick> has no role, isn't focusable, and never appears in the screen-reader links list — keyboard, switch and voice-control users can't operate it.",
      "It also loses native link affordances: open-in-new-tab, right-click menu, and middle-click.",
      "An <a href> wired to a JS action is announced as a link, so users expect navigation but get button behaviour — and href=\"#\" can scroll the page to the top.",
      "Voice-control users say “click View pricing”; with no real control of that name, nothing happens.",
    ],
    fixes: [
      "Use <a href=\"…\"> for anything that navigates: it's focusable, announced as a link, and in the links rotor for free.",
      "Use <button type=\"button\"> for anything that performs an action in place.",
      "Don't swap them: links shouldn't fire actions, and buttons shouldn't navigate.",
      "If you must style one to look like the other, keep the *semantics* matching the behaviour.",
    ],
    inaccessibleCode: `<!-- Fake link: not focusable, no role -->
<span class="link" onclick="goto('/pricing')">
  View pricing
</span>

<!-- Real link doing a button's job -->
<a href="#" onclick="addToCart()">
  Add to cart
</a>`,
    accessibleCode: `<!-- Navigation: a real link -->
<a href="/pricing">View pricing</a>

<!-- Action: a real button -->
<button type="button" onclick="addToCart()">
  Add to cart
</button>`,
    wcag: [
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
      { sc: "2.1.1", title: "Keyboard", level: "A" },
    ],
  },
};
