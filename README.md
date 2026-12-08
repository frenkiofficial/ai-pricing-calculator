<!-- Built by @frenkiofficial — https://github.com/frenkiofficial -->
# AI Pricing Calculator

Live demo: https://frenkiofficial.github.io/ai-pricing-calculator/

A pricing calculator for shops and freelancers. Enter real costs, a target margin, demand and the value clients see — get a defensible price, profit per sale, a competitor comparison, monthly projections and a three-tier offer.

## What it does

- Three preset offers with exact expected prices: Boutique dress (**$78.99**, profit $46.79/sale), Social media package (**$303**, profit $143.50), Website project (**$924**, profit $453.60)
- Inputs: materials/tools, hours, hourly rate, overhead %, target margin %, competitor price, expected monthly sales, plus demand and value sliders (1–10, neutral at 5, ±2% per point)
- Full breakdown table: true cost / break-even, cost-plus price, demand+value adjustment, recommended price, profit and margin %, vs competitor, monthly revenue and profit
- Bar comparison of your cost vs your price vs the competitor
- Automatic Basic / Standard / Premium tiers (0.7× / 1× / 1.6×) and a plain-language verdict on the price
- Shelf rounding: under $200 rounds to .99, above that whole dollars

## How it works

Pure HTML, CSS and JavaScript — no build step, no framework. Open `index.html` in a browser, or serve the folder with any static host. All pricing math lives in `app.js` as plain functions (`pcCalculate`, `pcVerdict`, `pcMoney`) and is covered by `smoke-test.js` (run `node smoke-test.js`).

## Files

- `index.html` — page layout, input form, presets, result panel, tiers
- `styles.css` — clean light theme with a green accent
- `app.js` — pricing math, verdict logic and DOM wiring
- `data.js` — the three preset offers (`PC_DATA`)
- `smoke-test.js` — Node smoke tests for the pricing math (not part of the live site)

Built by [@frenkiofficial](https://github.com/frenkiofficial)
