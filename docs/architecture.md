# Architecture

- `background.js`: mounts an extension iframe in the active WhatsApp Web tab using the scripting API.
- `editor.html`, `style.css`: presentation and confirmation dialog.
- `editor.js`: orchestration, Canvas WebP encoding, Web Audio processing and WebCodecs Opus encoding with Ogg framing.
- `whatsapp.js`: adapter executed in the page MAIN world; uploads audio and image through internal media modules, constructs a sticker model and requests delivery.

Data flow: local files → browser decoding → WebP and Ogg/Opus → preview → user confirmation → page adapter → WhatsApp media upload and chat delivery.

## Decision: isolate the unofficial adapter

Keeping integration in a separate file reduces the scope of changes when private interfaces evolve. It does not guarantee compatibility or security. The editor still depends on the adapter function and browser extension APIs. No automated integration tests are included yet.
