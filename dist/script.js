const meals = [
  {
    id: 'salmon-rice-bowl', name: 'Ginger salmon & rice bowl',
    description: 'Flaky salmon, warm jasmine rice, cucumber ribbons, and a bright ginger-lime dressing.',
    recovery: ['low', 'medium', 'high'], training: ['hard', 'endurance', 'light'], mealType: ['lunch', 'post-workout', 'dinner'], mode: 'cook', time: 25,
    ingredients: ['salmon', 'jasmine rice', 'cucumber', 'ginger', 'lime'], why: 'Salmon adds satisfying protein while rice makes this a simple refuel.',
    diets: [], allergens: ['fish'], macro: 'Carb-forward · quality protein'
  },
  {
    id: 'chicken-grain-bowl', name: 'Lemon chicken grain bowl',
    description: 'Herby chicken, quinoa, roasted greens, and lemony tahini for a filling, balanced plate.',
    recovery: ['low', 'medium', 'high'], training: ['hard', 'endurance', 'light'], mealType: ['lunch', 'post-workout', 'dinner'], mode: 'prep', time: 25,
    ingredients: ['chicken', 'quinoa', 'roasted greens', 'tahini', 'lemon'], why: 'Quinoa and chicken bring grains and lean protein together in one balanced bowl.',
    diets: [], allergens: ['sesame'], macro: 'Balanced carbs · lean protein'
  },
  {
    id: 'tofu-noodle-bowl', name: 'Sesame tofu noodle bowl',
    description: 'Crisp-edged tofu with rice noodles, crunchy vegetables, and a savory sesame-ginger sauce.',
    recovery: ['low', 'medium', 'high'], training: ['hard', 'endurance', 'light'], mealType: ['lunch', 'post-workout', 'dinner'], mode: 'cook', time: 25,
    ingredients: ['tofu', 'rice noodles', 'cabbage', 'ginger', 'sesame', 'soy sauce'], why: 'Rice noodles digest easily and tofu adds protein without feeling heavy.',
    diets: ['vegetarian', 'vegan'], allergens: ['soy', 'sesame'], macro: 'Carb-forward · plant protein'
  },
  {
    id: 'overnight-oats', name: 'Berry overnight oats',
    description: 'Rolled oats, berries, chia, and creamy yogurt—ready in the fridge when you are.',
    recovery: ['low', 'medium', 'high'], training: ['rest', 'light', 'hard', 'endurance'], mealType: ['breakfast'], mode: 'prep', time: 10,
    ingredients: ['rolled oats', 'berries', 'chia', 'yogurt'], why: 'Oats and berries make an easy, fiber-rich breakfast you can prepare ahead.',
    diets: ['vegetarian'], allergens: ['dairy', 'gluten'], macro: 'Steady carbs · fiber'
  },
  {
    id: 'chickpea-curry', name: 'Golden chickpea curry',
    description: 'Comforting coconut chickpeas with basmati rice, spinach, and a squeeze of lime.',
    recovery: ['low', 'medium'], training: ['rest', 'light', 'hard'], mealType: ['lunch', 'dinner'], mode: 'cook', time: 35,
    ingredients: ['chickpeas', 'coconut milk', 'basmati rice', 'spinach', 'lime'], why: 'Chickpeas and rice make a comforting combination of plant protein and carbs.',
    diets: ['vegetarian', 'vegan'], allergens: [], macro: 'Carb-forward · plant protein'
  },
  {
    id: 'egg-toast', name: 'Green eggs & avocado toast',
    description: 'Soft eggs, smashed avocado, and peppery greens on golden sourdough toast.',
    recovery: ['medium', 'high'], training: ['rest', 'light', 'hard'], mealType: ['breakfast', 'lunch'], mode: 'cook', time: 15,
    ingredients: ['eggs', 'avocado', 'peppery greens', 'sourdough'], why: 'Eggs, avocado, and toast make a quick, satisfying plate.',
    diets: ['vegetarian'], allergens: ['eggs', 'gluten'], macro: 'Balanced carbs · satisfying protein'
  },
  {
    id: 'delivery-burrito', name: 'Build-your-own burrito bowl',
    description: 'Brown rice, grilled chicken, black beans, pico, and fresh greens from a nearby kitchen.',
    recovery: ['low', 'medium', 'high'], training: ['hard', 'endurance'], mealType: ['lunch', 'post-workout', 'dinner'], mode: 'order', time: 30,
    ingredients: ['brown rice', 'chicken', 'black beans', 'pico de gallo', 'greens'], why: 'Rice and beans bring hearty carbs alongside grilled chicken.',
    diets: [], allergens: [], macro: 'Higher carb · high protein'
  },
  {
    id: 'lentil-soup', name: 'Cozy lentil & tomato soup',
    description: 'A hearty bowl of red lentils, tomato, and warming spices with a simple herb finish.',
    recovery: ['low', 'medium'], training: ['rest', 'light'], mealType: ['lunch', 'dinner'], mode: 'prep', time: 25,
    ingredients: ['red lentils', 'tomato', 'vegetable broth', 'warming spices', 'herbs'], why: 'Lentils make this ready-to-heat soup hearty and rich in plant protein.',
    diets: ['vegetarian', 'vegan'], allergens: [], macro: 'Fiber-rich · plant protein'
  },
  {
    id: 'greek-yogurt-bowl', name: 'Honeyed yogurt power bowl',
    description: 'Thick Greek yogurt, berries, pumpkin seeds, and a little honey for an easy start.',
    recovery: ['medium', 'high'], training: ['rest', 'light', 'hard', 'endurance'], mealType: ['breakfast', 'post-workout'], mode: 'cook', time: 10,
    ingredients: ['Greek yogurt', 'berries', 'pumpkin seeds', 'honey'], why: 'Greek yogurt and fruit make a quick bowl with protein and easy carbs.',
    diets: ['vegetarian'], allergens: ['dairy'], macro: 'Quick protein · easy carbs'
  },
  {
    id: 'shrimp-rice-box', name: 'Chili-lime shrimp rice box',
    description: 'Tender shrimp, fluffy rice, crunchy slaw, and a zingy lime dressing. Ready in a flash.',
    recovery: ['low', 'medium', 'high'], training: ['hard', 'endurance'], mealType: ['lunch', 'post-workout', 'dinner'], mode: 'prep', time: 15,
    ingredients: ['shrimp', 'rice', 'crunchy slaw', 'lime'], why: 'Shrimp and rice make a quick combination of lean protein and carbs.',
    diets: [], allergens: ['shellfish'], macro: 'Lean protein · replenishing carbs'
  },
  {
    id: 'avocado-quinoa', name: 'Roasted veggie quinoa plate',
    description: 'Roasty seasonal vegetables, warm quinoa, avocado, and a tangy green dressing.',
    recovery: ['low', 'medium', 'high'], training: ['rest', 'light', 'hard', 'endurance'], mealType: ['lunch', 'dinner'], mode: 'cook', time: 30,
    ingredients: ['quinoa', 'seasonal vegetables', 'avocado', 'green herbs'], why: 'Quinoa, vegetables, and avocado make a colorful, plant-powered plate.',
    diets: ['vegetarian', 'vegan'], allergens: [], macro: 'Balanced carbs · plant-powered'
  },
  {
    id: 'oat-smoothie', name: 'Banana oat recovery smoothie',
    description: 'Banana, oats, milk, and almond butter blended into a cool, easy post-session snack.',
    recovery: ['low', 'medium', 'high'], training: ['hard', 'endurance'], mealType: ['breakfast', 'post-workout'], mode: 'cook', time: 10,
    ingredients: ['banana', 'oats', 'milk', 'almond butter'], why: 'Banana and oats blend into easy carbs with a creamy texture.',
    diets: ['vegetarian'], allergens: ['dairy', 'tree nuts', 'gluten'], macro: 'Quick carbs · protein boost'
  },
  {
    id: 'delivery-falafel', name: 'Falafel & hummus mezze box',
    description: 'Crispy falafel, hummus, crisp vegetables, and warm pita from a neighborhood favorite.',
    recovery: ['low', 'medium', 'high'], training: ['rest', 'light', 'hard', 'endurance'], mealType: ['lunch', 'dinner'], mode: 'order', time: 30,
    ingredients: ['falafel', 'hummus', 'cucumber', 'tomato', 'pita'], why: 'Chickpea falafel and hummus make a filling plant-based meal.',
    diets: ['vegetarian', 'vegan'], allergens: ['sesame', 'gluten'], macro: 'Fiber-rich · steady carbs'
  },
  {
    id: 'turkey-sandwich', name: 'Turkey crunch sandwich',
    description: 'Roast turkey, crisp greens, tomato, and mustard on hearty multigrain bread.',
    recovery: ['medium', 'high'], training: ['light', 'hard', 'endurance'], mealType: ['lunch', 'post-workout'], mode: 'prep', time: 10,
    ingredients: ['roast turkey', 'crisp greens', 'tomato', 'multigrain bread', 'mustard'], why: 'Turkey and multigrain bread make a convenient, balanced sandwich.',
    diets: [], allergens: ['gluten'], macro: 'Balanced carbs · lean protein'
  },
  {
    id: 'sushi-order', name: 'Salmon avocado sushi set',
    description: 'A fresh salmon and avocado roll set with rice, cucumber, and pickled ginger.',
    recovery: ['medium', 'high'], training: ['light', 'hard', 'endurance'], mealType: ['lunch', 'dinner', 'post-workout'], mode: 'order', time: 35,
    ingredients: ['salmon', 'rice', 'avocado', 'cucumber', 'pickled ginger'], why: 'Rice and salmon make a fresh meal with easy carbs and protein.',
    diets: [], allergens: ['fish', 'soy'], macro: 'Easy carbs · quality protein'
  },
  {
    id: 'chia-berry-pot', name: 'Berry chia breakfast pot',
    description: 'Chia, oats, oat milk, and fresh strawberries, ready to grab from the fridge.',
    recovery: ['low', 'medium', 'high'], training: ['rest', 'light', 'hard', 'endurance'], mealType: ['breakfast'], mode: 'prep', time: 10,
    ingredients: ['chia', 'oats', 'oat milk', 'strawberries', 'maple'], why: 'Chia and oats make a make-ahead breakfast with a little staying power.',
    diets: ['vegetarian', 'vegan'], allergens: ['gluten'], macro: 'Steady carbs · plant-based'
  },
  {
    id: 'sweet-potato-lentil-box', name: 'Sweet potato & lentil box',
    description: 'Roasted sweet potato, lentils, quinoa, and greens in a ready-to-eat meal-prep box.',
    recovery: ['low', 'medium', 'high'], training: ['rest', 'light', 'hard', 'endurance'], mealType: ['lunch', 'dinner'], mode: 'prep', time: 35,
    ingredients: ['sweet potato', 'lentils', 'quinoa', 'kale'], why: 'Lentils, quinoa, and sweet potato make this a hearty plant-based box.',
    diets: ['vegetarian', 'vegan'], allergens: [], macro: 'Fiber-rich · steady carbs'
  },
  {
    id: 'edamame-rice-pot', name: 'Ginger edamame rice pot',
    description: 'Brown rice, edamame, bok choy, and ginger-tamari dressing for a quick meal-prep bowl.',
    recovery: ['low', 'medium', 'high'], training: ['light', 'hard', 'endurance'], mealType: ['lunch', 'post-workout', 'dinner'], mode: 'prep', time: 20,
    ingredients: ['brown rice', 'edamame', 'bok choy', 'ginger', 'tamari'], why: 'Edamame adds plant protein to a prep-friendly bowl of brown rice.',
    diets: ['vegetarian', 'vegan'], allergens: ['soy'], macro: 'Balanced carbs · plant protein'
  },
  {
    id: 'tofu-grain-delivery', name: 'Sesame tofu grain bowl',
    description: 'Brown rice, tofu, broccoli, and carrots with a savory sesame-soy dressing.',
    recovery: ['low', 'medium', 'high'], training: ['light', 'hard', 'endurance'], mealType: ['lunch', 'post-workout', 'dinner'], mode: 'order', time: 30,
    ingredients: ['tofu', 'brown rice', 'broccoli', 'carrot', 'sesame-soy dressing'], why: 'Tofu and rice make a satisfying plant-protein bowl with hearty carbs.',
    diets: ['vegetarian', 'vegan'], allergens: ['soy', 'sesame'], macro: 'Balanced carbs · plant protein'
  },
  {
    id: 'coconut-chickpea-delivery', name: 'Coconut chickpea curry bowl',
    description: 'Chickpeas, coconut rice, and spinach in a fragrant curry from a nearby kitchen.',
    recovery: ['low', 'medium'], training: ['rest', 'light', 'hard', 'endurance'], mealType: ['lunch', 'dinner'], mode: 'order', time: 30,
    ingredients: ['chickpeas', 'coconut rice', 'spinach', 'curry spices', 'lime'], why: 'Chickpeas and rice bring plant protein and carbs in a cozy curry bowl.',
    diets: ['vegetarian', 'vegan'], allergens: [], macro: 'Carb-forward · plant protein'
  },
  {
    id: 'black-bean-potato-hash', name: 'Black bean & potato hash',
    description: 'Crispy potatoes, black beans, bell peppers, and avocado with a fresh salsa finish.',
    recovery: ['low', 'medium', 'high'], training: ['rest', 'light', 'hard', 'endurance'], mealType: ['breakfast', 'lunch'], mode: 'cook', time: 25,
    ingredients: ['potatoes', 'black beans', 'bell pepper', 'avocado', 'salsa'], why: 'Potatoes and black beans make a filling, savory mix of carbs and plant protein.',
    diets: ['vegetarian', 'vegan'], allergens: [], macro: 'Steady carbs · plant protein'
  },
  {
    id: 'white-bean-skillet', name: 'Tomato & white bean skillet',
    description: 'Creamy white beans simmered with tomatoes, kale, garlic, and fresh herbs.',
    recovery: ['low', 'medium', 'high'], training: ['rest', 'light', 'hard'], mealType: ['lunch', 'dinner'], mode: 'cook', time: 25,
    ingredients: ['white beans', 'tomatoes', 'kale', 'garlic', 'fresh herbs'], why: 'White beans make this warm skillet hearty, while tomatoes and greens keep it bright.',
    diets: ['vegetarian', 'vegan'], allergens: [], macro: 'Fiber-rich · plant protein'
  },
  {
    id: 'tofu-bibimbap-delivery', name: 'Veggie tofu bibimbap',
    description: 'Rice, tofu, carrots, spinach, and gochujang from a local Korean kitchen.',
    recovery: ['low', 'medium', 'high'], training: ['light', 'hard', 'endurance'], mealType: ['lunch', 'post-workout', 'dinner'], mode: 'order', time: 35,
    ingredients: ['tofu', 'rice', 'carrot', 'spinach', 'gochujang'], why: 'Rice and tofu make a colorful bowl with carbs and plant protein.',
    diets: ['vegetarian', 'vegan'], allergens: ['soy', 'gluten'], macro: 'Balanced carbs · plant protein'
  },
  {
    id: 'egg-avocado-tacos', name: 'Egg & avocado breakfast tacos',
    description: 'Soft eggs, avocado, and bright salsa tucked into warm corn tortillas.',
    recovery: ['medium', 'high'], training: ['rest', 'light', 'hard', 'endurance'], mealType: ['breakfast', 'lunch'], mode: 'order', time: 25,
    ingredients: ['eggs', 'avocado', 'corn tortillas', 'salsa'], why: 'Eggs and avocado make these quick tacos a satisfying savory breakfast.',
    diets: ['vegetarian'], allergens: ['eggs'], macro: 'Balanced carbs · satisfying protein'
  }
];

const form = document.querySelector('#metrics-form');
const inputScreen = document.querySelector('#input-screen');
const resultScreen = document.querySelector('#result-screen');
const recommendationCard = document.querySelector('#recommendation-card');
const alternativesList = document.querySelector('#alternatives-list');
const alternativesWrap = document.querySelector('#alternatives-wrap');
const rejectPanel = document.querySelector('#reject-panel');
const acceptState = document.querySelector('#accept-state');
const resultActions = document.querySelector('#result-actions');
const fewOptions = document.querySelector('#few-options');
const allDone = document.querySelector('#all-done');
const toast = document.querySelector('#toast');
const filteredOut = document.querySelector('#filtered-out');
const preferenceSummary = document.querySelector('#preference-summary');

let rankedMeals = [];
let recommendation = null;
let alternatives = [];
let rejectedIds = new Set();
let shownIds = new Set();
let toastTimer;

const formValues = {
  sleep: document.querySelector('#sleep'),
  hrv: document.querySelector('#hrv'),
  recovery: document.querySelector('#recovery'),
  training: document.querySelector('#training'),
  meal: document.querySelector('#meal'),
  diet: document.querySelector('#diet')
};

formValues.meal.value = mealForCurrentTime();
updatePreferenceSummary();

for (const input of [formValues.training, formValues.meal, formValues.diet]) {
  input.addEventListener('change', updatePreferenceSummary);
}
for (const input of form.querySelectorAll('input[name="mode"], input[name="allergies"]')) {
  input.addEventListener('change', updatePreferenceSummary);
}

document.querySelector('#sample-button').addEventListener('click', () => {
  formValues.sleep.value = '6.5';
  formValues.hrv.value = '48';
  formValues.recovery.value = '41';
  formValues.training.value = 'hard';
  formValues.meal.value = 'post-workout';
  formValues.diet.value = 'none';
  document.querySelector('input[name="mode"][value="order"]').checked = true;
  document.querySelectorAll('input[name="allergies"]').forEach((input) => { input.checked = false; });
  clearValidation();
  document.querySelector('#form-summary').textContent = '';
  updatePreferenceSummary();
  formValues.sleep.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validateMetrics()) {
    document.querySelector('#form-summary').textContent = 'A quick check: please update the highlighted metrics.';
    const firstInvalid = form.querySelector('.field-card.has-error input');
    firstInvalid?.focus();
    return;
  }
  document.querySelector('#form-summary').textContent = '';
  generateRecommendations();
});

for (const input of Object.values(formValues).slice(0, 3)) {
  input.addEventListener('input', () => {
    validateOneMetric(input);
    document.querySelector('#form-summary').textContent = '';
  });
}

function validateMetrics() {
  return Object.values(formValues).slice(0, 3).map(validateOneMetric).every(Boolean);
}

function validateOneMetric(input) {
  const value = input.value.trim();
  const number = Number(value);
  const fieldCard = input.closest('.field-card');
  const error = document.querySelector(`#${input.id}-error`);
  let message = '';
  if (value === '' || !Number.isFinite(number)) {
    const range = input.id === 'sleep' ? '0 and 14 hours' : input.id === 'hrv' ? '10 and 200 ms' : '0 and 100';
    message = `Enter ${input.id === 'recovery' ? 'recovery' : input.id.toUpperCase()} between ${range} — you can find it in your wearable app.`;
  } else if (number < Number(input.min) || number > Number(input.max)) {
    const range = input.id === 'sleep' ? '0–14 hours' : input.id === 'hrv' ? '10–200 ms' : '0–100%';
    message = `Keep this between ${range} — check your wearable app.`;
  }
  error.textContent = message;
  fieldCard.classList.toggle('has-error', Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}

function clearValidation() {
  for (const input of Object.values(formValues).slice(0, 3)) {
    document.querySelector(`#${input.id}-error`).textContent = '';
    input.closest('.field-card').classList.remove('has-error');
    input.setAttribute('aria-invalid', 'false');
  }
}

function generateRecommendations() {
  const user = getCurrentUser();

  const survivors = meals.filter((meal) => {
    const dietAllowed = user.diet === 'none'
      || meal.diets.includes(user.diet)
      || (user.diet === 'vegetarian' && meal.diets.includes('vegan'));
    const allergenFree = [...user.allergies].every((allergen) => !meal.allergens.includes(allergen));
    return meal.mode === user.mode && dietAllowed && allergenFree;
  });

  rankedMeals = survivors
    .map((meal, index) => ({
      meal,
      score: Number(meal.recovery.includes(user.recoveryState))
        + Number(meal.training.includes(user.training))
        + Number(meal.mealType.includes(user.mealType)),
      index
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ meal }) => meal);

  recommendation = rankedMeals[0] || null;
  alternatives = rankedMeals.slice(1, 3);
  rejectedIds = new Set();
  shownIds = new Set(rankedMeals.slice(0, 3).map((meal) => meal.id));
  if (!recommendation) {
    showToast('No meals matched those filters. Try another diet or allergy selection.');
    return;
  }
  renderResults(user);
  inputScreen.hidden = true;
  resultScreen.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderResults(user) {
  recommendationCard.innerHTML = recommendationMarkup(recommendation, user, 1);
  alternativesList.innerHTML = alternatives.map((meal, index) => alternativeMarkup(meal, index + 2, user)).join('');
  const excluded = [...user.allergies].map((allergen) => `meals with ${allergen}`);
  if (user.diet === 'vegan') excluded.push('non-vegan meals');
  if (user.diet === 'vegetarian') excluded.push('non-vegetarian meals');
  filteredOut.textContent = excluded.length ? `Filtered out: ${excluded.join(' · ')}` : '';
  filteredOut.hidden = excluded.length === 0;
  alternativesWrap.hidden = alternatives.length === 0;
  fewOptions.hidden = rankedMeals.length >= 3;
  rejectPanel.hidden = true;
  acceptState.hidden = true;
  resultActions.hidden = false;
  allDone.hidden = true;
  document.querySelector('#result-title').innerHTML = user.recoveryState === 'low'
    ? 'A little fuel<br />goes a <span>long way.</span>'
    : user.recoveryState === 'high'
      ? 'You’re ready.<br />Let’s <span>feed that.</span>'
      : 'Good days start<br />with a <span>good plate.</span>';
  document.querySelector('#swap-button').disabled = alternatives.length === 0;
  document.querySelector('#reject-button').disabled = rankedMeals.filter((meal) => !rejectedIds.has(meal.id)).length < 2;
}

function recommendationMarkup(meal, user, index) {
  return `<div class="meal-topline">
      <span class="meal-label">TODAY’S PICK</span>
      <span class="meal-index">CRAVR PICK&nbsp; / &nbsp;${String(index).padStart(2, '0')}</span>
    </div>
    <h2 class="meal-title">${escapeHTML(meal.name)}</h2>
    ${mealTimeMarkup(meal)}
    <p class="meal-description">${escapeHTML(meal.description)}</p>
    ${ingredientsMarkup(meal, true, user)}
    <span class="macro-pill">${escapeHTML(meal.macro)}</span>
    <div class="why-card">
      <div class="why-icon" aria-hidden="true">✳</div>
      <div class="why-copy">
        <span class="field-label">WHY TODAY</span>
        <p>${escapeHTML(buildWhy(user, meal))}</p>
        <div class="match-section">
          <span class="field-label">WHY THIS PICK</span>
          <div class="match-chips">${matchedInputsMarkup(meal, user)}</div>
        </div>
      </div>
    </div>`;
}

function alternativeMarkup(meal, index, user) {
  return `<article class="alternative-card">
    <span class="alternative-number">0${index} &nbsp; / &nbsp; ALSO A GOOD FIT</span>
    <h3>${escapeHTML(meal.name)}</h3>
    ${mealTimeMarkup(meal)}
    <p>${escapeHTML(meal.description)}</p>
    ${ingredientsMarkup(meal, false, user)}
    <span class="macro-pill">${escapeHTML(meal.macro)}</span>
  </article>`;
}

function mealTimeMarkup(meal) {
  const estimate = meal.mode === 'order' ? '~' : '';
  return `<p class="meal-time-mode"><span aria-hidden="true">⏱</span> ${estimate}${meal.time} min · ${escapeHTML(modeLabel(meal.mode))}</p>`;
}

function ingredientsMarkup(meal, includeSafetyNote = false, user) {
  const allergyWarning = meal.mode === 'order' && user?.allergies.size
    ? '<p class="ingredient-allergy-warning">Ordering out? Confirm allergens with the restaurant — sauces and shared kitchens may contain ingredients not listed here.</p>'
    : '';
  return `<div class="ingredients-block">
    <span class="field-label">INGREDIENTS</span>
    <p>${meal.ingredients.map(escapeHTML).join(', ')}</p>
    ${allergyWarning}
    ${includeSafetyNote ? '<p class="ingredient-safety">Simulated suggestion. Always check ingredients and allergens before eating or ordering.</p>' : ''}
  </div>`;
}

function matchedInputsMarkup(meal, user) {
  const labels = [
    [meal.recovery.includes(user.recoveryState), `${capitalize(user.recoveryState)} recovery`, true],
    [meal.training.includes(user.training), trainingLabel(user.training), true],
    [meal.mealType.includes(user.mealType), mealLabel(user.mealType), true],
    [meal.mode === user.mode, modeLabel(user.mode), true]
  ];
  if (user.diet !== 'none') labels.push([true, `${capitalize(user.diet)} (as listed)`, false]);
  const allergyLabels = {
    peanuts: 'No peanuts listed',
    dairy: 'No dairy listed',
    gluten: 'No gluten listed',
    shellfish: 'No shellfish listed'
  };
  for (const allergen of user.allergies) labels.push([true, allergyLabels[allergen], false]);
  return labels
    .filter(([matches]) => matches)
    .map(([, label, showCheck = true]) => `<span class="match-chip">${escapeHTML(label)}${showCheck ? ' ✓' : ''}</span>`)
    .join('');
}

function buildWhy(user, meal) {
  return `You slept ${formatNumber(user.sleep)} h and your recovery is ${formatNumber(user.recovery)}%. ${meal.why}`;
}

function formatNumber(number) {
  return Number.isInteger(number) ? String(number) : number.toFixed(1);
}

document.querySelector('#swap-button').addEventListener('click', () => {
  if (!alternatives.length) return;
  const previous = recommendation;
  recommendation = alternatives[0];
  alternatives = [previous, ...alternatives.slice(1)].slice(0, 2);
  const user = getCurrentUser();
  recommendationCard.innerHTML = recommendationMarkup(recommendation, user, 1);
  alternativesList.innerHTML = alternatives.map((meal, index) => alternativeMarkup(meal, index + 2, user)).join('');
  document.querySelector('#reject-button').disabled = rankedMeals.filter((meal) => !rejectedIds.has(meal.id)).length < 2;
});

document.querySelector('#reject-button').addEventListener('click', () => {
  rejectPanel.hidden = false;
  document.querySelector('#close-reject').focus();
});

document.querySelector('#close-reject').addEventListener('click', () => {
  rejectPanel.hidden = true;
  document.querySelector('#reject-button').focus();
});

document.querySelectorAll('.reason-button').forEach((button) => {
  button.addEventListener('click', () => rejectCurrentRecommendation(button.dataset.reason));
});

function rejectCurrentRecommendation(reason) {
  rejectedIds.add(recommendation.id);
  const next = rankedMeals.find((meal) => !rejectedIds.has(meal.id) && !shownIds.has(meal.id));
  recommendation = next || null;
  alternatives = next
    ? rankedMeals.filter((meal) => !rejectedIds.has(meal.id) && !shownIds.has(meal.id)).slice(1, 3)
    : [];
  rejectPanel.hidden = true;
  if (!recommendation) {
    recommendationCard.innerHTML = '<div class="meal-topline"><span class="meal-label">THAT’S A WRAP</span></div><h2 class="meal-title">You’ve seen all today’s ideas.</h2><p class="meal-description">Change your preferences to get a fresh set of suggestions.</p>';
    alternativesWrap.hidden = true;
    resultActions.hidden = true;
    fewOptions.hidden = true;
    allDone.hidden = false;
    return;
  }
  const user = getCurrentUser();
  recommendationCard.innerHTML = `<div class="swap-message">Got it — here’s something different.</div>${recommendationMarkup(recommendation, user, rankedMeals.indexOf(recommendation) + 1)}`;
  alternativesList.innerHTML = alternatives.map((meal, index) => alternativeMarkup(meal, index + 2, user)).join('');
  shownIds.add(recommendation.id);
  alternatives.forEach((meal) => shownIds.add(meal.id));
  alternativesWrap.hidden = alternatives.length === 0;
  fewOptions.hidden = rankedMeals.length >= 3;
  document.querySelector('#swap-button').disabled = alternatives.length === 0;
  document.querySelector('#reject-button').disabled = rankedMeals.filter((meal) => !rejectedIds.has(meal.id)).length < 2;
  showToast(`Got it — we’ll skip that one. (${reason})`);
}

document.querySelector('#accept-button').addEventListener('click', () => {
  acceptState.hidden = false;
  resultActions.hidden = true;
  rejectPanel.hidden = true;
  acceptState.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

function startOver() {
  resultScreen.hidden = true;
  inputScreen.hidden = false;
  document.querySelector('#form-summary').textContent = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelector('#back-button').addEventListener('click', startOver);
document.querySelector('#start-over').addEventListener('click', startOver);
document.querySelector('#all-done-start').addEventListener('click', startOver);
document.querySelectorAll('[data-home]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    startOver();
  });
});

function getCurrentUser() {
  const sleep = Number(formValues.sleep.value);
  const recovery = Number(formValues.recovery.value);
  const mode = form.querySelector('input[name="mode"]:checked').value;
  return {
    sleep,
    hrv: Number(formValues.hrv.value),
    recovery,
    training: formValues.training.value,
    mealType: formValues.meal.value,
    diet: formValues.diet.value,
    mode,
    allergies: new Set([...form.querySelectorAll('input[name="allergies"]:checked')].map((input) => input.value)),
    recoveryState: recovery < 40 || sleep < 6 ? 'low' : recovery >= 70 && sleep >= 7 ? 'high' : 'medium'
  };
}

function mealForCurrentTime() {
  const hour = new Date().getHours();
  if (hour < 11) return 'breakfast';
  if (hour < 17) return 'lunch';
  return 'dinner';
}

function updatePreferenceSummary() {
  const diet = formValues.diet.value === 'none' ? 'No restriction' : capitalize(formValues.diet.value);
  const summaryMode = { cook: 'Cook', prep: 'Prep', order: 'Order' }[form.querySelector('input[name="mode"]:checked').value];
  preferenceSummary.textContent = `Using: ${mealLabel(formValues.meal.value)} · ${trainingLabel(formValues.training.value)} · ${diet} · ${summaryMode}`;
}

function mealLabel(value) {
  return {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    'post-workout': 'Post-workout',
    dinner: 'Dinner'
  }[value];
}

function trainingLabel(value) {
  return {
    rest: 'Rest day',
    light: 'Light workout',
    hard: 'Hard workout',
    endurance: 'Endurance'
  }[value];
}

function modeLabel(value) {
  return {
    cook: 'Cook at home',
    prep: 'Meal prep',
    order: 'Order delivery'
  }[value];
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}
