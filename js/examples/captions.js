// Media captions — prerecorded audio in video must be captioned, or Deaf and
// hard-of-hearing users are shut out of the content.
//
// No real media ships in this workshop, so a *fake* player (a bordered box with
// a play/pause button and a drawn timeline) stands in. The demo can't ship a
// <video>, so this example is explanation-led: the principle and the real-world
// markup matter more than the stand-in. The captions and transcript shown here
// are exactly what a real <track kind="captions"> would surface.

import { h, uid } from "../dom.js";

// The two "spoken" lines our fake clip contains, with start times (seconds).
const SCRIPT = [
  { at: 0, text: "Welcome! Today we're planting spring bulbs." },
  { at: 3, text: "Dig a hole about three times the bulb's height." },
];

// A drawn timeline: a track with a progress fill and a knob. Purely visual.
function timeline(fillPct) {
  return h(
    "div",
    {
      "aria-hidden": "true",
      style: {
        position: "relative",
        height: "0.4rem",
        borderRadius: "999px",
        background: "#c8cdd4",
        margin: "0.75rem 0 0.25rem",
      },
    },
    h("div", {
      style: {
        position: "absolute",
        inset: "0 auto 0 0",
        width: `${fillPct}%`,
        borderRadius: "999px",
        background: "#1f5fbf",
      },
    }),
  );
}

function fakeScreen(children, extraStyle) {
  return h(
    "div",
    {
      style: {
        background: "#11151b",
        color: "#eef1f5",
        borderRadius: "0.5rem",
        minHeight: "7rem",
        padding: "0.85rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        ...extraStyle,
      },
    },
    children,
  );
}

function inaccessible() {
  let playing = false;
  let timer = null;

  // ANTI-PATTERN: a sound-only clip. The "video" plays narration with no
  // captions and no transcript, so anyone who can't hear it gets nothing.
  const playBtn = h(
    "button",
    {
      class: "btn",
      onClick: () => {
        playing = !playing;
        playBtn.textContent = playing ? "⏸ Pause" : "▶ Play";
        clearInterval(timer);
        if (playing) {
          // Pretend audio is playing; we expose none of it as text.
          timer = setInterval(() => {}, 1000);
        }
      },
    },
    "▶ Play",
  );

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      {
        style: {
          width: "100%",
          maxWidth: "26rem",
          border: "1px solid #c8cdd4",
          borderRadius: "0.625rem",
          overflow: "hidden",
        },
      },
      // The screen shows only a speaker glyph — sound, but no words on screen.
      fakeScreen(
        h(
          "p",
          {
            "aria-hidden": "true",
            style: { margin: "0", textAlign: "center", fontSize: "2rem" },
          },
          "🔊",
        ),
        { justifyContent: "center", alignItems: "center" },
      ),
      h(
        "div",
        { style: { padding: "0.6rem 0.85rem" } },
        timeline(35),
        h("div", { class: "row" }, playBtn),
      ),
    ),
    h(
      "p",
      { class: "note" },
      "Audio only: no captions, no transcript. Deaf and hard-of-hearing " +
        "viewers get nothing.",
    ),
  );
}

function accessible() {
  const transcriptId = uid("transcript");
  let elapsed = 0;
  let timer = null;

  // FIX: a visible caption strip that updates in time with the clip, plus a
  // collapsible transcript. (A real player would use <track kind="captions">.)
  const caption = h(
    "p",
    {
      // A live region so the strip is suited to being read as it changes; in a
      // real <video> the captions track does this natively.
      "aria-live": "polite",
      style: {
        margin: "0",
        textAlign: "center",
        background: "rgba(0,0,0,0.65)",
        padding: "0.35rem 0.6rem",
        borderRadius: "0.3rem",
        minHeight: "1.5rem",
      },
    },
    SCRIPT[0].text,
  );

  const fill = h("div", {
    style: {
      position: "absolute",
      inset: "0 auto 0 0",
      width: "0%",
      borderRadius: "999px",
      background: "#1f5fbf",
    },
  });

  function captionFor(sec) {
    let line = SCRIPT[0].text;
    for (const cue of SCRIPT) if (sec >= cue.at) line = cue.text;
    return line;
  }

  const playBtn = h(
    "button",
    {
      class: "btn",
      onClick: () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
          playBtn.textContent = "▶ Play";
          return;
        }
        playBtn.textContent = "⏸ Pause";
        timer = setInterval(() => {
          elapsed = (elapsed + 1) % 6;
          fill.style.width = `${(elapsed / 6) * 100}%`;
          caption.textContent = captionFor(elapsed);
        }, 1000);
      },
    },
    "▶ Play",
  );

  return h(
    "div",
    { class: "demo stack" },
    h(
      "div",
      {
        style: {
          width: "100%",
          maxWidth: "26rem",
          border: "1px solid #c8cdd4",
          borderRadius: "0.625rem",
          overflow: "hidden",
        },
      },
      fakeScreen(caption),
      h(
        "div",
        { style: { padding: "0.6rem 0.85rem" } },
        h(
          "div",
          {
            "aria-hidden": "true",
            style: {
              position: "relative",
              height: "0.4rem",
              borderRadius: "999px",
              background: "#c8cdd4",
              margin: "0 0 0.5rem",
            },
          },
          fill,
        ),
        h("div", { class: "row" }, playBtn),
      ),
    ),
    // A transcript gives a non-time-based alternative anyone can read or search.
    h(
      "details",
      { style: { width: "100%", maxWidth: "26rem" } },
      h("summary", null, "Transcript"),
      h(
        "div",
        { id: transcriptId, style: { marginTop: "0.5rem" } },
        SCRIPT.map((cue) =>
          h("p", { style: { margin: "0 0 0.4rem" } }, cue.text),
        ),
      ),
    ),
    h(
      "p",
      { class: "note" },
      "Captions appear on screen as it plays, and the full transcript is one " +
        "click away.",
    ),
  );
}

export const captionsExample = {
  id: "captions",
  title: "Media captions",
  summary: "Sound-only media excludes Deaf and hard-of-hearing users.",
  category: "media",
  icon: "🎬",
  affects: ["deafHoH", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Mute your speakers and play the broken clip: you have no idea what is " +
      "being said. Play the fixed clip and the words appear on screen as " +
      "captions, with a full transcript below. For real media, check every " +
      "prerecorded video has a synchronised captions track, not just audio.",
    problems: [
      "Speech and meaningful sound in video with no captions is inaccessible to Deaf and many hard-of-hearing viewers.",
      "Captions also help in noisy or sound-off settings, and aid comprehension for many cognitive and non-native users.",
      "Auto-generated captions are often wrong on names and terms; uncorrected, they still fail 1.2.2.",
    ],
    fixes: [
      "Provide synchronised captions for all prerecorded audio in video, via <track kind=\"captions\"> on a <video> element.",
      "Caption speech and important non-speech sound (laughter, alarms), and identify who is speaking.",
      "Offer a transcript as well for a non-time-based, searchable alternative.",
      "Review machine-generated captions for accuracy before publishing.",
    ],
    inaccessibleCode: `<!-- Sound only: no captions track -->
<video controls src="planting.mp4">
</video>
<!-- Deaf viewers get nothing -->`,
    accessibleCode: `<video controls>
  <source src="planting.mp4" type="video/mp4">
  <track kind="captions" srclang="en"
         label="English" src="planting.en.vtt"
         default>
</video>

<details>
  <summary>Transcript</summary>
  <p>Welcome! Today we're planting bulbs.</p>
</details>`,
    wcag: [{ sc: "1.2.2", title: "Captions (Prerecorded)", level: "A" }],
  },
};
