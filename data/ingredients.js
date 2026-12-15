export const MILK_OPTIONS = [
  { id: 'whole_milk', name: { da: 'Sødmælk', en: 'Whole Milk' }, machineMilkType: 'Dairy' },
  { id: 'semi_milk', name: { da: 'Letmælk', en: 'Semi-Skimmed Milk' }, machineMilkType: 'Dairy' },
  { id: 'skim_milk', name: { da: 'Skummetmælk', en: 'Skim Milk' }, machineMilkType: 'Dairy' },
  { id: 'oat_milk', name: { da: 'Havredrik (Barista)', en: 'Oat Milk (Barista)' }, machineMilkType: 'Plant-Based' },
  { id: 'almond_milk', name: { da: 'Mandeldrik', en: 'Almond Milk' }, machineMilkType: 'Plant-Based' },
  { id: 'soy_milk', name: { da: 'Sojadrik', en: 'Soy Milk' }, machineMilkType: 'Plant-Based' }
];

export const INGREDIENT_GROUPS = [
  { id: 'coffee', title: { da: 'Kaffe & Vand', en: 'Coffee & Water' } },
  { id: 'milk', title: { da: 'Mælk & Fløde', en: 'Milk & Cream' } },
  { id: 'syrup', title: { da: 'Sirup & Sauce', en: 'Syrups & Sauces' } },
  { id: 'extras', title: { da: 'Is, Krydderi & Topping', en: 'Ice, Spices & Toppings' } }
];

export const INGREDIENTS = [
  { id: 'beans_espresso', group: 'coffee', defaultHas: true, name: { da: 'Espressobønner (Hopper A)', en: 'Espresso Beans (Hopper A)' } },
  { id: 'beans_filter', group: 'coffee', defaultHas: true, name: { da: 'Mellemristet / Decaf (Hopper B)', en: 'Medium / Decaf Beans (Hopper B)' } },
  { id: 'water_hot', group: 'coffee', defaultHas: true, name: { da: 'Varmt vand', en: 'Hot water' } },
  { id: 'water_cold', group: 'coffee', defaultHas: true, name: { da: 'Koldt vand', en: 'Cold water' } },

  { id: 'milk', group: 'milk', defaultHas: true, name: { da: 'Mælk / Plantedrik', en: 'Milk / Plant-Based' } },
  { id: 'cream', group: 'milk', defaultHas: false, name: { da: 'Piskefløde / Kaffefløde', en: 'Heavy Cream / Half & Half' } },
  { id: 'sweet_condensed', group: 'milk', defaultHas: false, name: { da: 'Sødet kondenseret mælk', en: 'Sweetened Condensed Milk' } },
  { id: 'whipped_cream', group: 'milk', defaultHas: false, name: { da: 'Flødeskum', en: 'Whipped Cream' } },

  { id: 'vanilla_syrup', group: 'syrup', defaultHas: true, name: { da: 'Vaniljesirup', en: 'Vanilla Syrup' } },
  { id: 'caramel_syrup', group: 'syrup', defaultHas: false, name: { da: 'Karamelsirup', en: 'Caramel Syrup' } },
  { id: 'caramel_sauce', group: 'syrup', defaultHas: false, name: { da: 'Karamelsauce', en: 'Caramel Sauce' } },
  { id: 'choc_sauce', group: 'syrup', defaultHas: false, name: { da: 'Chokoladesauce', en: 'Chocolate Sauce' } },
  { id: 'white_choc', group: 'syrup', defaultHas: false, name: { da: 'Hvid chokoladesauce', en: 'White Chocolate Sauce' } },
  { id: 'hazelnut_syrup', group: 'syrup', defaultHas: false, name: { da: 'Hasselnøddesirup', en: 'Hazelnut Syrup' } },
  { id: 'brown_sugar', group: 'syrup', defaultHas: true, name: { da: 'Brun farin / Rørsukker', en: 'Brown Sugar' } },
  { id: 'honey', group: 'syrup', defaultHas: true, name: { da: 'Flydende honning', en: 'Liquid Honey' } },
  { id: 'maple_syrup', group: 'syrup', defaultHas: false, name: { da: 'Ahornsirup', en: 'Maple Syrup' } },
  { id: 'pumpkin_spice', group: 'syrup', defaultHas: false, name: { da: 'Pumpkin Spice sirup/krydderi', en: 'Pumpkin Spice Syrup/Blend' } },

  { id: 'ice', group: 'extras', defaultHas: true, name: { da: 'Isterninger', en: 'Ice Cubes' } },
  { id: 'cinnamon', group: 'extras', defaultHas: true, name: { da: 'Stødt kanel', en: 'Ground Cinnamon' } },
  { id: 'cocoa_powder', group: 'extras', defaultHas: true, name: { da: 'Kakaopulver', en: 'Cocoa Powder' } },
  { id: 'matcha', group: 'extras', defaultHas: false, name: { da: 'Matcha-pulver', en: 'Matcha Powder' } },
  { id: 'tonic', group: 'extras', defaultHas: false, name: { da: 'Tonic water', en: 'Tonic Water' } },
  { id: 'orange_juice', group: 'extras', defaultHas: false, name: { da: 'Frisk appelsinjuice', en: 'Fresh Orange Juice' } },
  { id: 'vanilla_ice', group: 'extras', defaultHas: false, name: { da: 'Vaniljeis', en: 'Vanilla Ice Cream' } }
];

export const DEFAULT_PANTRY = INGREDIENTS.filter((i) => i.defaultHas).map((i) => i.id);
