// Claude: No Send on Enter  (v1.2)
// In claude.ai's message box:
//   Enter (alone)              -> does nothing
//   Shift+Enter or Cmd+Enter   -> sends (by clicking the send arrow for you)
//   Ctrl+Enter, Option+Enter   -> do nothing
// The arrow button itself works as usual.

console.log("[no-enter] loaded on", location.href);

// Find the typing box that has focus, even inside "shadow" sub-pages.
function editableBox(e) {
  const path = e.composedPath ? e.composedPath() : [e.target];
  for (const el of path) {
    if (!(el instanceof Element)) continue;
    if (el.tagName === "TEXTAREA") return el;
    if (el.isContentEditable) return el;
  }
  return null;
}

// Find the send arrow: the nearest button labelled "send"/"submit",
// searching outward from the typing box.
function findSendButton(box) {
  const looksLikeSend = (b) => {
    const label = (b.getAttribute("aria-label") || b.title || "").toLowerCase();
    if (/stop|cancel/.test(label)) return false;
    return /send|submit/.test(label) || b.type === "submit";
  };
  let node = box;
  for (let i = 0; i < 12 && node; i++) {
    node = node.parentElement;
    if (!node) break;
    const btn = [...node.querySelectorAll("button")].find(looksLikeSend);
    if (btn) return btn;
  }
  return null;
}

function isSendCombo(e) {
  const shiftOnly = e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey;
  const cmdOnly = e.metaKey && !e.shiftKey && !e.ctrlKey && !e.altKey;
  return shiftOnly || cmdOnly;
}

function onKey(e) {
  if (e.key !== "Enter") return;
  if (e.isComposing) return; // don't interfere with accented/IME input
  const box = editableBox(e);
  if (!box) return; // not in a typing box (e.g. "rename chat" field)

  // Every Enter in the box is kept away from Claude's page...
  e.preventDefault();
  e.stopImmediatePropagation();

  // ...and on Shift+Enter or Cmd+Enter we press the send arrow ourselves.
  if (e.type === "keydown" && !e.repeat && isSendCombo(e)) {
    const btn = findSendButton(box);
    if (!btn) {
      console.log("[no-enter] send key pressed, but no send button found");
    } else if (btn.disabled) {
      console.log("[no-enter] send button is disabled right now");
    } else {
      btn.click();
      console.log("[no-enter] sent via", btn.getAttribute("aria-label") || "button");
    }
  }
}

// Backup: some editors act on "beforeinput" rather than the key itself.
function onBeforeInput(e) {
  if (e.inputType !== "insertParagraph" && e.inputType !== "insertLineBreak") return;
  if (!editableBox(e)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
}

// "true" = capture: we see the key before Claude's page does.
for (const target of [window, document]) {
  target.addEventListener("keydown", onKey, true);
  target.addEventListener("keypress", onKey, true);
  target.addEventListener("keyup", onKey, true);
}
window.addEventListener("beforeinput", onBeforeInput, true);
