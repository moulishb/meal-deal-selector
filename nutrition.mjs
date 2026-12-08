export const nutrients = [
  ['calories', 'Calories', 'kcal'],
  ['protein', 'Protein', 'g'],
  ['carbs', 'Carbs', 'g'],
  ['fat', 'Fat', 'g'],
  ['fibre', 'Fibre', 'g'],
  ['saturates', 'Saturates', 'g'],
  ['salt', 'Salt', 'g'],
  ['sugars', 'Total sugars', 'g'],
];

const item = (name, values) => ({
  name,
  ...Object.fromEntries(nutrients.map(([key], index) => [key, values[index]])),
});

export const menu = {
  Main: [
    item('Chicken & avocado sandwich', [445, 26, 45, 17, 6, 3, 1.45, 5]),
    item('Falafel & hummus wrap', [480, 15, 61, 19, 9, 2.8, 1.3, 6]),
    item('Tuna salad bowl', [310, 27, 27, 10, 5, 2, 1.2, 4]),
    item('Cheddar & tomato baguette', [545, 22, 65, 22, 4, 11, 2.1, 6]),
  ],
  Snack: [
    item('Apple slices', [65, 0.3, 16, 0.2, 2.8, 0, 0, 13]),
    item('Sea salt crisps', [155, 2, 16, 9, 1.2, 0.8, 0.4, 0.5]),
    item('Greek yoghurt', [120, 13, 8, 4, 0, 2.5, 0.15, 7]),
    item('Mixed nuts', [195, 6, 5, 17, 2.5, 2, 0.05, 1.5]),
  ],
  Drink: [
    item('Sparkling water', [0, 0, 0, 0, 0, 0, 0, 0]),
    item('Orange juice', [110, 1, 25, 0, 0.3, 0, 0, 22]),
    item('Chocolate milk', [210, 12, 30, 5, 0.5, 3, 0.3, 26]),
    item('Unsweetened iced tea', [5, 0, 1, 0, 0, 0, 0.02, 0]),
  ],
};

export const goals = {
  balance: { label: 'Balanced eating', target: 600, tip: 'Look for a mix of protein, fibre and foods you enjoy. Fruit, vegetables and wholegrains can help add variety.' },
  gain: { label: 'Gain weight', target: 750, tip: 'If you want more energy from this meal, try adding nuts, yoghurt or milk. Your overall intake across the day matters for gradual weight gain.' },
  loss: { label: 'Lose weight', target: 500, tip: 'If you want fewer calories from this meal, try water or unsweetened tea and keep a source of protein and fibre to help make it satisfying.' },
};

export function totalNutrition(items) {
  return Object.fromEntries(nutrients.map(([key]) => [
    key, items.reduce((sum, food) => sum + food[key], 0),
  ]));
}

export function nutritionChecks(totals) {
  return [
    { label: 'Protein', met: totals.protein >= 20, guide: 'At least 20 g' },
    { label: 'Fibre', met: totals.fibre >= 8, guide: 'At least 8 g' },
    { label: 'Saturates', met: totals.saturates <= 7, guide: 'Up to 7 g' },
    { label: 'Salt', met: totals.salt <= 2, guide: 'Up to 2 g' },
  ];
}
