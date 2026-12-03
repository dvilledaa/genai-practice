# cravr

cravr turns today's wearable metrics into one clear meal recommendation in seconds, so active people stop wasting time deciding what to eat.

Intended user: physically active people with busy schedules who wear a recovery tracker (Whoop, Oura, Garmin) and value nutrition, but still waste time deciding what to eat despite using meal prep, nutrition apps or delivery apps.

## Final submission

The submitted prototype is: https://genai-practice.replit.app. 

The final documents are:

- Final PRD: problem and primary user, central user journey, features and status, AI role, implementation overview, evidence and decisions, limitations and next priorities
- Implementation and ethics write-up: product judgment, building with AI, risks and trade-offs, safeguards and limits, entrepreneurial learning and two course concepts

## Try the prototype

- Live prototype: https://genai-practice.replit.app
- No login needed. Enter Sleep, HRV and Recovery (or click Load sample data), then press What should I eat now?
- Optional: open Fine-tune (optional) to set training, meal, special diet, allergies and cook/prep/order.
- It's a static page with no backend, no database and no API keys. To run it from this repo, open it in Replit and press Run.

### Sample inputs

| Try this | Input | What you'll see |
| --- | --- | --- |
| Quick result | 7.5 h, HRV 52, 76%, Fine-tune left closed | A delivery meal with time, ingredients and "Why this pick" chips |
| Cook at home | Same numbers. Fine-tune: Rest day, Breakfast, Cook | A 15-min breakfast. Press Swap meal and the time updates |
| Strict diet | 4.5 h, HRV 25, 22%. Fine-tune: Hard workout, Dinner, Vegan, Gluten, Prep | Only vegan meal-prep options with no gluten listed, a "Filtered out" line, and a clear end state after rejecting |
| Allergy safeguard | 7 h, HRV 60, 70%. Fine-tune: Lunch, Dairy + Shellfish, Order | "No dairy listed" chips and a "Confirm allergens with the restaurant" note |
| Invalid input | Sleep 20, HRV left empty | The flow stops with field-specific messages |

## What the user can do

1. Enter three wearable metrics, everything else is optional with defaults.
2. Get one recommended meal with its prep or delivery time, how to get it (Cook/Prep/Order), ingredients, a "why today" explanation and "Why this pick" chips.
3. See two alternatives.
4. Swap meal, reject it (Not for me, with a reason) or accept it (I'll eat this). Rejected meals never repeat, and the flow ends with a clear "Start over" option.

## AI role: working vs. simulated

The future AI will combine the user's wearable metrics and constraints to recommend one meal and explain why it fits today. For this prototype, the recommendation and explanation are simulated: they come from a hard-coded library of around 24 meals and a scoring rule. Diet, allergy and mode filters are real deterministic rules, by design never delegated to AI. Results are labeled "Simulated AI recommendation, Prototype”. Full details are in the AI-use disclosure and the final PRD.

## Project documentation

- Final PRD (prd-final.md): the product as built, its AI role, implementation and evidence
- Implementation and ethics write-up (implementation-ethics.md): decisions, risks, safeguards and lessons learned
- Revision documentation (revision.md): priority improvements, response to peer feedback, five test cases, before-and-after comparisons, interpretation of results, risk response, remaining limitations and next priorities
- AI-use disclosure (ai-use-disclosure.md): tools, development assistance, representative prompts, human judgment, verification, the AI inside the product, and an update for the final submission

## Demo Video

Watch the draft demo on Google Drive 
https://drive.google.com/drive/folders/1Vb51CsbOvKke92E9Z3A5sa0kX5lUlYPP?usp=sharing 

## Privacy

No accounts, no saved data. All inputs stay in the browser's memory and disappear on refresh. All test data is synthetic. This repository contains no passwords, API keys or tokens.