# Meal Deal Calculator

Build a meal from a main, snack and drink. The calculator adds up calories, protein, carbohydrates, fat, fibre, saturates, salt and total sugars. It compares the result with an editable meal calorie target for balanced eating, weight gain or weight loss.

## Run locally

From this directory, serve the static files over HTTP.

```sh
python3 -m http.server 3000
```

Open http://localhost:3000 in a browser. The app has no build step or third-party dependencies.

## Nutrition data

The presets are illustrative per-pack estimates, with no retailer affiliation. Use **Custom item** and copy the values for the amount you plan to eat when you have the label. If the pack lists values per 100 g, multiply each value by your portion weight in grams and divide by 100.

The nutrition check uses four illustrative meal benchmarks. It gives one check each for at least 20 g protein, at least 8 g fibre, up to 7 g saturates and up to 2 g salt. The three calorie defaults are examples for a single meal. The app does not estimate daily energy needs.
