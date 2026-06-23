// Link text — a link's text should make sense on its own. Screen-reader users
// often pull up a list of all links out of context, so a page full of identical
// "Read more" / "click here" links becomes a meaningless wall of repeats.

import { h } from "../dom.js";

const ARTICLES = [
  {
    title: "Composting at home",
    blurb: "Turn kitchen scraps into rich soil in a few weeks.",
  },
  {
    title: "Pruning fruit trees",
    blurb: "When and where to cut for a healthier harvest.",
  },
  {
    title: "Attracting pollinators",
    blurb: "Simple planting choices that bring in the bees.",
  },
];

function card(children) {
  return h(
    "article",
    {
      style: {
        border: "1px solid #c8cdd4",
        borderRadius: "0.625rem",
        padding: "0.85rem 1rem",
        width: "100%",
        maxWidth: "26rem",
      },
    },
    children,
  );
}

function inaccessible() {
  // ANTI-PATTERN: every card ends with the same bare "Read more". Out of
  // context — in the screen reader's links list — they are three identical,
  // meaningless entries that give no clue which article each leads to.
  return h(
    "div",
    { class: "demo stack" },
    ARTICLES.map((a) =>
      card([
        h("h3", { style: { margin: "0 0 0.25rem" } }, a.title),
        h("p", { class: "note", style: { margin: "0 0 0.5rem" } }, a.blurb),
        h("a", { href: "#/", onClick: (e) => e.preventDefault() }, "Read more"),
      ]),
    ),
    h(
      "p",
      { class: "note" },
      "The links list reads “Read more, Read more, Read more” — useless out of " +
        "context.",
    ),
  );
}

function accessible() {
  // FIX: each link is distinct out of context. The visible label stays the
  // short "Read more", but a visually-hidden span appends the article title, so
  // the accessible name becomes "Read more about Composting at home", etc.
  return h(
    "div",
    { class: "demo stack" },
    ARTICLES.map((a) =>
      card([
        h("h3", { style: { margin: "0 0 0.25rem" } }, a.title),
        h("p", { class: "note", style: { margin: "0 0 0.5rem" } }, a.blurb),
        h(
          "a",
          { href: "#/", onClick: (e) => e.preventDefault() },
          "Read more",
          // Read by assistive tech, hidden from sighted users — keeps the
          // visual tidy while making the link unique in the links list.
          h("span", { class: "visually-hidden" }, ` about ${a.title}`),
        ),
      ]),
    ),
    h(
      "p",
      { class: "note" },
      "Now the links list reads “Read more about Composting at home”, and so " +
        "on — each one self-explanatory.",
    ),
  );
}

export const linkPurposeExample = {
  id: "link-purpose",
  title: "Link text",
  summary: "Link text should make sense out of context — not “click here”.",
  category: "navigation",
  icon: "🔎",
  affects: ["screenReader", "cognitive", "lowVision"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "With a screen reader, open the list of links on the page (the links " +
      "rotor / Elements list). In the broken version you get “Read more” three " +
      "times with no way to tell them apart. In the fixed version each entry " +
      "names its article, so the list is navigable on its own.",
    problems: [
      "Identical “Read more” / “click here” links are indistinguishable in the screen-reader links list, which is read out of context.",
      "“Click here” describes the action, not the destination, so it helps nobody understand where the link goes.",
      "Low-vision users scanning with magnification, and cognitively-fatigued users skimming, also rely on the link text alone to choose.",
    ],
    fixes: [
      "Make each link's text describe its unique destination (“Read more about Composting at home”).",
      "Keep a short visible label if you like, and append the detail in a visually-hidden span so the accessible name is unique.",
      "Front-load the meaningful words; avoid “click here” and bare “read more”.",
      "Don't rely on surrounding text alone — the link must make sense pulled out of context.",
    ],
    inaccessibleCode: `<article>
  <h3>Composting at home</h3>
  <a href="/composting">Read more</a>
</article>
<article>
  <h3>Pruning fruit trees</h3>
  <a href="/pruning">Read more</a>
</article>
<!-- Links list: "Read more" x3 -->`,
    accessibleCode: `<article>
  <h3>Composting at home</h3>
  <a href="/composting">
    Read more
    <span class="visually-hidden">
      about Composting at home</span>
  </a>
</article>
<!-- Links list: "Read more about
     Composting at home" -->`,
    wcag: [{ sc: "2.4.4", title: "Link Purpose (In Context)", level: "A" }],
  },
};
