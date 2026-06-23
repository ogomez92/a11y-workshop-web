// Reduced motion — honour prefers-reduced-motion.
//
// A panel that animates when you press a button. The broken version always
// runs a big sliding/spinning animation, ignoring the user's setting. The
// fixed version reads prefers-reduced-motion (in CSS and in JS) and swaps the
// large motion for a quick cross-fade — or nothing.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: a large always-on slide+spin. No matter the OS "reduce motion"
// setting, the same vestibular-unfriendly movement plays every time.
// ---------------------------------------------------------------------------
function inaccessible() {
  const cls = uid("motion");
  const panel = h(
    "div",
    {
      class: cls + "__box",
      style: {
        padding: "1rem",
        borderRadius: "10px",
        background: "var(--brand)",
        color: "var(--brand-contrast)",
        fontWeight: "600",
      },
    },
    "Surprise!",
  );

  // ANTI-PATTERN: keyframes with no reduced-motion guard — always animates big.
  const style = h(
    "style",
    null,
    "@keyframes " +
      cls +
      "-slide {\n" +
      "  0% { transform: translateX(-120%) rotate(0deg); }\n" +
      "  100% { transform: translateX(0) rotate(360deg); }\n" +
      "}\n" +
      "." +
      cls +
      "__box.is-on {\n" +
      "  animation: " +
      cls +
      "-slide 700ms ease both;\n" +
      "}",
  );

  const play = h(
    "button",
    {
      type: "button",
      class: "btn",
      onClick: () => {
        panel.classList.remove("is-on");
        // Reflow so the animation can restart on a repeat press.
        void panel.offsetWidth;
        panel.classList.add("is-on");
      },
    },
    "Reveal panel",
  );

  return h(
    "div",
    { class: "demo stack " + cls },
    style,
    play,
    panel,
    h(
      "p",
      { class: "note" },
      "Big slide-and-spin every time, even if you asked for reduced motion.",
    ),
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a CSS @media (prefers-reduced-motion: reduce) block swaps the big
// motion for a quick cross-fade; JS reads matchMedia to label what will play.
// An in-demo toggle lets you feel the difference without changing OS settings.
// ---------------------------------------------------------------------------
function accessible() {
  const cls = uid("motion");
  let forceReduce = false;

  const panel = h(
    "div",
    {
      class: cls + "__box",
      style: {
        padding: "1rem",
        borderRadius: "10px",
        background: "var(--brand)",
        color: "var(--brand-contrast)",
        fontWeight: "600",
      },
    },
    "Surprise!",
  );

  // Big motion by default, but @media reduces it to a gentle fade. The
  // .force-reduce class mirrors the same fade for the in-demo toggle.
  const style = h(
    "style",
    null,
    "@keyframes " +
      cls +
      "-slide {\n" +
      "  0% { transform: translateX(-120%); }\n" +
      "  100% { transform: translateX(0); }\n" +
      "}\n" +
      "@keyframes " +
      cls +
      "-fade {\n" +
      "  from { opacity: 0; }\n" +
      "  to { opacity: 1; }\n" +
      "}\n" +
      "." +
      cls +
      "__box.is-on {\n" +
      "  animation: " +
      cls +
      "-slide 600ms ease both;\n" +
      "}\n" +
      "@media (prefers-reduced-motion: reduce) {\n" +
      "  ." +
      cls +
      "__box.is-on {\n" +
      "    animation: " +
      cls +
      "-fade 200ms ease both;\n" +
      "  }\n" +
      "}\n" +
      "." +
      cls +
      "__box.force-reduce.is-on {\n" +
      "  animation: " +
      cls +
      "-fade 200ms ease both;\n" +
      "}",
  );

  const status = h("p", { class: "note", style: { minHeight: "1.2rem" } });

  // Read the user's real preference in JS to decide / report the motion used.
  function prefersReduced() {
    return (
      forceReduce ||
      (typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    );
  }

  const play = h(
    "button",
    {
      type: "button",
      class: "btn",
      onClick: () => {
        panel.classList.remove("is-on");
        void panel.offsetWidth;
        panel.classList.add("is-on");
        status.textContent = prefersReduced()
          ? "Reduced: quick cross-fade."
          : "Full motion: slide in.";
      },
    },
    "Reveal panel",
  );

  const toggle = h(
    "button",
    {
      type: "button",
      class: "btn btn--secondary",
      "aria-pressed": "false",
      onClick: () => {
        forceReduce = !forceReduce;
        panel.classList.toggle("force-reduce", forceReduce);
        toggle.setAttribute("aria-pressed", String(forceReduce));
      },
    },
    "Force reduced motion",
  );

  return h(
    "div",
    { class: "demo stack " + cls },
    style,
    h("div", { class: "row" }, play, toggle),
    panel,
    status,
    h(
      "p",
      { class: "note" },
      "Your OS “reduce motion” setting controls this; the toggle simulates it.",
    ),
  );
}

export const reduceMotionExample = {
  id: "reduce-motion",
  title: "Reduced motion",
  summary: "Honour prefers-reduced-motion: swap big motion for a fade, or none.",
  category: "visual",
  icon: "🌀",
  affects: ["vestibular", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Turn on “reduce motion” in your OS (macOS: Accessibility › Display; Windows: " +
      "Settings › Accessibility › Visual effects), then press Reveal panel in each demo. " +
      "The broken panel still slides and spins. The fixed panel cross-fades gently " +
      "instead. No OS change handy? Use the “Force reduced motion” toggle in the fixed " +
      "demo to feel the same swap.",
    problems: [
      "Large sliding, spinning or parallax motion can trigger nausea, dizziness or migraine in people with vestibular disorders.",
      "Animation that ignores prefers-reduced-motion overrides a choice the user has explicitly made at OS level.",
      "Constant or unexpected movement is also distracting for many cognitive and attention conditions.",
    ],
    fixes: [
      "Wrap large motion in @media (prefers-reduced-motion: no-preference), or override it inside (prefers-reduced-motion: reduce).",
      "Replace big movement with a subtle cross-fade or an instant change rather than removing the feedback entirely.",
      "Read window.matchMedia('(prefers-reduced-motion: reduce)') in JS to choose animation behaviour for scripted effects.",
      "Default to less motion: essential motion only, and keep durations short.",
    ],
    inaccessibleCode: `/* Always animates, ignores the user */
.box.is-on {
  animation: slide 700ms ease both;
}
@keyframes slide {
  0%   { transform: translateX(-120%)
                    rotate(0); }
  100% { transform: translateX(0)
                    rotate(360deg); }
}`,
    accessibleCode: `/* Big motion, but reduced on request */
.box.is-on { animation: slide 600ms; }

@media (prefers-reduced-motion: reduce){
  .box.is-on { animation: fade 200ms; }
}

/* In JS, branch on the same query: */
matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches`,
    wcag: [
      { sc: "2.3.3", title: "Animation from Interactions", level: "AAA" },
    ],
  },
};
