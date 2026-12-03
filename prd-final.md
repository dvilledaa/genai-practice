# cravr: Final Product Requirements Document

Author: Daniela Villeda · Prototype: https://genai-practice.replit.app · Status: Wizard-of-Oz prototype (simulated AI, working filters)

cravr turns today's wearable metrics into one clear meal recommendation in seconds. This document describes the prototype as submitted at the revision checkpoint and the reasoning behind its scope.

## 1. Problem and primary user

Problem. People who track their bodies with wearables (Whoop, Oura, Garmin, Apple Watch) collect sleep, HRV, recovery and strain every day, but that data never reaches the moment they decide what to eat. They read it in a dashboard after the fact, then switch to meal-prep plans, macro apps or delivery catalogs and decide from scratch. Static plans don't adjust to a bad night of sleep or a hard training day, and delivery apps add choices instead of removing them. The result is scrolling without deciding, reordering the same meal out of fatigue, impulsive orders that break nutrition goals, or skipped meals before workouts.

Primary user. A physically active person with a busy schedule who wears a recovery tracker and values nutrition, but still wastes time deciding what to eat despite already using meal prep, nutrition apps or delivery apps. The decision happens several times a day, often under time pressure: between work blocks, after a workout, or late at night.

Evidence the problem exists. I performed some interviews to validate the problem. One interviewee estimated spending 1-1.5 hours a week just deciding what to eat. Another had worked with a nutritionist and meal-prepped for five years but still struggled with specific meals. Others were already paying to solve it: one about $60 a week, another $75 a year for a macro-tracking app. Another had bought a smartwatch specifically to track nutrition. One checked her recovery score only to confirm how she already felt, not to decide what to eat.

Intended benefit. Know what to eat in seconds, using data the user already owns, so they stay consistent with their nutrition instead of losing time and energy on the decision.

## 2. Central user journey

1. Enter three numbers. Sleep hours, HRV and recovery % from the wearable app, or Load sample data.
2. Optionally fine-tune. A collapsed "Fine-tune (optional)" section holds training, meal, special diet, allergies and cook/prep/order. Defaults are shown in one line.
3. Press "What should I eat now?"
4. Receive one pick. Meal name, time and model, ingredients, a "why today" explanation that cites the user's numbers, "Why this pick" chips, a "Filtered out" line, allergen notes and two alternatives.
5. Decide. I'll eat this (accept), Swap meal (promote an alternative), or Not for me (pick a reason and get a new meal that never repeats a rejected one). When options run out, the app says so and offers Start over, so the flow never dead-ends.

## 3. Features and status

| Feature | Status | Notes |
| --- | --- | --- |
| Metric input with validation (ranges, empty fields) | Functional | Field-specific messages, "example:" placeholders |
| Fine-tune section with defaults (meal defaults to time of day) | Functional | Collapsed by default after peer feedback |
| Diet, allergy and cook/prep/order filtering | Functional | Deterministic rules, never delegated to AI |
| Meal recommendation and two alternatives | Simulated | Hard-coded library of ~24 meals + scoring rule |
| "Why today" explanation | Simulated | Pre-written per meal, combined with the user's numbers |
| "Why this pick" chips | Functional (on simulated data) | Show which inputs matched |
| Ingredients, time estimates, allergen wording | Partial | Displayed reliably, data is hand-tagged and not validated |
| Accept/Swap/Not for me with reason picker | Functional | The reason is collected but not yet used |
| Wearable data | Manual | Typed in, no device connection |
| Live LLM recommendation and explanation | Planned | Not in the submitted prototype |
| Wearable API/MCP connection, weekly plan, ordering, accounts | Planned/out of scope | Long-term vision only |

## 4. AI role

| | Description |
| --- | --- |
| Task | Recommendation (one meal + two alternatives) and generation (a short explanation of why the meal fits today) |
| Inputs | Sleep, HRV, recovery, training, meal type, special diet, allergies, cook/prep/order mode, meals already rejected |
| Outputs | Meal, time and mode, macro direction, explanation, match chips, alternatives |
| Place in the flow | Appears only after the user asks ("What should I eat now?"). Nothing is ordered or logged automatically. |
| User control | Accept, swap, reject with a reason, edit inputs ("Edit my day"), or start over |
| Intended value | Turns several weak, interacting signals plus personal constraints into one decision and a plain-language reason |

Why AI rather than rules, search or templates. A rules table works for a few cases. But combinations of recovery state, training, meal type, mode, diet and allergies multiply quickly, and rules produce rigid, unexplained answers. The value is weighing those signals together and explaining the result in plain words, which is what a language model does well. Search and filters already exist in delivery apps and are exactly what users described as overwhelming. Rules still have a role: allergy, diet and mode are hard filters applied before (and in the future, after) the AI, because safety should not depend on a model's judgment.

## 5. Implementation overview

cravr is a single static web page built with Replit Agent and published on Replit. There is no backend, database, account system or API key. All inputs stay in browser memory and disappear on refresh.

1. The user enters metrics and optional fine-tune settings.
2. Validation checks the ranges. If something is invalid, the user fixes it and tries again.
3. Hard filters remove meals that conflict with the user's diet, allergies or cook/prep/order mode. The meals come from a hard-coded library of ~24 hand-tagged meals.
4. A scoring rule ranks the remaining meals by recovery state, training and meal type.
5. The app shows the top meal and 2 alternatives, with a pre-written explanation and match chips.
6. The user decides: Swap or Not for me shows another option, and Accept or Start over returns to the beginning.

How the simulation works. Each meal in the library carries hand-assigned tags (recovery state, training, meal type, mode, diets, allergens), a time estimate, ingredients and a pre-written explanation. Recovery is classified as low (recovery < 40% or sleep < 6 h), high (recovery ≥ 70% and sleep ≥ 7 h) or medium. Meals that fail any hard filter are removed. The rest are scored by how many tags match, and the top three are shown. No model or external service is connected. The "AI" output is a stand-in for what a live model would produce, and the results page is labeled "Simulated AI recommendation · Prototype."

Manual steps. The user types wearable metrics by hand. I wrote or reviewed the meal library, tags and explanations through prompts to Replit Agent.

## 6. Evidence and decisions

Full evidence: revision.md

1. Prep time and mode were the most-requested missing information. Two of four peer reviewers independently asked for an estimated prep time to judge whether a meal fits their time and energy. I added time and a Cook/Prep/Order label to every meal and made mode a hard filter. In testing, the time updated correctly on Swap (15 min → 10 min), which was the check one reviewer proposed.
2. Fewer required inputs, same safety. One reviewer found the form overwhelming. Instead of removing inputs, I moved them into a collapsed section with defaults, because the safety filters depend on them. A user can now get a full result by typing three numbers.
3. Wording can create false confidence even when the logic is right. My risk test showed the filter correctly excluded dairy and shellfish, but the chips said "Dairy-free " for delivery meals, a guarantee the prototype can't make. I changed them to "No dairy listed" and added "Confirm allergens with the restaurant" on delivery meals, then reran the same test.

What the evidence supports. The flow is understandable and fast: all five checkpoint tests passed (one after a fix), the decision takes seconds, and the result answers the "does this fit my time and energy?" question peers raised. What remains uncertain. Because the AI is simulated, the tests are evidence about the *user experience and example outputs*, not about model performance. They do not show that a live model would choose nutritionally sound meals, explain them accurately, or behave consistently, and they do not show that real users trust the pick or read the allergen warnings.

## 7. Limitations and next priorities

Supported use. A demonstration of the decision flow with self-entered or sample metrics, for a single user, in one session. Not for medical, clinical or allergy-critical decisions.

Known constraints.
- Recommendations and explanations are simulated from a ~24-meal hand-built library.
- Ingredient and allergen tags are hand-assigned and not expert-validated. Hidden ingredients aren't captured.
- Strict combinations leave few options (vegan + gluten-free + meal prep returned three meals).
- Reject reasons are collected but don't yet change the next pick.
- Time estimates are fixed guesses, not real recipe or delivery data.
- The meal library reflects a narrow, mostly US-style menu.

Most valuable next step. Connect a live LLM to choose and explain the meal inside the rule-based filters, then run 2–3 sessions with target users to see whether they accept the pick and actually read the allergen notes, and test the model's output consistency with repeated runs.
