// Status by colour only — never carry meaning in colour alone.
//
// The same list of server statuses twice. The broken version paints a single
// coloured dot and nothing else, so a colour-blind user and a screen reader
// both lose the meaning. The fixed version pairs each colour with a word and a
// distinct icon shape, so the status survives in greyscale and is spoken.

import { h, uid } from "../dom.js";

// Each row: a server name and its true state. The state drives colour, word
// and shape together in the accessible version; only colour in the broken one.
const SERVERS = [
  { name: "api-gateway", state: "up", colour: "#1a7f4b" },
  { name: "billing-worker", state: "down", colour: "#c0303a" },
  { name: "search-index", state: "warn", colour: "#b8860b" },
  { name: "cdn-edge", state: "up", colour: "#1a7f4b" },
];

// Word + shape per state. The glyph is decorative (aria-hidden); the word
// carries the meaning for everyone, including screen readers.
const META = {
  up: { word: "Online", shape: "✓" },
  down: { word: "Down", shape: "✕" },
  warn: { word: "Degraded", shape: "!" },
};

// ---------------------------------------------------------------------------
// INACCESSIBLE: the status is a bare coloured dot. Identical to a colour-blind
// user (red/green look alike), and a screen reader has nothing to read at all.
// ---------------------------------------------------------------------------
function inaccessible() {
  const rows = SERVERS.map((s) =>
    h(
      "li",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          padding: "0.4rem 0",
        },
      },
      // Colour is the ONLY signal — no text, no shape, and silent to AT.
      h("span", {
        style: {
          width: "0.9rem",
          height: "0.9rem",
          borderRadius: "50%",
          background: s.colour,
          flex: "0 0 auto",
        },
      }),
      h("span", null, s.name),
    ),
  );

  return h(
    "div",
    { class: "demo stack" },
    h(
      "ul",
      { style: { listStyle: "none", margin: "0", padding: "0", width: "100%" } },
      rows,
    ),
    h(
      "p",
      { class: "note" },
      "Imagine this in greyscale: every dot looks the same.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: colour is reinforced by a WORD and a distinct icon SHAPE. The
// meaning reads in greyscale, and the word is spoken by a screen reader.
// ---------------------------------------------------------------------------
function accessible() {
  const rows = SERVERS.map((s) => {
    const meta = META[s.state];
    return h(
      "li",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          padding: "0.4rem 0",
        },
      },
      // The shape is decorative; the colour just reinforces it. Hidden from AT.
      h(
        "span",
        {
          "aria-hidden": "true",
          style: {
            display: "inline-grid",
            placeItems: "center",
            width: "1.25rem",
            height: "1.25rem",
            borderRadius: "50%",
            color: "#fff",
            background: s.colour,
            fontSize: "0.8rem",
            fontWeight: "700",
            flex: "0 0 auto",
          },
        },
        meta.shape,
      ),
      h("span", { style: { flex: "1 1 auto" } }, s.name),
      // The WORD carries the meaning: read in greyscale, spoken by AT.
      h("span", { style: { fontWeight: "600", color: s.colour } }, meta.word),
    );
  });

  return h(
    "div",
    { class: "demo stack" },
    h(
      "ul",
      { style: { listStyle: "none", margin: "0", padding: "0", width: "100%" } },
      rows,
    ),
    h(
      "p",
      { class: "note" },
      "Colour, word and shape agree — drop the colour and it still reads.",
    ),
  );
}

export const colorOnlyExample = {
  id: "color-only",
  title: "Status by colour only",
  summary: "Never encode meaning in colour alone — add text and a shape.",
  category: "visual",
  icon: "🟢",
  affects: ["colorBlind", "lowVision", "cognitive", "screenReader"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "View the broken list in greyscale (DevTools rendering tab, or a colour-" +
      "blindness simulator) — every status dot collapses to the same grey, so you " +
      "can't tell Online from Down. Then run a screen reader over it: the dot says " +
      "nothing, so the status is simply missing. The fixed list still reads in " +
      "greyscale and announces a word for each server.",
    problems: [
      "Roughly one in twelve men can't reliably tell red from green, so a red/green dot is ambiguous.",
      "In greyscale, on a cheap projector, or in bright sun, the colours converge and the meaning is lost.",
      "A coloured dot exposes no text, so a screen reader announces nothing for the status at all.",
    ],
    fixes: [
      "Pair every colour with a visible text label (Online / Down / Degraded) that carries the meaning.",
      "Add a second non-colour cue such as a distinct icon shape (tick, cross, bang), not just a tint.",
      "Keep the decorative glyph aria-hidden so the word, not the symbol, is what is announced.",
      "Sanity-check by viewing the UI in greyscale — if a state vanishes, colour was doing too much.",
    ],
    inaccessibleCode: `<!-- Colour is the only signal -->
<li>
  <span class="dot dot--green"></span>
  api-gateway
</li>

<style>
  .dot { width: .9rem; height: .9rem;
         border-radius: 50%; }
  .dot--green { background: #1a7f4b; }
  .dot--red   { background: #c0303a; }
</style>`,
    accessibleCode: `<!-- Colour + word + shape -->
<li>
  <span class="badge badge--up"
        aria-hidden="true">&#10003;</span>
  api-gateway
  <span class="state">Online</span>
</li>

<!-- The word is spoken; the shape is -->
<!-- a second, non-colour cue. -->`,
    wcag: [{ sc: "1.4.1", title: "Use of Color", level: "A" }],
  },
};
