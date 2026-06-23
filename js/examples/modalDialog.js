// Modal dialog — trap focus, label it, close on Escape, and restore focus.
//
// A plain <div> overlay leaves the page behind it tabbable, never moves focus
// into itself, can't be closed with Escape, and has no name. The native
// <dialog> element with .showModal() gives a focus trap and Escape for free;
// add aria-labelledby and restore focus to the opener on close and you have an
// exemplary modal with very little code.

import { h, uid } from "../dom.js";

// ---------------------------------------------------------------------------
// INACCESSIBLE: a <div> overlay shown on click. The background stays tabbable,
// focus never enters the dialog, there's no Escape handling, no label, and no
// focus return when it closes.
// ---------------------------------------------------------------------------
function inaccessible() {
  const overlay = h(
    "div",
    {
      style: {
        position: "fixed",
        inset: "0",
        background: "rgba(0,0,0,0.5)",
        display: "none",
        alignItems: "center",
        justifyContent: "center",
        zIndex: "10",
      },
      // Clicking the backdrop hides it — but only with a mouse.
      onClick: (e) => {
        if (e.target === overlay) overlay.style.display = "none";
      },
    },
    h(
      "div",
      {
        style: {
          background: "#fff",
          color: "#1a1d21",
          padding: "1.5rem",
          borderRadius: "8px",
          maxWidth: "22rem",
        },
      },
      // No role, no aria-modal, no label, no heading association.
      h("p", { style: { marginTop: "0" } }, "Delete this item? This cannot be undone."),
      h(
        "div",
        {
          // A clickable div, not a button — so even this can't be reached.
          onClick: () => (overlay.style.display = "none"),
          style: {
            display: "inline-block",
            padding: "0.5rem 1rem",
            background: "#1f5fbf",
            color: "#fff",
            borderRadius: "6px",
            cursor: "pointer",
          },
        },
        "Close",
      ),
    ),
  );

  return h(
    "div",
    { class: "demo stack" },
    // A clickable div opener — focus never enters the overlay anyway.
    h(
      "div",
      {
        onClick: () => (overlay.style.display = "flex"),
        style: {
          display: "inline-block",
          padding: "0.55rem 1rem",
          background: "#1f5fbf",
          color: "#fff",
          borderRadius: "6px",
          cursor: "pointer",
        },
      },
      "Open dialog",
    ),
    h("p", { class: "note" }, "Open it, then press Tab — focus stays on the page behind, and Escape does nothing."),
    overlay,
  );
}

// ---------------------------------------------------------------------------
// ACCESSIBLE: a native <dialog> opened with .showModal(). That gives a focus
// trap and Escape-to-close for free. aria-labelledby names it from its heading,
// and we restore focus to the opener button on close. Feature-detected so it
// degrades gracefully where showModal/close aren't implemented (e.g. jsdom).
// ---------------------------------------------------------------------------
function accessible() {
  const titleId = uid("dlg-title");
  let opener = null;

  const closeBtn = h(
    "button",
    {
      type: "button",
      class: "btn btn--secondary",
      onClick: closeDialog,
    },
    "Cancel",
  );

  const confirmBtn = h(
    "button",
    { type: "button", class: "btn", onClick: closeDialog },
    "Delete",
  );

  const dialog = h(
    "dialog",
    {
      // aria-labelledby names the dialog from its own heading.
      "aria-labelledby": titleId,
      style: {
        border: "1px solid var(--border)",
        borderRadius: "8px",
        padding: "1.5rem",
        maxWidth: "22rem",
      },
      // Native <dialog> fires "cancel" on Escape; let it close cleanly so our
      // focus-restore still runs.
      onCancel: (e) => {
        e.preventDefault();
        closeDialog();
      },
    },
    h("h2", { id: titleId, style: { marginTop: "0", fontSize: "1.2rem" } }, "Delete item?"),
    h("p", null, "This cannot be undone."),
    h("div", { class: "row" }, confirmBtn, closeBtn),
  );

  function openDialog() {
    opener = document.activeElement;
    if (typeof dialog.showModal === "function") {
      // The real path: a focus trap + Escape, handled by the browser.
      dialog.showModal();
    } else {
      // jsdom / very old engines: fall back to toggling the open attribute and
      // moving focus in by hand so the demo never throws.
      dialog.setAttribute("open", "");
      closeBtn.focus();
    }
  }

  function closeDialog() {
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    // Restore focus to whatever opened the dialog.
    if (opener && typeof opener.focus === "function") opener.focus();
  }

  const openBtn = h(
    "button",
    { type: "button", class: "btn", onClick: openDialog },
    "Open dialog",
  );

  return h(
    "div",
    { class: "demo stack" },
    openBtn,
    h("p", { class: "note" }, "Focus moves into the dialog and is trapped; Escape closes it and focus returns to the button."),
    dialog,
  );
}

export const modalDialogExample = {
  id: "modal-dialog",
  title: "Modal dialog",
  summary: "Trap focus, label the dialog, close on Escape, and restore focus.",
  category: "controls",
  icon: "🪟",
  affects: ["screenReader", "keyboard", "switchControl", "cognitive"],
  inaccessible,
  accessible,
  explanation: {
    howToTest:
      "Open the broken dialog and press Tab: focus is still on the page behind " +
      "the overlay, so you can tab right out of the dialog, Escape does nothing, " +
      "and a screen reader announces no dialog name. The native <dialog> version " +
      "moves focus inside on open, keeps Tab cycling within it, closes on Escape, " +
      "announces its heading as the dialog name, and puts focus back on the " +
      "“Open dialog” button when it closes.",
    problems: [
      "The overlay is a <div>, so the page behind it stays in the tab order — you can tab out of the dialog.",
      "Focus never moves into the dialog when it opens, so keyboard and screen-reader users are left behind it.",
      "There's no Escape handling and no role=\"dialog\"/aria-modal, so it isn't announced or dismissible.",
      "It has no accessible name, and focus is never restored to the control that opened it.",
    ],
    fixes: [
      "Use the native <dialog> element and open it with .showModal() to get a focus trap and Escape for free.",
      "Name the dialog with aria-labelledby pointing at its heading.",
      "Restore focus to the element that opened the dialog when it closes.",
      "No native <dialog>? Use role=\"dialog\" aria-modal=\"true\", move focus in, trap Tab, and handle Escape yourself.",
    ],
    inaccessibleCode: `<!-- Plain overlay: background stays
     tabbable, no focus move, no Escape -->
<div class="opener"
     onclick="show()">Open dialog</div>
<div class="overlay" style="display:none">
  <div class="box">
    <p>Delete this item?</p>
    <div onclick="hide()">Close</div>
  </div>
</div>`,
    accessibleCode: `<button onclick="open()">Open dialog</button>
<dialog id="d" aria-labelledby="t">
  <h2 id="t">Delete item?</h2>
  <p>This cannot be undone.</p>
  <button onclick="d.close()">Cancel</button>
</dialog>

<script>
  function open() {
    opener = document.activeElement;
    d.showModal();        // trap + Escape
  }
  d.addEventListener("close", () =>
    opener.focus());      // restore focus
</script>
<!-- No native dialog? role="dialog"
     aria-modal="true" + manual focus trap -->`,
    wcag: [
      { sc: "2.4.3", title: "Focus Order", level: "A" },
      { sc: "4.1.2", title: "Name, Role, Value", level: "A" },
      { sc: "2.1.2", title: "No Keyboard Trap", level: "A" },
    ],
  },
};
