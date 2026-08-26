# COLA / INDEX

A private, device-local cola diary with an illustrated multi-entry calendar, a fast guided logging flow, editable calorie estimates, restaurant fountain profiles, and an interactive Nordic Annual Pour Study.

## Publish with GitHub Pages

1. Unzip the package.
2. Upload all files in this folder to the root of a GitHub repository.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.

No installation, account, database, or build step is needed. The complete app works offline after its first visit.

## The pour path

Logging is selection-only: choose a brand, expression, format, size, and ice level. Each tap gently brings the next decision into view. Product search, barcodes, notes, photos, places, and bookmarks are intentionally absent.

The package illustrations are original CSS artwork made for COLA / INDEX. They borrow color and product cues from the real shelf without embedding manufacturer photos, which keeps every can, bottle, mini, and fountain cup inside one Nordic visual system.

## Calendar and Annual Pour Study

A logged calendar day is represented by one featured pour, following the visual economy of Daily Brew. When a day has more entries, a small `+N` badge preserves the count without crowding the cell; the full list remains in the day drawer.

The Yearbook turns your actual volume and habits into an interactive annual artwork. A Flighty-inspired bar study translates total volume into familiar references without literal container illustrations; a pale full bar marks one or more complete units while the darker overlay shows progress through the current unit. Explore monthly rhythm and a woven map of label share, study serving forms, or see the balance between zero-calorie and caloric pours. Personal records appear in an editorial ledger with a streak histogram, time marker, first pour, and one-day intensity strip.

Health Context translates logged calories into an approximate running distance using a locally stored body-weight reference. It also screens the highest logged zero/diet day against JECFA’s aspartame ADI using a deliberately conservative 300 mg per 330 ml scenario. Because recipes do not reliably disclose phosphoric-acid quantities and carbonic acid is better treated as an oral-acid exposure than an annual body burden, the app does not invent dose or safety percentages for those acids. **Save poster** creates a shareable PNG snapshot in the same Nordic visual language.

## Product and calorie data

The curated catalogue distinguishes Zero Sugar from Diet/Light because manufacturers describe them as different recipes and taste profiles. It also includes functional and fiber colas such as Coca-Cola Plus, Pepsi Special Zero, Pepsi Prebiotic Cola, and Kirin Mets Cola.

Calories are useful estimates, not medical or package-label data. Values remain editable while logging because formulas, serving sizes, and fountain fills vary by market. Ice adjusts the estimated liquid in a fountain pour.

## Your data

Entries are stored only in the browser on the device where you log them. Open the gear-shaped **Settings** control for a portable JSON backup, CSV export, import, or archive reset. Clearing browser site data also clears the archive unless you exported a backup first.

See `DATA-SOURCES.md` for the official product, nutrition, recipe, fiber, and fountain-size references used to curate the app.
