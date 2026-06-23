# Web Accessibility Workshop — Accessible vs Inaccessible

A hands-on teaching app for running workshops on **web accessibility**. It's the
web sibling of the [mobile accessibility workshop](../a11y-workshop-mobile)
(SwiftUI + Jetpack Compose) — same premise, built for the browser with plain
**HTML, CSS, and JavaScript**.

Every topic is a common web component shown three ways:

| Tab | What it shows |
|-----|---------------|
| **Inaccessible** | A live, deliberately broken version you can poke at with a screen reader and the keyboard |
| **Accessible** | The same UI done right — semantic HTML, ARIA only where it's needed, full keyboard support |
| **Why & how** | Who it affects, how to test it, what's wrong, what to fix, and the markup side-by-side, with links to the WCAG success criteria |

The point is *felt* contrast: turn on a screen reader (or just put the mouse
down), Tab through the broken version, then the fixed one, and feel the
difference. There are **no real images, videos, or network calls** — CSS shapes,
inline SVG, emoji, and fake players stand in so the focus stays on the
accessibility patterns themselves.

The app's **own chrome is held to the same standard it teaches**: a skip link, a
single set of landmarks, a real `<h1>` per page, a hand-built ARIA tabs widget
with roving tabindex, focus moved to the heading on every route change, the page
`<title>` kept in sync, and a polite live region that announces navigations.

---

## What makes the web version different

This isn't a 1:1 port. Some mobile topics don't map to the web, and the web has
a rich set of concerns of its own. So the web app **drops** purely-mobile ideas
(VoiceOver scrub/escape gestures, Dynamic Type) and **adds** web-native ones:

- **Tooltips** with `aria-describedby` (show on hover *and* focus, dismiss with Escape)
- **Heading hierarchy** (`h1 → h2 → h3`, no skipped levels, no fake bold headings)
- **Landmark regions** (`header` / `nav` / `main` / `aside` / `footer`)
- **Skip links** (bypass repeated navigation)
- **Data tables** (`<caption>`, `<th scope>`)
- **Page language** (`lang` on the page and on foreign phrases)
- **Reading & focus order** (DOM order vs CSS-reordered visual order)
- **Visible focus indicators** (`:focus-visible`, never `outline: none` with no replacement)
- **Link text & link-vs-button** semantics
- **Accessible SVG** (decorative vs meaningful)
- **Auto-updating content** with a pause control
- …plus the shared classics: forms, custom controls, sliders, radio groups,
  switches, modal dialogs, menus, accordions, colour contrast, use of colour,
  target size, reduced motion, flashing, and live regions.

---

## Topics covered

**37 examples across 7 categories, covering 29 WCAG 2.1/2.2 success criteria.**
The catalogue below doubles as the WCAG map — every "Why & how" tab links
straight to the relevant *Understanding* document.

### Forms & input
| Topic | What it teaches | WCAG |
|-------|-----------------|------|
| 📝 Form labels & errors | Real labels, a real checkbox and button, and errors that are announced | 1.3.1, 3.3.1, 3.3.2, 4.1.2 |
| 🔡 Input purpose (autocomplete) | The right keyboard, autofill, and a programmatic purpose for each field | 1.3.5, 3.3.2 |
| ↹ Keyboard focus order | Tab order should follow the visual order — and never use positive tabindex | 2.4.3 |
| ⚠️ Error summary | On submit, list each error as links that move focus to the field | 3.3.1, 3.3.3, 4.1.3 |

### Controls & widgets
| Topic | What it teaches | WCAG |
|-------|-----------------|------|
| 🔣 Icon-only buttons | An icon button needs a label that names the action | 4.1.2 |
| 👆 Custom control (div as button) | Styled clickable text needs a role, focusability and key handlers | 4.1.2, 2.1.1 |
| 🔘 Toggle switch | Announce on/off state and make the whole control keyboard-operable | 4.1.2, 2.1.1 |
| 🔘 Radio button group | A real single-choice group with a label and a selected state | 1.3.1, 4.1.2 |
| 🎚️ Slider | An adjustable, keyboard-operable slider that reports its value | 4.1.2, 2.1.1 |
| 🗂️ Tabs widget | A real tab role, selected state, and arrow-key navigation | 4.1.2, 2.1.1 |
| 🪗 Accordion / disclosure | A button that expands a region and announces expanded/collapsed | 4.1.2, 2.1.1 |
| ▾ Menu button | A button that opens a menu, with `aria-expanded`, Escape, and focus return | 4.1.2, 2.1.1 |
| 🪟 Modal dialog | Trap focus, label the dialog, close on Escape, and restore focus | 2.4.3, 4.1.2, 2.1.2 |
| 💬 Tooltip (aria-describedby) | Shows on hover *and* focus, links via `aria-describedby`, dismisses with Escape | 1.4.13, 4.1.2 |
| 🚫 Disabled controls | Truly disable, or use `aria-disabled` with a reason — don't just dim | 4.1.2, 3.3.2 |

### Page structure
| Topic | What it teaches | WCAG |
|-------|-----------------|------|
| 🔠 Heading hierarchy | Real h2–h4 in order — no skipped levels, no fake bold headings | 1.3.1, 2.4.6, 2.4.10 |
| 🗺️ Landmark regions | header / nav / main / aside / footer so users can jump by region | 1.3.1, 2.4.1 |
| ⤵️ Skip to content | A skip link lets keyboard users bypass repeated navigation | 2.4.1 |
| • Real lists | Use `ul`/`ol` so a screen reader announces "list, N items" | 1.3.1 |
| ▦ Data tables | Header cells with `scope` and a `<caption>` tie each value to its headers | 1.3.1 |
| 🌐 Language of page & parts | `lang` on the page, and on foreign phrases, so speech engines pronounce them right | 3.1.1 |
| 🔀 Reading & focus order | Keep DOM order matching the visual order so reading and focus don't scramble | 1.3.2, 2.4.3 |

### Images & media
| Topic | What it teaches | WCAG |
|-------|-----------------|------|
| 🖼️ Informative images | Images that carry meaning need a real text alternative, not "image" | 1.1.1 |
| ✨ Decorative images | Hide purely decorative images so they don't clutter the screen reader | 1.1.1 |
| 🔺 Accessible SVG icons | Inline SVG: hide decorative ones, label meaningful ones | 1.1.1, 4.1.2 |
| 🎬 Media captions | Sound-only media excludes Deaf and hard-of-hearing users | 1.2.2 |

### Links & navigation
| Topic | What it teaches | WCAG |
|-------|-----------------|------|
| 🔗 Links vs buttons | Use `<a href>` for navigation and `<button>` for actions — not a styled span | 4.1.2, 2.1.1 |
| 🔎 Link text | Link text should make sense out of context — not "click here" | 2.4.4 |

### Visual & motion
| Topic | What it teaches | WCAG |
|-------|-----------------|------|
| 🌗 Colour contrast | Meet the 4.5:1 (3:1 for large text) minimum so text is readable | 1.4.3, 1.4.11 |
| 🟢 Status by colour only | Never encode meaning in colour alone — add text and a shape | 1.4.1 |
| 🎯 Visible focus indicator | Keyboard users must see where focus is — never `outline: none` with no replacement | 2.4.7 |
| 🔠 Text resize & zoom | Size text in `rem` and let boxes grow so nothing clips at 200% | 1.4.4, 1.4.10 |
| 🎯 Target size | Interactive targets should be at least 24×24 CSS px (ideally ~44) | 2.5.8 |
| 🌀 Reduced motion | Honour `prefers-reduced-motion`: swap big motion for a fade, or none | 2.3.3 |
| ⚡ Flashing content | Nothing should flash more than three times per second (seizure risk) | 2.3.1 |
| ⏯️ Auto-updating content | Moving or auto-updating content needs a pause/stop control | 2.2.2 |

### Status messages
| Topic | What it teaches | WCAG |
|-------|-----------------|------|
| 📣 Live regions & status messages | Announce status changes (cart count, "saved", errors) without moving focus | 4.1.3 |

> **Flashing content is kept deliberately safe.** The "inaccessible" flashing
> demo only *simulates* the problem with a slow, low-contrast pulse and a label —
> it never produces a real >3 Hz high-contrast flash.

---

## Running it

It's a static site with **no build step and no dependencies** — but because it
uses ES modules, it needs to be served over HTTP (opening `index.html` from
`file://` won't load the modules). Any static server works:

```bash
# Python (already on most machines)
python -m http.server 8000

# or Node
npx serve .
```

Then open **http://localhost:8000/** and pick a component.

---

## Testing with a screen reader

The whole app is built to be *experienced* with a screen reader on and/or with
the mouse unplugged.

| Screen reader | Platform | Toggle |
|---------------|----------|--------|
| **NVDA** (free) | Windows | `Ctrl`+`Alt`+`N` |
| **JAWS** | Windows | per its setup |
| **Narrator** | Windows | `Ctrl`+`Win`+`Enter` |
| **VoiceOver** | macOS | `Cmd`+`F5` |
| **VoiceOver** | iOS | triple-click the side button |
| **TalkBack** | Android | hold both volume keys |

Useful things to try on each demo:

- **Tab / Shift+Tab** — move between interactive elements; watch the focus ring.
- **Arrow keys** — inside the tabs, radio group, menu, and slider.
- **Esc** — closes the modal dialog, the menu, and tooltips.
- The screen reader's **headings list**, **landmarks list**, **links list**, and
  **form-controls list** — several demos exist precisely so these work (or
  conspicuously don't, in the broken version).

Pair it with an automated checker too — **axe DevTools**, **Lighthouse**, or the
browser's built-in accessibility panel — to see the broken versions light up.

---

## Repository layout

```
a11y-workshop-web/
├── index.html              # app shell: skip link, landmarks, live region
├── css/
│   └── styles.css          # app chrome + shared demo toolkit; dark mode,
│                           #   :focus-visible, prefers-reduced-motion, reflow
└── js/
    ├── main.js             # hash router + focus mgmt + <title> + announcements
    ├── dom.js              # the tiny h()/uid()/render() helper (the only "framework")
    ├── audiences.js        # the "who this affects" chip metadata
    ├── registry.js         # the catalogue: categories + the EXAMPLES list
    ├── ui/
    │   ├── home.js         # the grouped topic catalogue
    │   ├── demoScreen.js   # the Inaccessible / Accessible / Why ARIA tabs widget
    │   └── components.js   # banner, code blocks, marker lists, chips, WCAG links
    └── examples/           # ONE file per topic, each exporting an example object
        ├── form.js
        ├── tabs.js
        └── … (37 in total)
```

### The example module shape

Each file in `js/examples/` exports a single object. `inaccessible()` and
`accessible()` each return one DOM node (built with the `h()` helper) and are
re-invoked every time their tab is shown, so demo state always starts fresh.

```js
import { h, uid } from "../dom.js";

export const myExample = {
  id: "my-thing",                 // used in the URL: #/topic/my-thing
  title: "My thing",
  summary: "One line shown on the home card.",
  category: "controls",           // must match a CATEGORIES id in registry.js
  icon: "🔧",
  affects: ["screenReader", "keyboard"],   // keys from js/audiences.js
  inaccessible() { return h("div", { class: "demo stack" }, /* broken */); },
  accessible()   { return h("div", { class: "demo stack" }, /* fixed  */); },
  explanation: {
    howToTest: "Concrete steps to feel the difference with a screen reader / keyboard.",
    problems: ["What's wrong in the broken version.", "…"],
    fixes:    ["What the fixed version does.", "…"],
    inaccessibleCode: `<!-- the broken markup -->`,
    accessibleCode:   `<!-- the fixed markup -->`,
    wcag: [{ sc: "4.1.2", title: "Name, Role, Value", level: "A" }],
  },
};
```

### Adding a topic

1. Create `js/examples/<name>.js` exporting an example object (shape above).
2. Import it in `js/registry.js` and add it to the `EXAMPLES` list — list order
   within a category is the home-screen order.
3. That's it. The home card, the route, the three tabs, and the WCAG links are
   all generated from the object.

### Shared CSS you can lean on

`styles.css` provides a small demo toolkit so every example looks consistent:
`demo`, `stack`, `row`, `note`, `btn` (+`btn--secondary`, `btn--icon`), `field`
(+`field__error`, `field__hint`), `swatch`, and `visually-hidden`. Demo-specific
"broken" visuals are done with inline `style` objects in the example modules.
```
