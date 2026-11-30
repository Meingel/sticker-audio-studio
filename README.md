# Sticker Audio Studio

Experimental Chromium browser extension for creating static or animated stickers with sound. Media is processed locally before sending through an unofficial WhatsApp Web integration.

## Installation

1. Extract the release ZIP.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Enable Developer mode and select Load unpacked. Select the folder containing `manifest.json`.
4. Open WhatsApp Web, select a conversation and click the extension icon.

Select an image or video and optional separate audio, choose a start time, 5 or 10 seconds and volume. Generate, preview and confirm sending. Audio repeats three times. Input codecs depend on the browser; each input is limited to 100 MB and the sticker to 500 KB.

## Status and limitations

Version 5.0 renames the tested 4.2.0 RC1 package. The author reported successful operation on desktop and mobile; the destination-confirmation change still requires a browser regression test. Private WhatsApp interfaces can change or stop working. Check the destination and chat before retrying a failed send.

This independent project is not affiliated with Meta or WhatsApp. Use of undocumented interfaces may conflict with WhatsApp terms and may result in account restrictions. No authorization is implied. Use only media you have permission to share.

See [architecture](docs/architecture.md), [security](SECURITY.md) and [Spanish instructions](docs/README.es.md). License selection and provenance review are pending; this package is intended for private review, not public redistribution.
