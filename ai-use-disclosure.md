# cravr - AI-Use Disclosure

## Tools used

- Claude: improving build prompts for Replit Agent, and documentation (README, revision.md, this disclosure) to check grammar, spelling and structure.
- Replit Agent: generating and modifying the prototype code, configuring publishing, and debugging the preview/deployment setup.

## Development assistance

- Code: Replit Agent wrote all the prototype code from my prompts, including the meal library, scoring rule, diet/allergy/mode filters, the Accept/Swap/Not for me flow, and validation.
- Debugging: Replit Agent fixed a deployment issue.
- Design: Replit Agent chose the visual style. I set the content, layout priorities and scope.
- Writing: I drafted the README, revision.md and this disclosure from my test results and decisions and Claude helped me edit them to improve spelling, grammar and the overall structure. I reviewed before publishing them.

## Representative prompts

1. Initial build (Replit Agent, first working slice):
   "Build a single-page web prototype called "cravr" using only HTML, CSS and vanilla JavaScript (no backend, no database, no external APIs, no API keys). This is a Wizard-of-Oz prototype: the "AI" recommendation is simulated with prewritten logic and must be clearly labeled as simulated.

PURPOSE
cravr helps active people who wear a recovery tracker (Whoop, Oura, Garmin) decide what to eat right now, using today's wearable metrics. The user gets ONE recommended meal, not a catalog.

SCREEN 1 – INPUT FORM
- Short intro line: "Enter today's metrics from your wearable and get one meal recommendation in seconds”.
- Fields:
  - Sleep last night (hours, number 0–14)
  - HRV (ms, number 10–200)
  - Recovery score (%, number 0–100)
  - Today's training: dropdown [Rest day, Light workout, Hard workout / leg day, Endurance (run/bike)]
  - Meal: dropdown [Breakfast, Lunch, Post-workout, Dinner]
  - Diet: dropdown [No restriction, Vegetarian, Vegan]
  - Allergies: checkboxes [Peanuts, Dairy, Gluten, Shellfish]
  - Mode: radio [Cook at home, Meal prep, Order delivery]
- Button: "What should I eat now?"
- A "Load sample data" button that fills realistic values (6.5 h, 48 ms, 41%, Hard workout, Post-workout, No restriction, no allergies, Order delivery).

VALIDATION (invalid/empty case)
- If sleep, HRV or recovery is empty or out of range, do not continue. Show a friendly inline message next to the field (e.g., "Enter recovery between 0 and 100 — you can find it in your Whoop/Oura app").

SIMULATED RECOMMENDATION LOGIC
- Create a hard-coded library of ~15 meals in a JS array. Each meal has: name, short description, tags for recovery state (low / medium / high), training type, meal type, mode (cook / prep / order), diet (vegetarian, vegan), and allergens (peanuts, dairy, gluten, shellfish), plus a "macro direction" string (e.g., "Higher carb, moderate protein").
- Classify recovery: low = recovery < 40 or sleep < 6; high = recovery >= 70 and sleep >= 7; otherwise medium.
- FIRST apply hard filters: remove any meal that conflicts with the selected diet or contains a selected allergen. This filter must be deterministic.
- Then score the remaining meals by how many tags match (recovery state, training, meal type, mode) and pick the top one as the recommendation and the next two as alternatives.
- If fewer than 3 meals survive the filters, show what is available plus a message: "Few options match all your restrictions — try changing the mode”.

SCREEN 2 – RESULT
- Label at top: "Simulated AI recommendation (prototype)".
- Recommended meal name, short description, macro direction.
- "Why today": a 2-sentence explanation generated from a template that cites the user's actual numbers, e.g., "You slept 5.5 h and your recovery is 32%, so your body needs easy-to-digest carbs and protein to recover. With a hard workout today, this meal refuels without feeling heavy”.
- Two alternatives shown as smaller cards.
- Buttons: Accept, Swap, Reject.
  - Accept: show "Enjoy your meal! In the full version, cravr would learn from this choice”. plus a "Start over" button.
  - Swap: promote the first alternative to the main recommendation.
  - Reject: show a quick reason picker [Not in the mood, Don't have the ingredients, Too heavy, Other]. Then show the next-best meal that was not already shown, with a line like "Got it — here's something different”. Never repeat a rejected meal.
- Footer on every screen: "cravr is a prototype and does not provide medical or dietary advice”.

DESIGN
- Clean, minimal, mobile-friendly single column. Orange as primary color, green as accent. No navigation menu, no login, no payments.

Keep all data in memory only. Do not store anything in localStorage. Keep the code in index.html, style.css and script.js”.

It produced the full first version. I tested it and then asked for a correction: the grey placeholders (7.5, 52, 76) looked like real pre-filled values, so I had them changed to "example: 7.5".

2. Peer-feedback revision (Replit Agent):
   "Revise the cravr prototype based on peer feedback. Keep everything static (HTML/CSS/JS, no backend, no API keys) and keep the recommendation simulated and labeled as simulated. Do not change the visual style or fonts. Make only these changes:

1. PREP TIME AND MODE
- Add to every meal in the library: "time" (minutes, e.g. 10, 25, 40) and "mode" (one of: cook, prep, order). Order meals use delivery time (e.g. "~30 min delivery").
- Show on the main pick and on both alternatives a small line like "⏱ 15 min · Cook at home" or "⏱ ~30 min · Order delivery".
- Make the selected mode a HARD FILTER (like diet and allergies), not just a scoring factor. If "Order" is selected, only show orderable meals.
- Add enough meals so each mode has at least 2 vegan and 2 vegetarian options (aim for ~24 meals total).
- Time and mode must update when the user presses Swap meal or Not for me.

2. SHOW HOW THE PICK WAS FORMED
- Replace the single shared explanation template with a meal-specific explanation: each meal has its own short "why it helps" sentence (e.g. "Rice noodles digest easily and tofu adds protein without feeling heavy"). Combine it with the user's numbers, e.g. "You slept 4.5 h and recovery is 22%. Rice noodles digest easily and tofu adds protein without feeling heavy”.
- Under the explanation, add a row of small chips titled "Why this pick" showing which inputs matched, e.g. "Low recovery", "Hard workout", "Dinner", "Meal prep", "Vegan".

3. SIMPLER FORM
- Keep only Sleep, HRV and Recovery visible at first, with the "What should I eat now?" button right after them.
- Move Training, Meal, Diet, Allergies and Mode into a collapsible section called "Fine-tune (optional)", collapsed by default.
- Defaults: training = Light workout, meal = based on current time of day (before 11am breakfast, 11–4 lunch, after 4 dinner), diet = No restriction, no allergies, mode = Order delivery.
- Show a one-line summary under the collapsed section, e.g. "Using: Lunch · Light workout · No restriction · Order".
- Rename the "How I eat" label to "Special diet".

4. RISK SAFEGUARD (allergies / over-reliance)
- Every meal card shows a short ingredient list (main ingredients, e.g. "tofu, rice noodles, sesame, ginger, soy sauce").
- If the user selected allergies or a diet, show a line on the result: "Filtered out: meals with peanuts · non-vegan meals".
- Add a visible note on the result: "Simulated suggestion. Always check ingredients and allergens before eating or ordering”. Place it near the ingredient list, not only in the footer.

Keep the existing validation, Accept / Swap / Not for me behavior, the "never repeat a rejected meal" rule and the "You've seen all today's ideas" end state”.

It produced prep times, mode labels, meal-specific explanations, "Why this pick" chips, the collapsed form and ingredient lists. The changes did not appear in the preview at first. I had to send a follow-up prompt asking it to check whether stale files in `dist/` were being served.

3. Safety fix after my risk test (Replit Agent):
   "Small safety fix based on testing. Do not change anything else (layout, fonts, meals, filters, flow).

In the "Why this pick" chips, replace certainty labels for allergies and diet with softer wording:

"Dairy-free" → "No dairy listed"
"Shellfish-free" → "No shellfish listed"
"Gluten-free" → "No gluten listed"
"Peanut-free" → "No peanuts listed" Keep diet chips like "Vegan" but change them to "Vegan (as listed)". Leave the other chips (recovery, training, meal, mode) unchanged.
When the meal's mode is "Order delivery" AND the user selected any allergy, show an extra line right under the ingredient list: "Ordering out? Confirm allergens with the restaurant — sauces and shared kitchens may contain ingredients not listed here”.

Make sure dist/ is rebuilt so the preview and the published app show the change”.

It produced the softer chip wording and the restaurant warning. I had to verify and re-prompt before the change actually appeared.

## Human judgment

- I corrected the AI's claims that work was done. Twice, Replit Agent reported that a change was applied and verified, but the app still showed the old version. I caught this by testing the live preview. I then had the Agent search the source and rebuild, and I confirmed the fix myself after a hard reload.
- I identified a risk the AI-built version introduced. The first revision labeled meals "Dairy-free" and "Shellfish-free”. My risk test showed this states a certainty the prototype can't guarantee, so I decided to change the wording rather than accept the AI's design.
- I rejected scope expansion. Replit Agent suggested extra tasks. I declined them to keep the revision focused on peer feedback, and documented them as deferred.
- I chose to keep the AI simulated for this milestone rather than connect a live model, so I could test the user flow and the safety design first.
- I drafted the documentation and revise the adjustments and corrections the AI did. I wrote everything and asked Claude to improve it. I later on, edited Claude's drafts.

## Verification

How I checked AI-generated work:
- Ran five test cases in the browser with the expected result written beforehand, plus a before-and-after re-run for two of them.
- Read the ingredient list of every recommended meal in the challenge and risk tests to check that the filters held.
- Searched the source code to confirm whether text the Agent claimed to change was actually changed.
- Used a hard reload to make sure I was testing the current version, not a cached one.
- Checked the public GitHub repository and published link to confirm they matched the tested version.

What still needs checking:
- The meal tags, allergen tags and explanations were written by AI and are not nutritionally or medically validated.
- Hidden ingredients aren't captured by the tags.
- Prep and delivery times are estimates, not real data.
- Once a live model is connected, its outputs will need repeated-run testing for consistency and checks that it never overrides the rule-based filters.

## AI inside the product

| | Description |
| --- | --- |
| Task | Recommendation (pick one meal + two alternatives) and generation (a short explanation of why the meal fits today) |
| Inputs | Sleep hours, HRV, recovery %, training, meal type, special diet, allergies, cook/prep/order mode, and meals already rejected |
| Outputs | Meal name, time estimate and mode, ingredients, a "why today" explanation, "Why this pick" chips, two alternatives |
| Value | Combines several weak signals (sleep, recovery, training) with personal constraints into one decision in seconds, instead of the user browsing catalogs or deciding from scratch |

| Behavior | Status |
| --- | --- |
| Input form, validation, Fine-tune defaults, Accept/Swap/Not for me flow | Working |
| Diet, allergy and mode filtering | Working: deterministic rules by design, never delegated to AI |
| Meal recommendation | Simulated: hard-coded library of around 24 meals and a scoring rule |
| "Why today" explanation | Simulated: pre-written per meal, combined with the user's numbers |
| Wearable data | Simulated: typed in manually, no live device connection |
| Live LLM | Planned: will generate the choice and explanation inside the rule-based filters |

## Update for the final submission

The disclosure above still describes how the prototype was built. No new code was generated after the revision checkpoint and Claude has the same usage as before.


