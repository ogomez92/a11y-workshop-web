// App entry point and router.
//
// A hash router (no build step, no server-side routing needed) drives two
// screens: the home catalogue and a per-topic demo screen. Routing in a single
// page is where keyboard and screen-reader users are most often left behind, so
// this router does the three things SPAs usually forget:
//
//   1. Updates document.title per route (WCAG 2.4.2, Page Titled).
//   2. Moves focus to the new page's <h1> after each navigation, so keyboard
//      focus doesn't get stranded on a now-removed element.
//   3. Announces the new page in a polite live region for screen-reader users,
//      who otherwise get no feedback that the "page" changed (WCAG 4.1.3).

import { render } from "./dom.js";
import { homeScreen } from "./ui/home.js";
import { topicScreen } from "./ui/demoScreen.js";
import { exampleById } from "./registry.js";

const SITE_NAME = "Web Accessibility Workshop";

const main = document.getElementById("main");
const liveRegion = document.getElementById("route-announcer");

function announce(message) {
  // Clearing first guarantees the change is re-announced even if the text
  // happens to repeat.
  liveRegion.textContent = "";
  // A microtask later so assistive tech registers it as a change.
  requestAnimationFrame(() => {
    liveRegion.textContent = message;
  });
}

function focusHeading() {
  const heading = main.querySelector("h1.page-title");
  if (heading) heading.focus();
}

function setTitle(pageTitle) {
  document.title = pageTitle ? `${pageTitle} — ${SITE_NAME}` : SITE_NAME;
}

function route() {
  const hash = window.location.hash || "#/";
  const match = hash.match(/^#\/topic\/([\w-]+)$/);

  if (match) {
    const example = exampleById(match[1]);
    if (example) {
      render(main, topicScreen(example));
      setTitle(example.title);
      announce(`${example.title}. ${example.summary}`);
      focusHeading();
      return;
    }
    // Unknown topic id — fall through to home.
  }

  if (hash === "#/" || hash === "" || hash === "#") {
    render(main, homeScreen());
    setTitle("");
    announce(`${SITE_NAME}. Home.`);
    focusHeading();
    return;
  }

  // Anything else: send people home rather than show a blank page.
  window.location.hash = "#/";
}

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);

// If the module loads after DOMContentLoaded has already fired, render now.
if (document.readyState !== "loading") route();
