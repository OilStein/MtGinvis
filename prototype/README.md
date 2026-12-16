# Browser card recognition prototype

[Ticket 01](../.scratch/mtg-inventory/issues/01-ocr-prototype.md) covers a single scan. It runs without a server account, a database or access to Scryfall at scan time. The browser requests the OCR worker, WebAssembly and English model from this app's origin. Only the title and lower-left footer go to the local worker. The trial log contains no images.

## Local launch

Use Node.js 24 or 26 and npm. From the repository root, run

```sh
cd prototype
npm ci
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

## Run a physical trial

1. Prepare the answer key before scanning. [printings.json](src/printings.json) contains 20 reduced paper records from [Scryfall](https://scryfall.com/), including localized titles and repeated names. To cover the trial, add each missing printing and language once, then rebuild and restart preview. Copy `name`, `set`, `collector_number`, `lang` and any `printed_name` from the Scryfall card record (for example [CMM 410 DE](https://api.scryfall.com/cards/cmm/410/de)). Keep set and language codes lowercase and collector numbers as strings. Include other printings of the same card to exercise ambiguity.
2. Use one browser tab and the same origin throughout. Export any previous log before clearing it. Record the device, browser, sample order, lighting, sleeves, finishes and artwork separately for [ticket 02](../.scratch/mtg-inventory/issues/02-physical-card-trial.md).
3. Start the camera. Hold one upright card steady, filling the preview edge to edge. Avoid glare. Select **Expected printing** before pressing **Scan card** once. Practice skips logging. The expected selection resets after each logged scan and never influences recognition.
4. Each logged attempt records its UTC timestamp, expected answer, uncorrected observed name and candidate, state and elapsed milliseconds. Timing starts at capture and includes OCR startup on the first scan. Only `accepted` is automatic. Count `review`, `unreadable`, `error` and `timeout` (15 seconds) as referrals. Keep failed attempts and avoid rescanning for a better result.
5. Check the count. Use **Export JSON** to download results before clearing site data or changing origin. Attempts persist in local storage when available. Export before closing the page if storage is unavailable.

The fixed crops assume modern frames. Tilt, mana symbols, older layouts, alternate art and non-English text can confuse the English model. Matching uses the printed title plus set, number and language evidence. Missing details require review. A title outside the sample catalog may be reported as unreadable. Replay outcomes do not establish physical accuracy or timing.

## Verification

```sh
npm run typecheck
npm run test:unit
npx playwright install chromium
npm run test:browser
```

`npm test` runs both suites. For an installed Microsoft Edge, skip the Chromium download and run `BROWSER_CHANNEL=msedge npm test`. Browser tests build the app, serve it on loopback port 4173 and use real OCR with synthetic frames and a simulated webcam.
