// Small shared building blocks used across the demo screens: the variant
// banner, the "Why & how" sections, audience chips, WCAG references, and the
// code block. Kept in one place so every example looks and reads the same.

import { h } from "../dom.js";
import { AUDIENCES } from "../audiences.js";

/**
 * A coloured strip that labels a live demo as the broken or fixed version, so a
 * workshop attendee always knows which one the screen reader is reading.
 */
export function variantBanner(good) {
  return h(
    "p",
    { class: `banner ${good ? "banner--good" : "banner--bad"}` },
    h("span", { class: "banner__icon", "aria-hidden": "true" }, good ? "✓" : "✕"),
    good
      ? "Accessible version — try it with a screen reader and the keyboard."
      : "Inaccessible version — note what a screen reader and the keyboard miss.",
  );
}

/** A heading inside the "Why & how" tab. Rendered as an <h3> under the panel. */
export function sectionTitle(text) {
  return h("h3", { class: "why__title" }, text);
}

/**
 * A bullet list whose marker is a small coloured dot drawn with CSS. The marker
 * carries no text, so a screen reader reads only the item — not an emoji name
 * on every line.
 */
export function markerList(items, tone /* "bad" | "good" */) {
  return h(
    "ul",
    { class: `marker-list marker-list--${tone}` },
    items.map((item) => h("li", null, item)),
  );
}

/** The "who this affects" chip row. */
export function audienceChips(keys) {
  return h(
    "ul",
    { class: "chips", "aria-label": "Who this affects" },
    keys.map((key) => {
      const a = AUDIENCES[key];
      if (!a) return null;
      return h(
        "li",
        { class: "chip" },
        h("span", { class: "chip__icon", "aria-hidden": "true" }, a.icon),
        a.label,
      );
    }),
  );
}

/**
 * Links to the relevant WCAG success criteria. `refs` is an array of
 * { sc, title, level } (e.g. { sc: "1.4.3", title: "Contrast (Minimum)", level: "AA" }).
 */
export function wcagRefs(refs) {
  if (!refs || refs.length === 0) return null;
  return h(
    "ul",
    { class: "wcag-list" },
    refs.map((r) =>
      h(
        "li",
        null,
        h(
          "a",
          {
            class: "wcag-link",
            href: scUrl(r.sc),
            // The visible text already names the criterion; open in a new tab
            // and say so, so it isn't a surprise.
            target: "_blank",
            rel: "noopener noreferrer",
          },
          `WCAG ${r.sc} ${r.title} `,
          h("span", { class: "wcag-level" }, `(Level ${r.level})`),
          h("span", { class: "visually-hidden" }, " — opens in a new tab"),
        ),
      ),
    ),
  );
}

// Map a success-criterion number to its Understanding doc slug. Falls back to a
// search-friendly anchor when we don't have an explicit slug.
const SC_SLUGS = {
  "1.1.1": "non-text-content",
  "1.2.2": "captions-prerecorded",
  "1.3.1": "info-and-relationships",
  "1.3.2": "meaningful-sequence",
  "1.3.5": "identify-input-purpose",
  "1.4.1": "use-of-color",
  "1.4.3": "contrast-minimum",
  "1.4.4": "resize-text",
  "1.4.10": "reflow",
  "1.4.11": "non-text-contrast",
  "1.4.13": "content-on-hover-or-focus",
  "2.1.1": "keyboard",
  "2.1.2": "no-keyboard-trap",
  "2.2.2": "pause-stop-hide",
  "2.3.1": "three-flashes-or-below-threshold",
  "2.3.3": "animation-from-interactions",
  "2.4.1": "bypass-blocks",
  "2.4.2": "page-titled",
  "2.4.3": "focus-order",
  "2.4.4": "link-purpose-in-context",
  "2.4.6": "headings-and-labels",
  "2.4.7": "focus-visible",
  "2.4.10": "section-headings",
  "2.5.3": "label-in-name",
  "2.5.8": "target-size-minimum",
  "3.1.1": "language-of-page",
  "3.2.1": "on-focus",
  "3.3.1": "error-identification",
  "3.3.2": "labels-or-instructions",
  "3.3.3": "error-suggestion",
  "4.1.2": "name-role-value",
  "4.1.3": "status-messages",
};

function scUrl(sc) {
  const slug = SC_SLUGS[sc];
  return slug
    ? `https://www.w3.org/WAI/WCAG22/Understanding/${slug}.html`
    : "https://www.w3.org/WAI/WCAG22/quickref/";
}

/**
 * A monospaced, scrollable code block. Labelled by a caption above it. Marked
 * up as a real <pre><code> so it reads as a code region.
 */
export function codeBlock(code, label) {
  const pre = h(
    "pre",
    { class: "code", tabindex: "0", role: "group", "aria-label": label },
    h("code", null, code.trim()),
  );
  return pre;
}

/** A labelled pair of before/after code blocks. */
export function codeCompare(badCode, goodCode) {
  return h(
    "div",
    { class: "code-compare" },
    h("div", { class: "code-compare__col" },
      sectionTitle("Inaccessible markup"),
      codeBlock(badCode, "Inaccessible markup"),
    ),
    h("div", { class: "code-compare__col" },
      sectionTitle("Accessible markup"),
      codeBlock(goodCode, "Accessible markup"),
    ),
  );
}
