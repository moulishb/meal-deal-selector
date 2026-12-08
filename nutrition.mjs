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

const item = (name, productId, values) => ({
  name,
  source: `https://www.tesco.com/groceries/en-GB/products/${productId}`,
  ...Object.fromEntries(nutrients.map(([key], index) => [key, values[index]])),
});

export const menu = {
  Main: [
    item('Tesco Chicken Bacon & Lettuce Sandwich', 253524684, [421, 28.7, 45, 13.3, 3, 3.6, 1.47, 3]),
    item('Tesco Egg & Cress Sandwich', 257328680, [354, 16.9, 46.4, 10.4, 3.1, 2.5, 1.49, 2.2]),
    item('Tesco Chicken Bacon & Stuffing Sandwich', 278100024, [447, 27.1, 50.3, 14.3, 4.2, 3.2, 1.65, 3.8]),
  ],
  Snack: [
    item('Propercorn Sweet & Salty Popcorn 30g', 274110433, [139, 2.3, 17, 6.1, 3.8, 0.5, 0.2, 3.4]),
    item('Skips Prawn Cocktail Grab Bag 35g', 311211511, [189, 1.8, 20, 11, 0.5, 1, 0.77, 2.3]),
  ],
  Drink: [
    item('Evian Still Water 500ml', 252168830, [0, 0, 0, 0, 0, 0, 0, 0]),
    item('Diet Coke 500ml', 258458339, [2, 0, 0, 0, 0, 0, 0, 0]),
    item('Innocent Mango & Passion Fruit Smoothie 250ml', 253845275, [127.5, 0, 30, 0, 3, 0, 0, 25]),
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
