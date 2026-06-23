// Landmark regions — header / nav / main / aside / footer.
//
// Landmarks let screen-reader users list the regions of a page and jump
// straight to one. A wall of <div>s offers nowhere to jump to.
//
// NOTE: this demo renders inside the page's real <main>, so the mockup must
// NOT nest a second <main>. The accessible version stands in for main with a
// <section aria-label>; the code snippet shows the ideal real page using
// <main>.

import { h } from "../dom.js";

// Shared inline look so both versions are visually identical — only the
// semantics differ.
const box = {
  padding: "0.6rem 0.8rem",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-sm)",
  background: "var(--surface-2)",
};
const mock = {
  width: "100%",
  maxWidth: "26rem",
  display: "flex",
  flexDirection: "column",
  gap: "0.4rem",
};

// ---------------------------------------------------------------------------
// INACCESSIBLE: the whole mockup is <div>s with class names that only look
// like landmarks. A screen reader finds no regions to navigate.
// ---------------------------------------------------------------------------
function inaccessible() {
  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { style: mock },
      // Anti-pattern: class="header" is not a landmark — it's just a div.
      h("div", { class: "header", style: box }, "Site header"),
      h("div", { class: "nav", style: box }, "Home · About · Contact"),
      h("div", { class: "main", style: box }, "Article content"),
      h("div", { class: "aside", style: box }, "Related links"),
      h("div", { class: "footer", style: box }, "© 2026"),
    ),
    h(
      "p",
      { class: "note" },
      "Every region is a plain <div>, so the screen reader's landmarks " +
        "list is empty and there is no way to jump to the content.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: real landmark elements. The content region stands in for <main>
// using <section aria-label> because the page already has its own <main>.
// ---------------------------------------------------------------------------
function accessible() {
  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      { style: mock },
      // <header> is a banner landmark by itself.
      h("header", { style: box }, "Site header"),
      // A named nav so the user hears "Example, navigation".
      h(
        "nav",
        { "aria-label": "Example", style: box },
        "Home · About · Contact",
      ),
      // Stand-in for <main>: a labelled region (see the note below).
      h(
        "section",
        { "aria-label": "Main content", style: box },
        "Article content",
      ),
      // <aside> is a complementary landmark; label it when there are several.
      h(
        "aside",
        { "aria-label": "Related", style: box },
        "Related links",
      ),
      // <footer> is a contentinfo landmark.
      h("footer", { style: box }, "© 2026"),
    ),
    h(
      "p",
      { class: "note" },
      "In a real page the content region would be a single <main> " +
        "element (one per page). Here it is a labelled <section> because " +
        "this demo already lives inside the page's <main>.",
    ),
  );
}

export const landmarksExample = {
  id: "landmarks",
  title: "Landmark regions",
  summary:
    "header / nav / main / aside / footer so users can jump by region.",
  category: "structure",
  icon: "🗺️",
  affects: ["screenReader", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Open your screen reader's landmarks list (NVDA press D, or the " +
      "VoiceOver rotor). In the broken mockup there are no landmarks to " +
      "list. In the fixed mockup you can list and jump to banner, " +
      "navigation, main, complementary and contentinfo.",
    problems: [
      "Regions are <div class=\"header\"> etc., so they expose no landmark role.",
      "The screen reader's landmarks list is empty, removing a fast way to navigate.",
      "There is no single main region to jump to, so users must Tab through everything.",
    ],
    fixes: [
      "Use the real elements: <header>, <nav>, <main>, <aside>, <footer>.",
      "Give a page exactly one <main> for the primary content.",
      "Label repeated landmarks with aria-label (e.g. <nav aria-label=\"Example\">).",
      "Pair landmarks with a skip link so keyboard users can bypass the nav.",
    ],
    inaccessibleCode: `<div class="header">Site header</div>
<div class="nav">Home · About</div>
<div class="main">Article content</div>
<div class="aside">Related links</div>
<div class="footer">© 2026</div>`,
    accessibleCode: `<header>Site header</header>
<nav aria-label="Primary">Home · About</nav>
<main>Article content</main>
<aside aria-label="Related">Related links</aside>
<footer>© 2026</footer>`,
    wcag: [
      { sc: "1.3.1", title: "Info and Relationships", level: "A" },
      { sc: "2.4.1", title: "Bypass Blocks", level: "A" },
    ],
  },
};
