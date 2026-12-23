# Hebrew Flashcards

An installable web app (no build step, no server) served by GitHub Pages from the root of `main`.
Pushing to `main` updates the app for everyone the next time they open it.

## Adding or changing words
Edit `words/<section>.json` (bereishit, gemara, hebrew, tefilah, yeshivish), one card per line:

`{"k":"g:נקנית","he":"נִקְנֵית","en":"is acquired","level":"hebrew","note":"Hebrew. Root ק.נ.ה. Source: Kiddushin 2a. Without nekudot: נקנית.","x":["Hebrew sentence","English translation"]}`

- `k` is the permanent id that people's progress hangs on. Never change or reuse one. Use the section prefix (`g:`, `y:`…) plus the word without nekudot; add `#2` if taken.
- `he` with nekudot. `level` must be a key in that file's `levels` (Gemara: `aramaic` or `hebrew`; Hebrew words the owner adds: `mine`).
- `note`: language, root, related forms, source, then "Without nekudot: …". `x` (example sentence) and `a` (recording) are optional.
- First check that the word isn't already in any section.
- Order in the file is the "easiest first" order.
- When words come from photos or notes, show the owner the list before adding, if they ask for that.
- Friends use this too: keep private remarks out of notes.
- Run `python3 tools/check.py`, then commit and push.

## Code
`boot.js` loads the words, then `app.js`. `sw.js` handles offline use; bump `MEDIA` there if a font, icon or recording file changes.
Progress lives on each device (localStorage + IndexedDB) and optionally in the person's own GitHub gist. Never commit anyone's progress or sync key.
