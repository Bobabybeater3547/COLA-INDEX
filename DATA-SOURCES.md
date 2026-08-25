# Product data and image sources

COLA / INDEX uses two layers of product information:

1. **The live product shelf** queries Open Food Facts only when the user presses **Search products**. Returned product names, barcodes, quantities, nutrition fields, market tags, and community packshots are shown with attribution. Repeated searches are cached for the session and the interface enforces a delay between new requests to respect the service's published search limits.
2. **The offline collection** provides convenient regional presets when a matching product is not available. Built-in Coca-Cola selections use product art loaded from official Coca-Cola pages where a matching visual is available. Nutrition values remain editable estimates. Regional formulas and package labels can differ, so the physical label is always the final source.
3. **Fountain profiles** keep restaurant cups honest. Chains use different naming and volumes in different markets, so each published reference is labelled by chain and country. Ice reduces the estimated liquid pour; the calorie total remains editable.

## Primary references

- Open Food Facts API introduction and rate limits: https://openfoodfacts.github.io/openfoodfacts-server/api/
- Open Food Facts search endpoint: https://openfoodfacts.github.io/documentation/docs/Product-Opener/v2/search/get-search/
- Open Food Facts image fields: https://openfoodfacts.github.io/openfoodfacts-server/api/how-to-download-images/
- Coca-Cola Japan nutrition information: https://www.coca-cola.com/jp/ja/brands/coca-cola/products
- Coca-Cola US product and nutrition information: https://www.coca-cola.com/us/en/brands/coca-cola/products/original
- Pepsi US products: https://www.pepsi.com/products
- Pepsi Zero Sugar nutrition information: https://www.pepsi.com/products/pepsi-zero-sugar
- Coca-Cola Japan official product artwork and package line-up: https://www.coca-cola.com/jp/ja/brands/coca-cola/products
- Coca-Cola US official product artwork: https://www.coca-cola.com/us/en/brands/coca-cola/products/original
- Coca-Cola UAE official Original Taste can artwork: https://www.coca-cola.com/ae/en/brands/coca-cola

## Fountain references

- Burger King USA nutrition guide: https://origin.bk.com/pdfs/nutrition.pdf — published no-ice fountain servings of 16, 20, 29, and 38 fl oz (473, 591, 858, and 1,124 ml when rounded). The app presents these as Small, Regular, Large, and Mega while noting Burger King’s original Medium and King naming.
- McDonald’s UAE nutrition guide: https://www.mcdonalds.com/content/dam/sites/ArabiaGWS/english/Feature-Callout/Desktop/AllergensGuide.pdf?m= — published 12, 16, 21, and 30 fl oz references (355, 473, 621, and 887 ml).
- KFC Canada nutrition and allergen page: https://www.kfc.ca/nutrition-allergen — published Regular 20 oz and Large 32 oz fountain choices (591 and 946 ml).
- McDonald’s Japan Coca-Cola menu: https://www.mcdonalds.co.jp/products/3150/ — publishes S/M/L and includes ice in displayed nutrition, but does not publish dependable millilitres.
- KFC Japan drink promotion: https://japan.kfc.co.jp/news_release/8161 — publishes S/M/L labels without millilitres.
- Burger King Japan Big Drink announcement: https://www.burgerking.co.jp/images/notice/2026/05/28/f30bcab8-4664-4815-a3fd-4e3423da1455.pdf — defines Big as twice the M-size liquid amount without publishing the M-size millilitres.

Open Food Facts database content is reused under the Open Database License (ODbL). Product images remain associated with their respective contributors and brands and are loaded from the source service rather than copied into this package. Official Coca-Cola images likewise remain hosted by and attributed to the manufacturer; COLA / INDEX does not claim ownership of any brand artwork or trademarks.
