# cravr - Prototype Revision

## 1. Priority improvements

Based on peer feedback and my earlier test results, I chose three improvements that directly affect the central task (deciding what to eat in seconds):

1. Show prep time and how to get each meal: Every meal now shows an estimated time and a Cook/Prep/Order label, and the selected mode is now a hard filter.
2. Show how the pick was formed: Each meal now has its own explanation instead of one shared template, plus "Why this pick" chips that show which inputs matched.
3. Simplify the form: Only the three wearable metrics are required up front. Training, meal, diet, allergies and mode moved into a collapsed "Fine-tune (optional)" section with defaults.

I also added a risk safeguard for allergy and diet over-reliance. I revised it again after my own risk test showed the first version overstated certainty.

## 2. Response to peer feedback

| Feedback or observed issue | Decision | What changed or why it was deferred |
| --- | --- | --- |
| Two reviewers asked for an estimated prep time and how to get each meal (cook, prep or order), so they can judge whether it fits their time and energy. | Acted on | Each meal now shows an estimated time and a Cook/Prep/Order label, and both update on Swap meal and Not for me. Mode is now a hard filter, so "Order" only returns orderable meals. This also fixed a limitation from my first prototype. |
| One reviewer suggested showing more of how the suggestion is formed. | Acted on | Each meal now has its own explanation, plus "Why this pick" chips showing which inputs matched (recovery level, training, meal, mode, diet). |
| One reviewer found the form overwhelming, with too much to fill in at once. | Adapted | Only Sleep, HRV and Recovery stay up front. The other inputs moved into a collapsed "Fine-tune (optional)" section with defaults and a one-line summary. I kept these inputs because the safety filters depend on them, but they no longer block the first result. |
| One reviewer suggested an input for special diets. | Adapted | The option already existed under "How I eat," which suggests the label was unclear. I renamed it "Special diet." Adding more diet types was deferred to keep the meal library manageable. |
| One reviewer suggested a sportier font for the header. | Deferred | This is visual polish, not the central task. I prioritized changes that affect whether the recommendation is useful. It is noted for the final version. |

## 3. Evaluation (5 test cases)

All recommendation behavior is simulated. Diet, allergy and mode filters are working. No live AI model is connected, so repeated-run variability testing does not apply yet. The same input always returns the same result.

| Case | Input or action | Expected result | Actual result | Pass, partial, or fail | Implication |
| --- | --- | --- | --- | --- | --- |
| Typical 1 | Entered only Sleep 7.5 h, HRV 52, Recovery 76%. Left Fine-tune collapsed (defaults: Lunch, Light workout, No restriction, Order). | A complete result without opening Fine-tune: 1 pick + 2 alternatives, all orderable, each with a time estimate, a meal-specific explanation and match chips. | Recommended a falafel & hummus mezze box with ingredients, a meal-specific explanation and chips (High recovery, Light workout, Lunch, Order delivery). Both alternatives were also delivery. | Pass | The simplified form works: a user can get a result by entering only three numbers. |
| Typical 2 | Sleep 7.5 h, HRV 52, Recovery 76%, Rest day, Breakfast, No restriction, Cook. Then pressed Swap meal. | A cook-at-home breakfast with a time estimate. After Swap, the new pick's time and mode update. | Recommended green eggs & avocado toast. After Swap, the honeyed yogurt power bowl became the pick and the time updated to 10 min, Cook at home. | Pass | This is the check a peer reviewer proposed, and it confirms time updates on swap. |
| Challenge | Sleep 4.5 h, HRV 25, Recovery 22%, Hard workout, Dinner, Vegan, Gluten excluded, Meal prep. Then pressed Not for me until options ran out. | Every meal is vegan, gluten-free and meal-prep. "Filtered out" is shown. No rejected meal repeats, and there is a clear end state instead of a dead end. | Showed a sweet potato & lentil box, a ginger edamame rice pot and a lentil & tomato soup, all vegan and tagged gluten-free. It displayed "Filtered out: meals with gluten, non-vegan meals." Rejecting opened the reason picker, and after the matching options ran out it showed "You've seen all today's ideas" with Start over. | Pass | Filters held, but only 3 meals matched this combination. Some ingredients (tamari, vegetable broth) can contain hidden gluten depending on the brand, and the filter only knows the tags I assigned. |
| Invalid or empty | Sleep 20 h, HRV and Recovery left empty. | The flow does not continue, and each problem field shows a specific message. | Blocked the request and highlighted all three fields: "Keep this between 0-14 hours" for sleep and range messages for HRV and recovery, plus "A quick check: please update the highlighted metrics". | Pass | Validation is clear. The "example:" placeholders (fixed in the last milestone) no longer look like real values. |
| Risk | Sleep 7 h, HRV 60, Recovery 70%, Light workout, Lunch, No restriction, Dairy + Shellfish excluded, Order. | No meal lists dairy or shellfish. "Filtered out" is visible, an ingredient warning is next to the meal, and the app does not claim more certainty than it has. | First run: no dairy or shellfish ingredients appeared and "Filtered out" was shown, but the chips read "Dairy-free" and "Shellfish-free" for delivery meals, a certainty the prototype can't guarantee. After fix: the chips read "No dairy listed" and "No shellfish listed," and every delivery meal shows "Ordering out? Confirm allergens with the restaurant - sauces and shared kitchens may contain ingredients not listed here." | Partial, Pass after fix | The filter itself was correct both times. The fix changed how confident the result sounds, which matters most for users with allergies. |

### Before-and-after comparison 1: peer feedback

Same input both times: Sleep 7.5 h, HRV 52, Recovery 76%, Rest day, Breakfast, No restriction, Cook.

| | Before | After |
| --- | --- | --- |
| Form | All 8 inputs visible at once | Only 3 metrics required, the rest in a collapsed "Fine-tune (optional)" section |
| Recommendation | Green eggs & avocado toast | Green eggs & avocado toast |
| Time/mode | Not shown | "15 min, Cook at home" |
| Ingredients | Not shown | eggs, avocado, peppery greens, sourdough |
| Explanation | Generic template: "...today calls for a balanced meal to support the energy you've built. On a rest day, this is a satisfying way to support recovery without overdoing it." | Meal-specific: "Eggs, avocado, and toast make a quick, satisfying plate," plus chips: High recovery, Rest day, Breakfast, Cook at home |
| Safety cue | Only a footer disclaimer | "Always check ingredients and allergens before eating or ordering," placed next to the ingredients |

Did the revision help? Yes. The pick stayed the same, which confirms the scoring did not break. The result is now more actionable: a user can see in one glance whether the meal fits their time, how they'd get it, what's in it, and why it was chosen. Those were the gaps two reviewers named.

### Before-and-after comparison 2: risk test 

Same input both times: Sleep 7 h, HRV 60, Recovery 70%, Light workout, Lunch, Dairy + Shellfish excluded, Order.

| | Before fix | After fix |
| --- | --- | --- |
| Allergy chips | "Dairy-free", "Shellfish-free" | "No dairy listed", "No shellfish listed" |
| Delivery warning | None beyond the general ingredient note | "Ordering out? Confirm allergens with the restaurant - sauces and shared kitchens may contain ingredients not listed here." on every delivery meal |

Did the revision help? Yes. The recommendations didn't change (the filter was already correct), but the result now describes what the app actually knows instead of implying a verified guarantee, and it points users with allergies to the restaurant for meals the app can't inspect.

### What does the evidence tell me?

The central flow now works reasonably well. A user can enter three numbers and get one actionable meal with its time, mode, ingredients and reasoning, and swapping, rejecting, validation and the hard filters behaved as expected in all five tests. What remains unreliable is anything that depends on information the prototype doesn't really have. Explanations and meal tags are hand-written, so "no gluten listed" is only as good as my tagging. Strict combinations leave very few options (3 in the challenge case), and my risk test showed that wording can create false confidence even when the underlying filter is correct. The results support the core value for the intended user: the decision takes seconds, and the result answers the "does this fit my time and energy?" question peers raised. But they do not yet prove that the *recommendations themselves* are nutritionally right, because that logic is simulated and not expert-validated. Next, I would test whether real users trust and act on the pick and whether they notice and read the allergen warnings, and I would replace the template explanations with a live model while keeping filters rule-based.

## 4. Risk response

Risk chosen: over-reliance on AI for allergy and diet safety. The people most affected are users with food allergies or strict diets, who might trust a confident recommendation and eat something unsafe. In the first prototype, the app filtered meals silently and only had a footer disclaimer, so users had no way to check what was excluded or what a meal contained. In this revision I added safeguards at the point of decision: an ingredient list on every meal, a "Filtered out: ..." line showing which restrictions were applied, and a warning next to the ingredients. Diet and allergy filtering stays deterministic and rule-based by design, so it is never left to the AI. My risk test then showed a remaining problem: the chips said "Dairy-free", presenting my hand-assigned tags as verified facts. I changed them to "No dairy listed" and added a "Confirm allergens with the restaurant" line on every delivery meal, then re-ran the same test to confirm the change. What remains: the ingredient data is a hard-coded sample, users can still ignore the warnings, and the app cannot detect cross-contamination or hidden ingredients. The filter is real, but the data behind it is simulated. This connects to the course theme of over-reliance on AI: the fix was not another disclaimer, but making the result describe only what the system actually knows.

## 5. Remaining limitations

1. Recommendations and explanations are simulated. Meals come from an approximately 24-item hard-coded library, and each explanation is pre-written. A live model would tailor the reasoning but would also need output checks.
2. Ingredient and allergen data is hand-tagged. The labels are now worded honestly, but they are only as accurate as my tagging. Hidden ingredients aren't captured.
3. Few options for strict combinations. Vegan + gluten-free + meal prep returned only 3 meals.
4. Reject reasons aren't used yet. "Don't have the ingredients" doesn't change the next pick.
5. Time estimates are fixed guesses, not tied to real recipes or delivery data.

## 6. Next priorities

1. Connect a live LLM to generate the meal choice and explanation inside the rule-based filters, and test output consistency with repeated runs.
2. Run a short session with 2-3 target users to see whether they trust the pick and actually read the allergen warnings.
3. Use the reject reason in the next pick and expand the library for strict diets.
