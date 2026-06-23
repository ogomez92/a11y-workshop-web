// Flashing content — nothing should flash more than three times a second.
//
// SAFETY: this demo never creates a real hazard. The "broken" state only
// SIMULATES the problem with a deliberately SLOW (~1.5Hz), LOW-CONTRAST gentle
// pulse and a caption asking you to imagine it much faster. The fixed state
// shows the same "recording" meaning with a steady icon and text — no flashing.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE (simulated, made safe): a gentle, slow, low-contrast pulse
// standing in for a flashing "recording" badge. A real version flashing fast
// at high contrast would be a seizure risk — so we never build that.
// ---------------------------------------------------------------------------
function inaccessible() {
  const cls = uid("flash");

  // Deliberately SLOW (~1.5Hz) and LOW-CONTRAST: a safe stand-in, not a hazard.
  // The @media block stops it entirely for reduced-motion users.
  const style = h(
    "style",
    null,
    "@keyframes " +
      cls +
      "-pulse {\n" +
      "  0%, 100% { background: #d9534f55; }\n" +
      "  50% { background: #d9534faa; }\n" +
      "}\n" +
      "." +
      cls +
      "__dot {\n" +
      "  animation: " +
      cls +
      "-pulse 660ms ease-in-out infinite;\n" +
      "}\n" +
      "@media (prefers-reduced-motion: reduce) {\n" +
      "  ." +
      cls +
      "__dot { animation: none; }\n" +
      "}",
  );

  const badge = h(
    "div",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.5rem 0.9rem",
        borderRadius: "999px",
        border: "1px solid var(--border)",
        background: "var(--surface)",
      },
    },
    h("span", {
      class: cls + "__dot",
      "aria-hidden": "true",
      style: {
        width: "0.85rem",
        height: "0.85rem",
        borderRadius: "50%",
      },
    }),
    h("span", { style: { fontWeight: "600" } }, "REC"),
  );

  return h(
    "div",
    { class: "demo stack " + cls },
    style,
    badge,
    h(
      "p",
      { class: "note" },
      "Safe stand-in: a slow, low-contrast pulse. Imagine this flashing much " +
        "faster and brighter — that fast version is the seizure hazard.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: the same "recording" meaning carried by a STEADY icon and text.
// Nothing flashes; the state is unmistakable and announced to a screen reader.
// ---------------------------------------------------------------------------
function accessible() {
  const badge = h(
    "div",
    {
      role: "status",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.5rem 0.9rem",
        borderRadius: "999px",
        border: "1px solid var(--bad-border)",
        background: "var(--bad-bg)",
        color: "var(--bad)",
        fontWeight: "700",
      },
    },
    // Steady, non-flashing solid dot + a clear word. No animation at all.
    h("span", {
      "aria-hidden": "true",
      style: {
        width: "0.85rem",
        height: "0.85rem",
        borderRadius: "50%",
        background: "currentColor",
      },
    }),
    h("span", null, "Recording"),
  );

  return h(
    "div",
    { class: "demo stack" },
    badge,
    h(
      "p",
      { class: "note" },
      "Same “recording” state — a steady dot and a word. No flashing, and it's " +
        "spoken by a screen reader.",
    ),
  );
}

export const flashingExample = {
  id: "flashing",
  title: "Flashing content",
  summary:
    "Nothing should flash more than three times per second (seizure risk).",
  category: "visual",
  icon: "⚡",
  affects: ["photosensitive", "vestibular"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "There's no safe way to demo a real hazard, so the broken badge only pulses " +
      "slowly and faintly as a stand-in — picture it flashing several times a second " +
      "at full contrast and you have the danger. To audit real content, use a tool like " +
      "PEAT (the Photosensitive Epilepsy Analysis Tool) rather than your own eyes.",
    problems: [
      "Content that flashes more than three times per second can trigger seizures in people with photosensitive epilepsy.",
      "Large, high-contrast flashes (especially saturated red) are the most dangerous combination.",
      "Flashing is also disorienting and nauseating for many vestibular and migraine sufferers, even below the seizure threshold.",
    ],
    fixes: [
      "Keep any flashing to three flashes or fewer per second over any one-second period (WCAG 2.3.1).",
      "Avoid large high-contrast or saturated-red flashes entirely; they fail the stricter 2.3.2 AAA test.",
      "Convey the same state with a steady icon and text instead of motion — a non-flashing “Recording” badge.",
      "Audit real content with a tool such as PEAT rather than judging flash rate by eye.",
    ],
    inaccessibleCode: `<!-- DON'T: a fast, high-contrast flash -->
<span class="rec-dot"></span> REC

@keyframes flash {        /* hazard */
  0%,100% { background: #f00; }
  50%     { background: #fff; }
}
.rec-dot { animation: flash
            120ms steps(1) infinite; }`,
    accessibleCode: `<!-- DO: a steady, non-flashing badge -->
<span role="status">
  <span class="dot" aria-hidden="true">
  </span>
  Recording
</span>

/* No animation — the state is shown */
/* by a solid dot and the word. */`,
    wcag: [
      { sc: "2.3.1", title: "Three Flashes or Below Threshold", level: "A" },
    ],
  },
};
