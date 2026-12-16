# Browser card recognition prototype

For the physical trial, keep [TRIAL.md](TRIAL.md) open. It covers Mac with iPhone Continuity Camera, direct iPhone Safari, verification and export.

[Ticket 01](../.scratch/mtg-inventory/issues/01-ocr-prototype.md) provides the sample scanner. [Ticket 01A](../.scratch/mtg-inventory/issues/01A-full-catalog-trial.md) adds a local paper catalog. The browser runs English Tesseract on the title and footer. Frames stay in the browser. The recognized title and manual search terms go to the local Vite server. No Scryfall requests are needed during scanning. Logs include card metadata and image URLs, with no camera images.

## Local launch

Use Node.js 24 or 26 and npm. From the repository root, run

```sh
cd prototype
npm ci
npm run catalog
npm run dev -- --host localhost
```

Open the printed localhost URL. For a webcam, select **Start camera** and allow access. The browser prefers the rear camera when available. Choose **Stop camera** to release it and return to replay.

To try Tesseract without a camera, choose a synthetic frame and press **Run sample**. Clear should accept Sol Ring, CMM #410, EN. Name only should show Sol Ring for review without choosing a printing. Unreadable should report no match and require review. Samples use the same cropping, OCR and matching as a live scan.

## Phone launch over HTTPS

Connect both devices to the same trusted Wi-Fi. Use a certificate trusted by the phone for the computer's LAN address. Here is one setup using [mkcert](https://github.com/FiloSottile/mkcert) on macOS. Run it from the prototype directory. Replace the example address with the computer's Wi-Fi IP.

```sh
brew install mkcert
mkcert -install
LAN_IP=192.168.1.23
CERT_DIR=$(mktemp -d)
mkcert -cert-file "$CERT_DIR/phone.pem" -key-file "$CERT_DIR/phone.key" "$LAN_IP"
mkcert -CAROOT
npm run build
PHONE_CERT="$CERT_DIR/phone.pem" PHONE_KEY="$CERT_DIR/phone.key" \
  npm run preview -- --host "$LAN_IP" --port 4173 --strictPort
```

1. Securely transfer only `rootCA.pem` from the directory printed by `mkcert -CAROOT` to your own test phone. Keep private keys on the computer. Trust only a CA you control.
2. On iOS, install the downloaded profile in Settings, then enable trust under General → About → Certificate Trust Settings. On Android, use the security settings to install the CA certificate. Remove the test CA when finished.
3. Open `https://192.168.1.23:4173` using the same address you certified. Resolve any certificate warning before proceeding. Allow the LAN connection through the computer's firewall if asked. Stop preview with Ctrl+C after testing.
4. If camera access fails, check the page uses trusted HTTPS. Plain HTTP on a LAN IP cannot provide the secure context. Allow the site and browser to use the camera in browser and OS settings, close other camera apps and retry.

## Catalog and trial

Run `npm run catalog` before starting the server to download Scryfall All Cards and index paper records in `.catalog/cards.sqlite`. A successful import replaces the previous snapshot. Restart the server after refreshing. For a previously downloaded compressed JSON Lines export use `npm run catalog -- /path/to/all-cards.jsonl.gz 2026-12-16` with its actual snapshot date. Both Vite development and preview serve the read-only index. Serving dist alone omits the lookup endpoint.

[Follow the trial guide](TRIAL.md). Without the index the sample selector remains available for regression checks only. Replay always uses the bundled fixtures. English OCR and fixed crops can miss older layouts, alternate artwork and non-English text even with complete catalog coverage.

## Verification

```sh
npm run typecheck
npm run test:unit
npx playwright install chromium
npm run test:browser
```

`npm test` runs both suites. For an installed Microsoft Edge, skip the Chromium download and run `BROWSER_CHANNEL=msedge npm test`. Browser tests build the app, serve it on loopback port 4173 and use real OCR with synthetic frames and a simulated webcam.
