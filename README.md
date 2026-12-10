# Tesco Meal Deal Calculator

Build a Tesco UK meal deal from a main, snack and drink. The calculator adds up calories, protein, carbohydrates, fat, fibre, saturates, salt and total sugars. It compares the result with an editable meal calorie target for balanced eating, weight gain or weight loss.

## Run locally

From this directory, serve the static files over HTTP.

```sh
python3 -m http.server 3000
```

Open http://localhost:3000 in a browser. The app has no build step or third-party dependencies.

## Nutrition data

The app links each preset to its Tesco UK product listing. Nutrition values are per pack on the label or scaled from the per-100 ml values. Skips lists fibre as less than 0.5 g per pack. The calculator uses 0.5 g as the upper estimate. Tesco can change recipes and meal deal eligibility. Check the current pack and your store. This independent calculator is unaffiliated with Tesco. Use **Custom item** and copy the values for the amount you plan to eat when you have the label. If the pack lists values per 100 g, multiply each value by your portion weight in grams and divide by 100.

The nutrition check uses four illustrative meal benchmarks. It gives one check each for at least 20 g protein, at least 8 g fibre, up to 7 g saturates and up to 2 g salt. The three calorie defaults are examples for a single meal. The app does not estimate daily energy needs.

## Publish with GitHub Pages

In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. GitHub Pages serves the static files directly. A private repository requires a plan that supports Pages for private repositories. A Pages site may be publicly accessible even when the repository is private.

## Tesco meal deal data

The [Tesco UK meal deal JSON snapshot](data/tesco-meal-deals.json) records product IDs, product links, standard and premium eligibility, and the nutrition tables published by Tesco. It covers the paginated promotion listings and adds products found through targeted Tesco searches. Store-specific and seasonal stock can differ, and the searches may miss some eligible products.

Nutrition cells retain the wording and units shown by Tesco, including blank cells and less-than values. Use the column headings to distinguish whole packs from servings and per-100 g or per-100 ml values. Each item has a nutrition status so missing tables can be distinguished from published values. The interactive calculator uses its own starter menu.
