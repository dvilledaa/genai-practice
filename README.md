# cravr

cravr turns today's wearable metrics into one clear meal recommendation in seconds, so active people stop wasting time deciding what to eat.

Intended user: physically active people with busy schedules who wear a recovery tracker (Whoop, Oura, Garmin) and value nutrition, but still waste time deciding what to eat despite using meal prep, nutrition apps or delivery apps.

## Try the prototype

- Live prototype: https://genai-practice.replit.app
- No login needed. Enter Sleep, HRV and Recovery (or click Load sample data), then press What should I eat now?
- Optional: open Fine-tune (optional) to set training, meal, special diet, allergies and cook/prep/order.
- It's a static page with no backend, no database and no API keys. To run it from this repo, open it in Replit and press Run.

## What the user can do

1. Enter three wearable metrics, everything else is optional with defaults.
2. Get one recommended meal with its prep or delivery time, how to get it (Cook/Prep/Order), ingredients, a "why today" explanation and "Why this pick" chips.
3. See two alternatives.
4. Swap meal, reject it (Not for me, with a reason) or accept it (I'll eat this). Rejected meals never repeat, and the flow ends with a clear "Start over" option.

## AI role: working vs. simulated

The future AI will combine the user's wearable metrics and constraints to recommend one meal and explain why it fits today. For this prototype, the recommendation and explanation are simulated: they come from a hard-coded library of around 24 meals and a scoring rule. Diet, allergy and mode filters are real deterministic rules, by design never delegated to AI. Results are labeled "Simulated AI recommendation, Prototype”. Full details are in the AI-use disclosure.

## Project documentation

- Revision documentation (revision.md): priority improvements, response to peer feedback, five test cases, before-and-after comparisons, interpretation of results, risk response, remaining limitations and next priorities
- AI-use disclosure (ai-use-disclosure.md): tools, development assistance, representative prompts, human judgment, verification and the AI inside the product

## Demo Video

Watch the draft demo on Google Drive https://drive.google.com/drive/folders/1Vb51CsbOvKke92E9Z3A5sa0kX5lUlYPP?usp=sharing 

## Privacy

No accounts, no saved data. All inputs stay in the browser's memory and disappear on refresh. All test data is synthetic. This repository contains no passwords, API keys or tokens.