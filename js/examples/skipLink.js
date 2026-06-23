// Skip to content — a skip link bypasses repeated navigation.
//
// Keyboard and switch-control users land at the top of every page. Without a
// skip link they must Tab through the entire nav before reaching the content,
// on every single page.

import { h, uid } from "../dom.js";

// A long-ish nav so the cost of having no skip link is obvious.
const NAV_ITEMS = [
  "Home",
  "Products",
  "Pricing",
  "Docs",
  "Blog",
  "Support",
  "Contact",
];

const mock = {
  width: "100%",
  maxWidth: "26rem",
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
};

// ---------------------------------------------------------------------------
// INACCESSIBLE: no skip link. Tab visits all seven nav links before the
// content can be reached.
// ---------------------------------------------------------------------------
function inaccessible() {
  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { style: mock },
      h(
        "nav",
        { "aria-label": "Example site" },
        h(
          "div",
          { class: "row" },
          // Each link is focusable, so Tab trudges through all of them.
          NAV_ITEMS.map((label) =>
            h("a", { href: "#", onClick: (e) => e.preventDefault() }, label),
          ),
        ),
      ),
      h(
        "div",
        {
          style: {
            padding: "0.8rem",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
          },
        },
        h("h2", { style: { margin: "0 0 0.4rem" } }, "Today's article"),
        h("p", { style: { margin: "0" } }, "The content begins here."),
      ),
    ),
    h(
      "p",
      { class: "note" },
      "Tab from the top: you must step through all seven nav links " +
        "before reaching the article — on every page.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a skip link, hidden until focused, whose href targets a
// focusable content region (tabindex=-1) so activating it jumps focus past
// the nav. Fresh uid() ids each render keep it working after re-render.
// ---------------------------------------------------------------------------
function accessible() {
  const contentId = uid("content");

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { style: mock },
      // The first focusable thing on the page: visually-hidden until focused
      // (the shared .skip-link class reveals it on :focus).
      h(
        "a",
        { class: "skip-link", href: `#${contentId}` },
        "Skip to content",
      ),
      h(
        "nav",
        { "aria-label": "Example site" },
        h(
          "div",
          { class: "row" },
          NAV_ITEMS.map((label) =>
            h("a", { href: "#", onClick: (e) => e.preventDefault() }, label),
          ),
        ),
      ),
      h(
        "section",
        {
          id: contentId,
          // tabindex=-1 lets the skip link move focus here even though a
          // <section> is not normally focusable.
          tabindex: "-1",
          "aria-label": "Main content",
          style: {
            padding: "0.8rem",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
          },
        },
        h("h2", { style: { margin: "0 0 0.4rem" } }, "Today's article"),
        h("p", { style: { margin: "0" } }, "The content begins here."),
      ),
    ),
    h(
      "p",
      { class: "note" },
      "Tab once: the “Skip to content” link appears. Activate it and " +
        "focus jumps straight past the nav to the article.",
    ),
  );
}

export const skipLinkExample = {
  id: "skip-link",
  title: "Skip to content",
  summary:
    "A skip link lets keyboard users bypass repeated navigation.",
  category: "structure",
  icon: "⤵️",
  affects: ["keyboard", "switchControl", "screenReader", "motor"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Click just above the demo, then press Tab. In the broken version " +
      "you must Tab through every nav link to reach the article. In the " +
      "fixed version the first Tab reveals a “Skip to content” link; " +
      "press Enter and focus lands on the article, past the nav.",
    problems: [
      "With no skip link, keyboard and switch users Tab through the whole nav on every page.",
      "Long or repeated navigation makes reaching the main content slow and tiring.",
      "Switch-control and motor-impaired users pay the cost most, as every Tab is effortful.",
    ],
    fixes: [
      "Make a skip link the first focusable element on the page.",
      "Hide it off-screen until it receives focus, then reveal it.",
      "Point its href at the id of the content region.",
      "Give that region tabindex=\"-1\" so focus actually moves there when the link is activated.",
    ],
    inaccessibleCode: `<nav aria-label="Example site">
  <a href="#">Home</a>
  <a href="#">Products</a>
  <!-- …five more links… -->
</nav>
<main>Today's article…</main>`,
    accessibleCode: `<a class="skip-link" href="#content">
  Skip to content
</a>
<nav aria-label="Example site">…</nav>

<main id="content" tabindex="-1">
  Today's article…
</main>`,
    wcag: [{ sc: "2.4.1", title: "Bypass Blocks", level: "A" }],
  },
};
