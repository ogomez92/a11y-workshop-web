// Language of page & parts — set lang so speech engines pronounce text right.
//
// A screen reader picks its pronunciation rules from the lang attribute. The
// page needs <html lang>, and any foreign phrase needs its own lang, or it is
// read with the wrong accent and rules.

import { h } from "../dom.js";

const before = "She shrugged and said, ";
const phrase = "c'est la vie";
const after = ", then carried on as if nothing had happened.";

// ---------------------------------------------------------------------------
// INACCESSIBLE: the French phrase has no lang, so an English-set screen reader
// reads it with English pronunciation rules — it comes out garbled.
// ---------------------------------------------------------------------------
function inaccessible() {
  return h(
    "div",
    { class: "demo stack" },
    h(
      "p",
      { style: { margin: "0", maxWidth: "32rem" } },
      before,
      // Anti-pattern: a French phrase with no lang attribute.
      h("em", null, phrase),
      after,
    ),
    h(
      "p",
      { class: "note" },
      "Read aloud by an English voice, “c'est la vie” comes out as " +
        "“sest la vie” — the engine never switches to French rules. And " +
        "if the page itself has no <html lang>, every word is guessed at.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: the phrase is wrapped in <span lang="fr">, so the screen reader
// switches to a French voice for just those words. The page sets <html
// lang="en"> for everything else (shown in the code snippet).
// ---------------------------------------------------------------------------
function accessible() {
  return h(
    "div",
    { class: "demo stack" },
    h(
      "p",
      { style: { margin: "0", maxWidth: "32rem" } },
      before,
      // lang="fr" tells the screen reader to use French pronunciation here.
      h("em", { lang: "fr" }, phrase),
      after,
    ),
    h(
      "p",
      { class: "note" },
      "With lang=\"fr\" the screen reader switches to a French voice for " +
        "just those words, then back to English. The page's <html " +
        "lang=\"en\"> handles the rest. (You cannot hear this from the " +
        "markup alone — the difference is in how it is spoken.)",
    ),
  );
}

export const languageExample = {
  id: "language",
  title: "Language of page & parts",
  summary:
    "Set lang on the page, and on foreign phrases, so speech engines " +
    "pronounce them right.",
  category: "structure",
  icon: "🌐",
  affects: ["screenReader", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "With a screen reader using an English voice, read the paragraph " +
      "aloud. In the broken version the French phrase is mangled by " +
      "English pronunciation. In the fixed version, where it is wrapped " +
      "in lang=\"fr\", the engine switches to a French voice for those " +
      "words. Also check the page has <html lang=\"en\">.",
    problems: [
      "The foreign phrase has no lang, so it is spoken with the wrong language's pronunciation rules.",
      "A missing <html lang> makes the screen reader guess the page language, mispronouncing everything.",
      "Wrong pronunciation makes content harder to follow for screen-reader and cognitive users.",
    ],
    fixes: [
      "Set the page language once with <html lang=\"en\">.",
      "Wrap any phrase in another language in an element with its own lang (e.g. <span lang=\"fr\">).",
      "Use correct BCP 47 codes (en, fr, en-GB, zh-Hans).",
      "Only override lang where the language genuinely changes, not for loanwords in common use.",
    ],
    inaccessibleCode: `<html>
  <body>
    <p>She said,
      <em>c'est la vie</em>.</p>
  </body>
</html>`,
    accessibleCode: `<html lang="en">
  <body>
    <p>She said,
      <em lang="fr">c'est la vie</em>.</p>
  </body>
</html>`,
    wcag: [{ sc: "3.1.1", title: "Language of Page", level: "A" }],
  },
};
