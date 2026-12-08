import { goals, menu, nutrients, nutritionChecks, totalNutrition } from './nutrition.mjs';

const goalPicker = document.querySelector('#goals');
const menuPicker = document.querySelector('#menu');
const target = document.querySelector('#target');
const results = document.querySelector('#results');
const categories = Object.keys(menu);
const icons = ['🥪', '🍎', '🥤'];
const format = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 });

const selectedGoal = () => goalPicker.querySelector('input:checked').value;
let targets = {};

goalPicker.insertAdjacentHTML('beforeend', Object.entries(goals).map(([key, goal]) =>
  `<label class="goal"><input type="radio" name="goal" value="${key}" ${key === 'balance' ? 'checked' : ''}><span>${goal.label}</span></label>`,
).join(''));

menuPicker.innerHTML = categories.map((category, index) => `
  <div class="meal-item">
    <div class="meal-row">
      <span class="food-icon" aria-hidden="true">${icons[index]}</span>
      <div class="picker">
        <label for="meal-${index}">${category}</label>
        <select id="meal-${index}">
          ${menu[category].map((food, foodIndex) => `<option value="${foodIndex}">${food.name}</option>`).join('')}
          <option value="custom">Custom item</option>
          <option value="none">No ${category.toLowerCase()}</option>
        </select>
        <a class="product-source" target="_blank" rel="noopener" hidden>View Tesco nutrition label</a>
      </div>
    </div>
    <fieldset class="custom" hidden>
      <legend>${category} nutrition per pack</legend>
      <div class="custom-fields">
        ${nutrients.map(([key, label, unit]) => `
          <label>${label} (${unit})
            <input type="number" min="0" max="9999" step="any" inputmode="decimal" required data-nutrient="${key}">
          </label>
        `).join('')}
      </div>
    </fieldset>
  </div>
`).join('');

const rows = [...menuPicker.querySelectorAll('.meal-item')];

function readMeal() {
  const foods = [];
  for (const [index, row] of rows.entries()) {
    const choice = row.querySelector('select').value;
    const custom = row.querySelector('.custom');
    custom.hidden = choice !== 'custom';
    custom.disabled = custom.hidden;
    const source = row.querySelector('.product-source');
    const preset = menu[categories[index]][Number(choice)];
    source.hidden = !preset;
    if (preset) {
      source.href = preset.source;
      source.setAttribute('aria-label', `View Tesco nutrition label for ${preset.name}`);
    } else {
      source.removeAttribute('href');
    }
    if (choice === 'none') continue;
    if (preset) {
      foods.push(preset);
      continue;
    }
    const inputs = [...custom.querySelectorAll('input')];
    if (inputs.some(input => !input.validity.valid)) {
      foods.push(null);
      continue;
    }
    foods.push(Object.fromEntries(inputs.map(input => [input.dataset.nutrient, input.valueAsNumber])));
  }
  return foods;
}

function update() {
  const foods = readMeal();
  if (!foods.length || foods.includes(null)) {
    results.innerHTML = `<p class="empty">${foods.length
      ? 'Enter all nutrition values for each custom item. Use zero where the label shows 0.'
      : 'Choose at least one item to see your meal totals.'}</p>`;
    return;
  }

  const total = totalNutrition(foods);
  const checks = nutritionChecks(total);
  const goal = goals[selectedGoal()];
  const validTarget = target.validity.valid;
  const delta = total.calories - target.valueAsNumber;
  const targetText = validTarget
    ? (Math.abs(delta) < 0.005
      ? 'At your meal target'
      : `${format.format(Math.abs(delta))} kcal ${delta < 0 ? 'below' : 'above'} your meal target`)
    : 'Enter a meal target from 1 to 9,999 kcal.';
  const progress = validTarget ? Math.min(100, total.calories / target.valueAsNumber * 100) : 0;

  results.innerHTML = `
    <div class="energy">
      <div class="energy-label">Total energy</div>
      <div class="energy-value">${format.format(total.calories)} <span>kcal</span></div>
      <div class="track" aria-hidden="true"><div style="width:${progress}%"></div></div>
      <p>${targetText}</p>
    </div>
    <dl class="macros">${nutrients.slice(1, 5).map(([key, label, unit]) =>
      `<div><dt>${label}</dt><dd>${format.format(total[key])} <small>${unit}</small></dd></div>`,
    ).join('')}</dl>
    <div class="check-section">
      <div class="section-heading"><h3>Nutrition check</h3><span class="pill">${checks.filter(check => check.met).length} of 4 benchmarks met</span></div>
      <ul class="checks">${checks.map(check =>
        `<li><span class="check-label"><span class="status ${check.met ? 'met' : 'unmet'}" aria-label="${check.met ? 'Benchmark met' : 'Benchmark missed'}">${check.met ? '✓' : '–'}</span>${check.label}</span><span>${check.guide}</span></li>`,
      ).join('')}</ul>
      <p class="note">Saturates ${format.format(total.saturates)} g · Salt ${format.format(total.salt)} g · Total sugars ${format.format(total.sugars)} g</p>
      <p class="note">These example benchmarks cover four nutrients. Overall nutrition depends on what you eat across the day.</p>
    </div>
    <div class="tip"><h3>${goal.label}</h3><p>${goal.tip}</p></div>
  `;
}

function reset() {
  targets = {};
  goalPicker.querySelector('[value="balance"]').checked = true;
  target.value = goals.balance.target;
  for (const row of rows) {
    row.querySelector('select').selectedIndex = 0;
    for (const input of row.querySelectorAll('input')) input.value = '';
  }
  update();
}

goalPicker.addEventListener('change', () => {
  const goal = selectedGoal();
  target.value = targets[goal] ?? goals[goal].target;
  update();
});
target.addEventListener('input', () => {
  if (target.validity.valid) targets[selectedGoal()] = target.valueAsNumber;
  update();
});
menuPicker.addEventListener('input', update);
document.querySelector('#reset').addEventListener('click', reset);
reset();
