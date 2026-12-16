# Magic: The Gathering inventory

Approved as the development baseline on 2026-12-16. The first user is a Commander player managing their own cards. Other players may use the app later.

Start with [the camera recognition prototype](issues/01-ocr-prototype.md). The [implementation tickets](#implementation-tickets) cover all nine milestones.

## Supported cards

Include paper cards in different languages, including showcase, borderless and extended-art variants. Support nonfoil, foil and etched foil finishes. Include tokens and emblems. Count a double-faced card as one physical copy. Exclude digital-only cards and art cards from the first release.

## Navigation and appearance

Use English throughout and display prices in euros. Provide a mobile bottom navigation bar and a desktop sidebar. Place account controls and settings in a profile menu.

| Destination | Main actions |
| --- | --- |
| Home | Review collection value, statistics and recent additions |
| Inventory | Search, filter and browse owned cards in a grid or compact table |
| Scan | Choose a destination before scanning or check a card's price |
| Decks | Manage Commander decks |
| Lists | Manage Buy, Sell and custom lists |

Use a dark charcoal theme with violet accents, prominent card artwork, large scan controls and an optional light theme. The whole app works in the browser. Offer optional home-screen installation on supported devices without prompting.

## Scanning and review

Design for a phone's rear camera first. Support desktop inventory management and webcams where available. Use a responsive web interface and the Scryfall API for Magic card data.

### Price Check

Continuously recognize cards and immediately show the matched name, set, collector number, nonfoil and foil Cardmarket Trend prices in euros where available, plus owned and available quantities. Offer a Cardmarket product link and explicit actions to add to Buy or Inventory. Scanning alone changes nothing. If the printing is uncertain, let the player resolve it before presenting an exact price.

### Batch scanning

For a scan batch, follow these steps.

1. Choose a destination before the first scan. Scan continuously from a live camera feed into a temporary scan batch.
2. Attempt to identify the card name, set, collector number and language. Let the player correct uncertain matches or search manually. The player selects the finish manually.
3. Give visual feedback and vibrate where supported. Show the current card's price and the running batch value in every batch mode. Recalculate when quantities, matches or finishes change. Count a card held in view once. Wait until it leaves the frame before accepting the next scan. Offer a `+1` action for identical copies.
4. Put uncertain matches in the review queue without interrupting scanning. Allow corrections, quantity changes and removal. Resolve or discard uncertain matches before saving.
5. Preserve unfinished batches automatically so the player can resume after closing the browser. Apply changes to the chosen destination only when the player confirms the batch.

| Scan destination | Effect of confirmation |
| --- | --- |
| Inventory | Add owned copies |
| Buy | Add wanted cards only. Even after confirming the batch, owned quantities stay unchanged. |
| Sell | Reserve available owned copies for sale |
| Deck | Assign all reviewed copies to the deck. Increase ownership only for copies marked as new. |
| Custom list | Follow the chosen list's rules for owned or wanted cards |

Condition tracking is optional. Leave condition unspecified unless the player selects a grade or sets a session default such as Near Mint. Support the seven [Cardmarket grades](https://help.cardmarket.com/en/CardCondition) from Mint through Poor. Keep differently graded copies and copies without a grade distinguishable.

### Deck review after scanning

Choose the target deck before scanning. After scanning the deck, show matching inventory entries and available quantities. The player decides which copies are new and which come from inventory, even when the printing, language and finish match an existing entry.

| Player's choice | Effect when the player confirms |
| --- | --- |
| New copy | Add the copy to inventory and assign it to the deck |
| From inventory | Assign the selected available copy to the deck and leave the owned quantity unchanged |

Allow the player to split identical copies between the two choices. The two quantities must total the number of copies kept in the batch. If a selected copy is unavailable, flag the conflict for review. Never silently create a new copy, release a sale reservation or move a copy from another deck.

For example, the player owns four available Islands and scans five identical Islands for a deck. They choose three from inventory and two new. Before confirmation, all four existing copies remain available. After confirmation, the player owns six, with five in the deck and one available.

## First milestone — recognition prototype

Test [browser-based OCR](../../docs/adr/0001-browser-card-recognition.md) on 100 real cards before building the full application. Include older cards, foils, sleeves, multiple languages and alternate artwork. Measure automatic results before manual correction. These targets await testing.

| Metric | Target |
| --- | --- |
| Correct card name | At least 95% |
| Correct printing | At least 85% |
| Recognition time per card | At most 2 seconds |
| Incorrect matches accepted without review | Below 1% |

## Connectivity and card data

- Keep a shared searchable catalog separate from personal inventory. Refresh it daily from Scryfall bulk data and use the API for additional lookups.
- Cache application resources and save unfinished batches locally. Preserve progress through connection failures. Catalog lookup and final synchronization require a connection.
- Defer full offline inventory management.

## Inventory and lists

Keep quantities separate by printing, finish and language. Allow grouping by card name. For example, two nonfoil Sol Rings from one set and a foil and nonfoil Sol Ring from another set produce three inventory entries and a grouped total of four.

| List | What it represents | Effect on ownership |
| --- | --- | --- |
| All | Every owned copy | Includes copies in decks and on Sell |
| Sell | Owned copies offered for sale | Marking a copy for sale leaves the owned quantity unchanged. Selling it reduces the quantity. |
| Buy | Cards the player wants to acquire | Wanted copies do not increase the owned quantity. |
| Custom lists | Player-defined groups of owned or wanted cards | The list type determines whether entries refer to owned or desired cards. |

If a player owns four Sol Rings, marks two for sale and wants one special printing, All still shows four. Sell shows two and Buy shows one.

On Buy, allow a specific printing or **Any printing**. For Any printing, use the lowest available nonfoil Cardmarket Trend price across printings and label it as an estimate. If no qualifying price exists, show it as unknown.

### Purchases and sales

- **Mark as purchased** on Buy confirms printing, finish and optional condition, reduces the wanted quantity and adds the purchased copies to inventory. This requires a separate action after a Buy scan.
- **Mark as sold** on Sell removes the sold quantity from both Sell and inventory. Selling one of two reserved copies leaves the second copy reserved.
- Defer purchase history, profit calculations and financial reports.

### Storage

Players can optionally associate copies with a storage location they define, such as a binder or box.

## Commander

- Assign each copy to at most one named deck. Allow moving it between decks.
- A copy reserved on Sell cannot also be assigned to a deck. Show available quantity as owned minus copies assigned to decks minus copies on Sell. Five owned with two in decks and two on Sell leaves one available.
- Filter by color identity, mana value, card type and Commander legality.
- Offer separate filters for duplicates across printings, identical copies and spare copies as defined in the [glossary](../../GLOSSARY.md). Exclude basic lands from duplicate detection by default.
- Defer full deck building and deck legality validation. The first version supports filtering individual cards by legality.

## Import and export

### Decklists

Accept plain-text decklists with a quantity and card name per line, for example `1 Arcane Signet` and `10 Island`. Preview available copies, conflicts with existing assignments or sale reservations, and missing copies. Let the player resolve conflicts and optionally add missing cards to Buy. Never move a copy out of another deck without the player's explicit choice.

For example, importing a decklist for 100 cards when the player owns 74 matching copies and nine are in other decks should show 65 available, nine assigned elsewhere and 26 missing.

### Personal collection

- Support manual CSV import and export for exchanging collection data with other apps.
- Support manual JSON export and reimport of a player's complete collection, including quantities, decks, assignments, lists, conditions, storage locations and settings.
- Preview new entries, existing entries and conflicts before applying either format. Let the player resolve duplicates and require explicit confirmation before replacing any existing collection data.
- Defer scheduled application backups. Saving an unfinished scan batch locally remains automatic.

## Accounts

- Start with a player account for the owner and an administrator account. Both roles can manage their own inventories, decks and lists. Administrators cannot view other players' inventories.
- Administrators can create and disable accounts, issue temporary password reset links to share directly with users, and trigger a catalog refresh.
- Sign in with a username and password. Use ASP.NET Core backend authentication with hashed passwords and secure cookies. Offer a 30-day Remember me option.
- Omit public registration, external identity providers and email verification.

## Deployment

Use [one Docker image with separate Azure SQL Database storage](../../docs/adr/0003-container-and-azure-sql-free-tier.md). Target Azure Container Apps with scale to zero and a total personal operating budget of €0–10 per month. Occasional startup delays after idle periods are acceptable.

Use Azure SQL Database only if the subscription qualifies for the free tier with paid overages disabled. If the monthly allowance runs out, the database pauses until the next month. Keep manual exports independent of database-level restore tools.

Use React, TypeScript, Vite and Tailwind CSS for the web interface, Tesseract.js for browser OCR, and ASP.NET Core with C# and Entity Framework Core's SQL Server provider for the backend. Use Docker Compose for local development.

## Pricing

- Refresh Cardmarket Trend prices daily in euros. Match the exact printing and finish and link to the corresponding Cardmarket product when available.
- Show price per copy and quantity totals. Calculate separate valuations for All, each deck, Sell and Buy. Count each owned copy once in All.
- Display unknown prices explicitly. Exclude unpriced copies from totals and show their count. A missing price for an etched foil, for example, stays unknown.
- Defer historical price charts.

Cardmarket publishes a [daily price guide](https://www.cardmarket.com/en/Magic/Data/Price-Guide) and [describes how apps can use it with Scryfall](https://insight.cardmarket.com/en/Articles/scryfall-x-cardmarket). Some printings lack a reliable match between the two catalogs.

The [Magic price guide](https://downloads.s3.cardmarket.com/productCatalog/priceGuide/price_guide_1.json) provides separate `trend` and `trend-foil` values by `idProduct`. The app can use these fields to distinguish Trend prices from other price estimates.

## Development milestones

1. Prototype browser OCR and measure recognition on physical cards.
2. Set up the application, authentication, Azure SQL and Docker.
3. Build the Scryfall catalog and inventory management.
4. Implement continuous scanning and batch review.
5. Add Cardmarket Trend prices, camera price checks and collection valuation.
6. Implement Buy, Sell and custom lists.
7. Implement Commander decks, post-scan selection of new and existing copies, decklist imports and assignments.
8. Add CSV and JSON import and export, plus administration.
9. Deploy to Azure and test the complete workflows end to end.

## Implementation tickets

Follow the numbered dependencies in each ticket. The physical trial in ticket 02 requires a phone and 100 real cards. It provides the evidence for proceeding with the full application.

| Milestone | Ticket | Blocked by |
| --- | --- | --- |
| 1 | [01 · Prototype camera recognition in the browser](issues/01-ocr-prototype.md) | — |
| 1 | [01A · Full catalog recognition trial](issues/01A-full-catalog-trial.md) | 01 |
| 1 | [02 · Measure recognition on 100 physical cards](issues/02-physical-card-trial.md) | 01, 01A |
| 2 | [03 · Run the web app and API from one image](issues/03-application-container.md) | 02 |
| 2 | [04 · Sign in and keep each collection private](issues/04-private-accounts.md) | 03 |
| 2 | [05 · Build responsive navigation and themes](issues/05-navigation.md) | 04 |
| 3 | [06 · Search a daily Scryfall catalog](issues/06-scryfall-catalog.md) | 03 |
| 3 | [07 · Record owned copies, grades and locations](issues/07-inventory-entries.md) | 04, 06 |
| 3 | [08 · Browse inventory and filter for Commander](issues/08-collection-browser.md) | 05, 07 |
| 4 | [09 · Capture a continuous scan batch](issues/09-continuous-scanning.md) | 01, 08 |
| 4 | [10 · Review, resume and confirm a batch once](issues/10-review-and-resume.md) | 09 |
| 5 | [11 · Match Trend prices and calculate collection value](issues/11-trend-prices.md) | 08 |
| 5 | [12 · Check prices on camera and value batches](issues/12-price-check.md) | 10, 11 |
| 6 | [13 · Track wanted cards and confirm purchases](issues/13-buy-list.md) | 12 |
| 6 | [14 · Reserve available copies and confirm sales](issues/14-sell-list.md) | 12 |
| 6 | [15 · Organize owned and wanted cards in custom lists](issues/15-custom-lists.md) | 13, 14 |
| 7 | [16 · Assign copies to named Commander decks](issues/16-deck-assignments.md) | 14 |
| 7 | [17 · Choose new and existing copies after scanning a deck](issues/17-deck-scan-review.md) | 16 |
| 7 | [18 · Preview a plain-text decklist and resolve conflicts](issues/18-decklist-import.md) | 13, 16 |
| 8 | [19 · Exchange inventory through CSV with a preview](issues/19-csv-exchange.md) | 15, 16 |
| 8 | [20 · Export and restore a complete personal collection](issues/20-json-backup.md) | 15, 16 |
| 8 | [21 · Manage accounts and trigger catalog refreshes](issues/21-administration.md) | 05, 06 |
| 9 | [22 · Prepare and verify the Azure deployment](issues/22-azure-deployment.md) | 17, 18, 19, 20, 21 |
| 9 | [23 · Verify the complete application on phone and desktop](issues/23-release-checks.md) | 22 |
