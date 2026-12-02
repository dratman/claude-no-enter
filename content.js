// Claude: No Send on Enter  (v1.1)
// In claude.ai's message box, plain Enter (and Cmd/Ctrl/Option+Enter) is
// thrown away, so it can't send. Shift+Enter is left alone (new line).
// The arrow button is untouched, so it becomes the only way to send.

console.log("[no-enter] loaded on", location.href);

// Find the real element that has keyboard focus, even inside "shadow" sub-pages.
function editableBox(e) {
  const path = e.composedPath ? e.composedPath() : [e.target];
  for (const el of path) {
    if (!(el instanceof Element)) continue;
    if (el.tagName === "TEXTAREA") return el;
    if (el.isContentEditable) return el;
  }
  return null;
}

function block(e, why) {
  e.preventDefault();
  e.stopImmediatePropagation();
  console.log("[no-enter] blocked", why);
}

function onKey(e) {
  if (e.key !== "Enter") return;
  if (e.isComposing) return; // don't interfere with accented/IME input
  if (e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) return; // Shift+Enter: new line
  if (!editableBox(e)) return; // not in a typing box (e.g. "rename chat" field)
  block(e, e.type);
}

// Backup: some editors act on "beforeinput" rather than the key itself.
// Plain Enter shows up there as "insertParagraph"; Shift+Enter as "insertLineBreak".
function onBeforeInput(e) {
  if (e.inputType !== "insertParagraph") return;
  if (!editableBox(e)) return;
  block(e, "beforeinput");
}

// "true" = capture: we see the key before Claude's page does.
for (const target of [window, document]) {
  target.addEventListener("keydown", onKey, true);
  target.addEventListener("keypress", onKey, true);
  target.addEventListener("keyup", onKey, true);
}
window.addEventListener("beforeinput", onBeforeInput, true);
