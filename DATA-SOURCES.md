# Product and nutrition sources

COLA / INDEX is deliberately selection-only and fully offline. Its compact catalogue is curated from manufacturer information instead of querying a live product database.

## How the app uses the references

1. **Regional cola presets** provide practical calorie-per-100-ml estimates. Recipes and packages change, so the physical label remains the final source.
2. **Diet/Light and Zero Sugar remain separate.** Coca-Cola and Pepsi describe them as different taste profiles or recipes, even when both contain no sugar and few or no calories.
3. **Fiber colas are first-class choices.** The catalogue includes Coca-Cola Plus, Pepsi Special Zero, Pepsi Prebiotic Cola, Pepsi Prebiotic Cherry Vanilla, and Kirin Mets Cola.
4. **Fountain profiles are market-specific.** Restaurant cup names and volumes vary by chain and country. Ice reduces the app’s estimated liquid pour; the calorie value remains editable.
5. **Artwork is original.** The app ships no official product photos. Its CSS illustrations use simplified color, flavor, and format cues to create a consistent Nordic collection. Product and company names remain trademarks of their owners.

## Official cola references

- Coca-Cola Japan products and nutrition: https://www.coca-cola.com/jp/ja/brands/coca-cola/products
- Coca-Cola US original and caffeine-free products: https://www.coca-cola.com/us/en/brands/coca-cola/products/original
- Coca-Cola US cherry, vanilla, and Cherry Float products: https://www.coca-cola.com/us/en/brands/coca-cola/products/coca-cola-flavors
- Coca-Cola explanation of Zero Sugar versus Diet Coke: https://www.coca-cola.com/us/en/offerings/faq/whats-the-difference-between-coca-cola-zero-sugar-and-diet-coke
- Coca-Cola Plus product information: https://j.cocacola.co.jp/info/faq/detail.htm?faq=20660
- Coca-Cola Plus launch and functional-ingredient background: https://www.coca-cola.com/jp/ja/media-center/news-20190124-01
- Pepsi products: https://www.pepsi.com/products
- Pepsi FAQ explaining Diet Pepsi versus Pepsi Zero Sugar: https://www.pepsi.com/faq
- Pepsi Prebiotic Cola nutrition: https://www.pepsi.com/products/pepsi-prebiotic-cola
- Pepsi Prebiotic Cherry Vanilla nutrition: https://www.pepsi.com/products/pepsi-prebiotic-cola-cherry-vanilla
- Pepsi Special Zero product information: https://mobile.suntory.co.jp/softdrink/pepsi/products/lineup/pepsi-special.html
- Pepsi Special Zero nutrition table: https://products.suntory.co.jp/d/4901777235984/
- Kirin Mets Cola official nutrition sheet: https://www.kirin.co.jp/products/info/tokuho/kirin_mets_480_211116.pdf

Pepsi Prebiotic Cola’s page has shown inconsistent calorie marketing copy and label-table values. COLA / INDEX uses the displayed nutrition table as its estimate and explicitly reminds the user to check the current package.

## Fountain references

- Burger King USA nutrition guide: https://origin.bk.com/pdfs/nutrition.pdf — 16, 20, 29, and 38 fl oz references (473, 591, 858, and 1,124 ml rounded). The app presents these as Small, Regular, Large, and Mega.
- McDonald’s UAE nutrition guide: https://www.mcdonalds.com/content/dam/sites/ArabiaGWS/english/Feature-Callout/Desktop/AllergensGuide.pdf?m= — 12, 16, 21, and 30 fl oz references (355, 473, 621, and 887 ml).
- KFC Canada nutrition and allergen page: https://www.kfc.ca/nutrition-allergen — Regular 20 oz and Large 32 oz choices (591 and 946 ml).
- McDonald’s Japan Coca-Cola menu: https://www.mcdonalds.co.jp/products/3150/ — S/M/L labels without a dependable published millilitre value.
- KFC Japan drink information: https://japan.kfc.co.jp/news_release/8161 — S/M/L labels without millilitres.
- Burger King Japan Big Drink announcement: https://www.burgerking.co.jp/images/notice/2026/05/28/f30bcab8-4664-4815-a3fd-4e3423da1455.pdf — Big defined relative to M without publishing the M-size millilitres.

## Health-context methodology

- **Running equivalent:** the app uses approximately 1 kcal per kg of body weight per kilometre. This is a comparison, not an exercise prescription. The reference is the measured energy cost of level running reported in the *Journal of Applied Physiology*: https://doi.org/10.1152/jappl.1963.18.2.367
- **Aspartame screen:** JECFA reaffirmed an acceptable daily intake of 0–40 mg/kg body weight in 2023. WHO notes that diet-soft-drink cans may contain about 200–300 mg, depending on the product. Because exact recipes vary, COLA / INDEX uses 300 mg per normalized 330 ml of every zero-calorie pour as a conservative screening scenario, compares only the highest logged day, and does not call the result a measured dose: https://www.who.int/news/item/14-07-2023-aspartame-hazard-and-risk-assessment-results-released
- **Phosphate screen:** a 2025 laboratory pilot measured 40–280 mg phosphorus/litre across cola products and 208 mg/litre as the mean of the tested Coca-Cola and Coca-Cola Zero samples. COLA / INDEX uses that 208 mg/litre value as a transparent peak-day scenario, not a product-specific measurement: https://doi.org/10.15611/nit.2025.41.01
- **Phosphate reference:** EFSA established a group ADI of 40 mg phosphorus/kg body weight/day for phosphates and states that the reference includes phosphorus from all dietary sources. The app therefore reports only how much of that reference the cola scenario occupies; it cannot determine the user’s total dietary intake. The reference does not apply to people with moderate or severe kidney impairment: https://www.efsa.europa.eu/en/efsajournal/pub/5674
- **Carbonation estimate:** research on freshly opened carbonated beverages uses approximately 6 g dissolved CO₂/litre as a typical condition. The app applies that composition value to logged volume: https://pmc.ncbi.nlm.nih.gov/articles/PMC8002754/
- **Carbonation safety context:** JECFA lists carbon dioxide (INS 290) with an ADI “not specified,” meaning normal dietary exposure from approved food uses under good manufacturing practice is not expected to present a toxicological hazard. Codex explicitly cautions that “not specified” does not mean unlimited intake. The Yearbook therefore leads with that interpretation and keeps estimated grams as supporting peak-day and edition context instead of inventing a toxicity percentage: https://apps.who.int/food-additives-contaminants-jecfa-database/Home/Chemical/592 and https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%3A%2F%2Fworkspace.fao.org%2Fsites%2Fcodex%2FStandards%2FCXS+192-1995%2FCXS_192e.pdf
- **Digestive symptoms:** the food-additive assessment is not a promise that an individual will feel symptom-free. A systematic review found short-lived physiological effects but no direct evidence that carbonated beverages cause oesophageal damage or GERD complications; individual symptom responses can still differ: https://pubmed.ncbi.nlm.nih.gov/20055784/
- **Dental acidity:** measured cola pH is commonly around 2.4, but product pH and titratable acidity—not annual grams of carbon dioxide—are the relevant chemical properties for dental erosion. Since COLA / INDEX does not know the precise formulation or drinking duration of each pour, it does not convert its logs into a dental-risk score: https://pubmed.ncbi.nlm.nih.gov/27056519/

Health Context is informational. Product formulations, serving size, body weight, other dietary sources, medical conditions, and actual activity energy expenditure can materially change the interpretation.
