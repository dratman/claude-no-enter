# Claude: No Send on Enter

A tiny Chrome extension for **claude.ai**. In the message box:

- **Enter** alone does nothing. Your message is not sent.
- **Shift+Enter** or **Cmd+Enter** sends the message.
- **Ctrl+Enter** and **Option+Enter** do nothing.
- **The arrow button** sends, as usual.

There is no key for a new line; long lines wrap on their own, so you just keep typing.
Nothing else on claude.ai changes (for example, the "rename chat" field
still works normally), and the extension does nothing on any other website.
It reads nothing and sends nothing anywhere: it only intercepts the Enter
key in Claude's message box, and on Shift+Enter or Cmd+Enter it clicks the
send arrow for you.

## Install (Chrome, Brave, Edge)

1. Download this repository: click the green **Code** button, then
   **Download ZIP**. Double-click the downloaded file to unzip it.
2. Move the unzipped folder somewhere it can stay for good (Chrome runs
   the extension from this folder, so don't delete it later).
3. In Chrome, type `chrome://extensions` in the address bar and press Enter.
4. Turn on **Developer mode** (switch in the top-right corner).
5. Click **Load unpacked** and select the folder from step 2.
6. Reload any open claude.ai tabs.

To test it, type something in Claude's message box and press Enter.
Nothing should happen. Then press Shift+Enter: the message should send.

To turn it off, use the switch on its card on the `chrome://extensions` page.
Chrome may sometimes warn about extensions in Developer mode; that's expected
for anything installed this way.

## Firefox

Open `about:debugging#/runtime/this-firefox`, click
**Load Temporary Add-on**, and pick `manifest.json`. Firefox removes
temporary add-ons when it restarts.

## If it stops working

Claude's website changes from time to time. If Enter starts sending again,
please open an issue.

## Files

- `manifest.json`: tells the browser the extension's name and that it runs only on claude.ai.
- `content.js`: the script that catches the Enter key.

## License

MIT. See `LICENSE`.
