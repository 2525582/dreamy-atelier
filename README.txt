DREAMY ATELIER
================

Files
- index.html
- style.css
- script.js
- assets/

How to use
1. Keep all three files in the same folder.
2. Open index.html in a browser to preview.
3. For GitHub Pages, upload the three files and the assets folder to the repository root.
4. Edit the `collections` array near the top of script.js to add or change collection entries.
5. Add your own images/audio files to assets and update the `art` / `color` / audio paths in script.js.

Audio
- Add `assets/daydream.mp3` for DAYDREAM BGM.
- Add `assets/nightmare.mp3` for NIGHTMARE BGM.
- Browsers require a user action before audio playback.

Images
The current artwork is CSS-generated placeholder artwork. Replace the card/detail artwork with your own images by adding an `image` field to an item and updating `artMarkup` / `cardMarkup` in script.js to render it.

Secret room
Tap the tiny star at the far right of the footer five times to reveal the hidden room. This is a playful discovery mechanic, not real access control.

Storage
Settings, favorites, and local visit logs are stored in the visitor's browser using localStorage. They are not shared with the site owner and are not synced between devices.

Note
This is a static front-end prototype. It does not include a server, user accounts, cloud database, or real visitor analytics.
