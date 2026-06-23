// A tiny dependency-free hyperscript helper.
//
// `h(tag, props, ...children)` builds and returns a real DOM node. It is the one
// piece of "framework" in this app — everything the examples render goes through
// it. It is deliberately small so the example code stays close to the HTML it
// produces; the teaching is the markup, not the helper.

const SVG_NS = "http://www.w3.org/2000/svg";
const SVG_TAGS = new Set([
  "svg", "path", "circle", "rect", "line", "polyline", "polygon", "g",
  "title", "desc", "text", "tspan", "use", "defs", "ellipse",
]);

// Attributes that must be set as DOM *properties*, not HTML attributes, for the
// node to behave correctly (e.g. an input's live value/checked state).
const PROPERTY_KEYS = new Set([
  "value", "checked", "selected", "disabled", "indeterminate", "muted",
]);

/**
 * @param {string} tag       element tag name (HTML or SVG)
 * @param {object} [props]   attributes, properties, `on*` handlers, `style` object
 * @param {...any} children  nodes, strings, numbers, arrays, or null/false (skipped)
 * @returns {Element}
 */
export function h(tag, props, ...children) {
  const isSvg = SVG_TAGS.has(tag);
  const el = isSvg
    ? document.createElementNS(SVG_NS, tag)
    : document.createElement(tag);

  if (props) {
    for (const [key, value] of Object.entries(props)) {
      if (value == null || value === false) continue;

      if (key === "class" || key === "className") {
        el.setAttribute("class", value);
      } else if (key === "style" && typeof value === "object") {
        Object.assign(el.style, value);
      } else if (key === "dataset" && typeof value === "object") {
        Object.assign(el.dataset, value);
      } else if (key === "html") {
        el.innerHTML = value;
      } else if (key === "ref" && typeof value === "function") {
        value(el);
      } else if (key === "htmlFor") {
        el.setAttribute("for", value);
      } else if (key.startsWith("on") && typeof value === "function") {
        // onClick -> "click", onKeydown -> "keydown", etc.
        el.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (PROPERTY_KEYS.has(key) && !isSvg) {
        el[key] = value;
      } else if (value === true) {
        el.setAttribute(key, "");
      } else {
        el.setAttribute(key, String(value));
      }
    }
  }

  append(el, children);
  return el;
}

function append(parent, children) {
  for (const child of children) {
    if (child == null || child === false || child === true) continue;
    if (Array.isArray(child)) {
      append(parent, child);
    } else if (child instanceof Node) {
      parent.appendChild(child);
    } else {
      parent.appendChild(document.createTextNode(String(child)));
    }
  }
}

/** Remove every child of a node. */
export function clear(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

/** Replace a node's children with new content. */
export function render(node, ...children) {
  clear(node);
  append(node, children);
  return node;
}

/**
 * A stable, collision-resistant id generator for wiring `for`/`id`,
 * `aria-labelledby`, `aria-describedby`, `aria-controls`, etc. within a demo.
 */
let idCounter = 0;
export function uid(prefix = "a11y") {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}
