// The catalogue: every example module, the category order for the home screen,
// and lookup helpers. Adding a topic = create js/examples/<name>.js exporting an
// example object, import it here, and drop it into EXAMPLES (list order within a
// category = display order).

// Forms & input
import { formExample } from "./examples/form.js";
import { autocompleteExample } from "./examples/autocomplete.js";
import { focusOrderExample } from "./examples/focusOrder.js";
import { errorSummaryExample } from "./examples/errorSummary.js";

// Controls & widgets
import { iconButtonExample } from "./examples/iconButton.js";
import { customControlExample } from "./examples/customControl.js";
import { toggleSwitchExample } from "./examples/toggleSwitch.js";
import { radioGroupExample } from "./examples/radioGroup.js";
import { sliderExample } from "./examples/slider.js";
import { tabsExample } from "./examples/tabs.js";
import { accordionExample } from "./examples/accordion.js";
import { menuButtonExample } from "./examples/menuButton.js";
import { modalDialogExample } from "./examples/modalDialog.js";
import { tooltipExample } from "./examples/tooltip.js";
import { disabledStateExample } from "./examples/disabledState.js";

// Page structure
import { headingsExample } from "./examples/headings.js";
import { landmarksExample } from "./examples/landmarks.js";
import { skipLinkExample } from "./examples/skipLink.js";
import { listsExample } from "./examples/lists.js";
import { dataTableExample } from "./examples/dataTable.js";
import { languageExample } from "./examples/language.js";
import { readingOrderExample } from "./examples/readingOrder.js";

// Images & media
import { informativeImageExample } from "./examples/informativeImage.js";
import { decorativeImageExample } from "./examples/decorativeImage.js";
import { svgIconExample } from "./examples/svgIcon.js";
import { captionsExample } from "./examples/captions.js";

// Links & navigation
import { linksExample } from "./examples/links.js";
import { linkPurposeExample } from "./examples/linkPurpose.js";

// Visual & motion
import { colorContrastExample } from "./examples/colorContrast.js";
import { colorOnlyExample } from "./examples/colorOnly.js";
import { focusVisibleExample } from "./examples/focusVisible.js";
import { textResizeExample } from "./examples/textResize.js";
import { targetSizeExample } from "./examples/targetSize.js";
import { reduceMotionExample } from "./examples/reduceMotion.js";
import { flashingExample } from "./examples/flashing.js";
import { autoplayExample } from "./examples/autoplay.js";

// Status messages
import { liveRegionExample } from "./examples/liveRegion.js";

/** Category id -> heading, in the order they appear on the home screen. */
export const CATEGORIES = [
  { id: "forms", label: "Forms & input" },
  { id: "controls", label: "Controls & widgets" },
  { id: "structure", label: "Page structure" },
  { id: "media", label: "Images & media" },
  { id: "navigation", label: "Links & navigation" },
  { id: "visual", label: "Visual & motion" },
  { id: "status", label: "Status messages" },
];

/** Every example, grouped by category in display order. */
export const EXAMPLES = [
  // Forms & input
  formExample,
  autocompleteExample,
  focusOrderExample,
  errorSummaryExample,

  // Controls & widgets
  iconButtonExample,
  customControlExample,
  toggleSwitchExample,
  radioGroupExample,
  sliderExample,
  tabsExample,
  accordionExample,
  menuButtonExample,
  modalDialogExample,
  tooltipExample,
  disabledStateExample,

  // Page structure
  headingsExample,
  landmarksExample,
  skipLinkExample,
  listsExample,
  dataTableExample,
  languageExample,
  readingOrderExample,

  // Images & media
  informativeImageExample,
  decorativeImageExample,
  svgIconExample,
  captionsExample,

  // Links & navigation
  linksExample,
  linkPurposeExample,

  // Visual & motion
  colorContrastExample,
  colorOnlyExample,
  focusVisibleExample,
  textResizeExample,
  targetSizeExample,
  reduceMotionExample,
  flashingExample,
  autoplayExample,

  // Status messages
  liveRegionExample,
];

const BY_ID = new Map(EXAMPLES.map((ex) => [ex.id, ex]));

export function exampleById(id) {
  return BY_ID.get(id);
}

/** Map of category id -> examples in that category, preserving list order. */
export function examplesByCategory() {
  const map = new Map(CATEGORIES.map((c) => [c.id, []]));
  for (const ex of EXAMPLES) {
    if (!map.has(ex.category)) map.set(ex.category, []);
    map.get(ex.category).push(ex);
  }
  return map;
}
