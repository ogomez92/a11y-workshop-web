// The user groups an accessibility barrier can affect.
//
// Shown as chips on the "Why & how" tab to make the same point the mobile
// workshop makes: a screen reader is rarely the only thing at stake. Each
// example lists the `affects` keys most relevant to it.

export const AUDIENCES = {
  screenReader: { label: "Screen reader", icon: "🗣" },
  lowVision: { label: "Low vision", icon: "🔍" },
  colorBlind: { label: "Colour blind", icon: "🎨" },
  motor: { label: "Motor / dexterity", icon: "✋" },
  keyboard: { label: "Keyboard only", icon: "⌨️" },
  switchControl: { label: "Switch device", icon: "🔘" },
  cognitive: { label: "Cognitive", icon: "🧠" },
  deafHoH: { label: "Deaf / hard of hearing", icon: "👂" },
  vestibular: { label: "Vestibular", icon: "🌀" },
  photosensitive: { label: "Photosensitive", icon: "⚡️" },
  voiceControl: { label: "Voice control", icon: "🎙" },
};
