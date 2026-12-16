# Scan 100 cards with your iPhone

**At the desk** · Scan once → check the physical card → confirm or search → check the count → move to the next card.

No card list is needed. The scanner records the first result before you give it the answer. Keep the cards in order so you can investigate misses later.

## 1. Choose where OCR runs

- **Mac with iPhone as webcam** is the simplest setup. Follow steps 2 and 3. This measures Mac performance with the iPhone camera.
- **Safari on iPhone** measures phone performance for [ticket 02](../.scratch/mtg-inventory/issues/02-physical-card-trial.md). Use the [HTTPS instructions](README.md#phone-launch-over-https) instead of steps 2 and 3, then continue at step 4. The Mac serves the catalog over Wi-Fi. Timing includes that lookup.

For a short Mac rehearsal, use Practice. Keep Mac and iPhone results in separate exports. If you only want to do one measured run for ticket 02, use Safari on the phone.

## 2. Start on your Mac

This workspace already has the dependencies and local index. Open Terminal and run

```sh
cd ~/Documents/dev/ai-projects/MTG-inventory-application/prototype
npm run dev -- --host localhost --port 5173 --strictPort
```

Leave Terminal open. Open [localhost:5173](http://localhost:5173) in Edge or Safari on the **Mac**. Use one tab and the same browser and address throughout.

Check the line below **Card scanner**. You should see a large count of Scryfall paper records and a date. The December 16 snapshot contains 540,214 records.

**If you see “Sample catalog only”** or are starting with a fresh project copy, stop the server with Control+C. With Node.js 24 or 26 installed, run these commands from the prototype folder and repeat step 2.

```sh
npm ci
npm run catalog
```

The download is about 217 MB. Keep the same snapshot throughout the trial.

## 3. Connect the iPhone camera

1. Use the same Apple Account with two-factor authentication on both devices. Turn on Wi-Fi and Bluetooth. Check [Apple’s Continuity Camera setup](https://support.apple.com/en-us/102546) if needed.
2. On iPhone, check **Settings → General → AirPlay & Continuity → Continuity Camera**. Mount the phone securely near the Mac, rear cameras facing the desk. Lock the phone.
3. On the Mac, click **Start camera** and allow access. In **Camera**, select your iPhone. Check that moving a card under the phone changes the preview.
4. If the iPhone is missing, close other camera apps, connect by USB, trust the Mac if prompted, lock the phone again and restart the camera. Check browser and macOS camera permissions.

## 4. Prepare the trial

- [ ] Set aside 100 physical cards you can identify. Include older frames, foils, sleeves, multiple languages, alternate art and different printings of the same card.
- [ ] Use steady diffuse light. Fit the upright card edge to edge inside the preview. Check that the title and lower-left footer are visible without glare.
- [ ] Check **Practice only · skip logging** for test shots. Confirm the attempt count stays unchanged. Uncheck it before the trial. For a cold start, reload the page after practice and start the camera again.
- [ ] Start with zero attempts. Export any earlier run before using the trash button. If resuming, verify the last pending card and continue from the count.
- [ ] Record the setup below. Note category ranges or exceptions as you go, for example “1–15 older, 8 and 12 foil”. No advance transcription is needed.

## 5. Repeat for each card

1. Hold the card steady and press **Scan card** once. Leave the card in place while checking the result.
2. Compare the name, set, collector number and language with the physical copy, even when the scanner says **Accepted**. A correct name alone is insufficient.
3. If all fields match, press **Correct**. Otherwise choose **Wrong card or printing · Search**. Search opens automatically when there is no candidate.
4. Type the beginning of the name in English or the printed language, or enter the set code. Narrow by exact collector number and language if needed. For example, try `cmm`, `410`, `de` for Sonnenring. Use `410` for a printed `0410`. Either face can identify a double-faced card. **Selecting a result saves it immediately.**
5. If a printing is missing, verify it independently and use **Printing missing from search?** to enter all four fields. If uncertain, export the partial log and keep the card pending until you can identify it.
6. Check that the verified count advanced by one. Move the card to the completed pile. Note glare, unusual layouts or other potential causes of misses by attempt number.

**Keep every first attempt**, including errors, unreadable frames and 15-second timeouts. Verify the actual card through search even after a failure. Never rescan for a better score. If you accidentally choose the wrong answer, note its attempt number and the correct details separately.

## 6. Save and finish

- Export a backup periodically with **Export JSON**. Each download contains the whole log. Keep the most complete file. If storage is unavailable, export before leaving the page.
- At **100 / 100 verified**, select **Export JSON** and check that `mtg-trial.json` downloaded. Keep the log until the file is checked.
- Click **Stop camera** and press Control+C in Terminal. If you installed a test certificate for Safari, remove it from the phone.
- Share the final JSON and these notes for analysis.

```text
Run date and catalog date
OCR device and OS / camera model
Browser and version
Lighting, background, mount
Cold start or warmed up
Sample composition and attempt ranges
Problem attempts and observations
Any answer corrections
```

## Reading the results

| Measure | Target over 100 attempts |
| --- | --- |
| Correct names | At least 95 |
| Correct printings by set and collector number | At least 85 |
| Over 2 seconds | 0 |
| Wrong automatic accepts, including wrong language | 0 |

Accuracy counts the original proposal against verified answers. Review includes all non-accepted attempts. Timing includes capture, OCR and lookup, excluding your verification time. The mean and 95th percentile summarize latency. Check **Over 2 s** for the per-card target.
