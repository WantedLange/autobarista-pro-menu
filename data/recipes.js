export const RECIPES = [
  {
    id: 'espresso-single',
    category: 'espresso',
    temp: 'hot',
    title: { da: 'Klassisk Espresso', en: 'Classic Espresso' },
    subtitle: { da: 'Ren, intens 9-bars ekstraktion', en: 'Pure, intense 9-bar extraction' },
    machine: {
      program: 'Espresso',
      volumeMl: 35,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '18 g bønner (auto)', en: '18 g beans (auto)' } }
    ],
    steps: [
      { timer: 0, da: 'Forvarm en lille espressokop (ca. 60 ml) og stil den under udløbet.', en: 'Pre-warm a small espresso cup (~60 ml) and place it under the spout.' },
      { timer: 30, da: 'Vælg Espresso (35 ml) på touch-displayet, Balanced strength, og tryk Start.', en: 'Select Espresso (35 ml) on the touch display, Balanced strength, and press Start.' },
      { timer: 0, da: 'Nyd straks med rig crema på toppen.', en: 'Enjoy immediately with rich crema on top.' }
    ]
  },
  {
    id: 'double-espresso',
    category: 'espresso',
    temp: 'hot',
    title: { da: 'Double Espresso (Doppio)', en: 'Double Espresso (Doppio)' },
    subtitle: { da: 'Dobbelt shot med fuld fylde', en: 'Double shot with full body' },
    machine: {
      program: 'Double Espresso',
      volumeMl: 60,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: 'Dobbelt dosis (auto)', en: 'Double dose (auto)' } }
    ],
    steps: [
      { timer: 0, da: 'Stil en forvarmet kop under udløbet.', en: 'Place a pre-warmed cup under the spout.' },
      { timer: 40, da: 'Vælg Double Espresso (60 ml) med Rich strength (eller brug BrewTwo til 2 kopper).', en: 'Select Double Espresso (60 ml) with Rich strength (or use BrewTwo for 2 cups).' },
      { timer: 0, da: 'Rør forsigtigt rundt for at blande cremaen før servering.', en: 'Give it a gentle swirl to blend the crema before serving.' }
    ]
  },
  {
    id: 'lungo',
    category: 'espresso',
    temp: 'hot',
    title: { da: 'Café Lungo', en: 'Café Lungo' },
    subtitle: { da: 'Længere espresso med blødere bitterhed', en: 'Longer espresso pull with smooth finish' },
    machine: {
      program: 'Lungo',
      volumeMl: 110,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: 'Auto-dosis', en: 'Auto dose' } }
    ],
    steps: [
      { timer: 0, da: 'Placer en mellemstor kaffekop (150+ ml) under udløbet.', en: 'Place a medium coffee cup (150+ ml) under the spout.' },
      { timer: 45, da: 'Vælg Lungo (110 ml), Balanced strength, og tryk Start.', en: 'Select Lungo (110 ml), Balanced strength, and press Start.' }
    ]
  },
  {
    id: 'americano-hot',
    category: 'espresso',
    temp: 'hot',
    title: { da: 'Varm Americano', en: 'Hot Americano' },
    subtitle: { da: 'Double Espresso forlænget med varmt vand', en: 'Double Espresso topped with hot water' },
    machine: {
      program: 'Americano',
      volumeMl: 200,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: 'Double Espresso base', en: 'Double Espresso base' } },
      { id: 'water_hot', amount: { da: '140 ml varmt vand (auto)', en: '140 ml hot water (auto)' } }
    ],
    steps: [
      { timer: 0, da: 'Stil et krus på mindst 250 ml under udløbet.', en: 'Place a mug (at least 250 ml) under the spout.' },
      { timer: 50, da: 'Vælg Americano (200 ml) og tryk Start — maskinen brygger først espresso og tilføjer derefter varmt vand.', en: 'Select Americano (200 ml) and press Start — the machine brews espresso first, then adds hot water.' }
    ]
  },
  {
    id: 'drip-classic',
    category: 'espresso',
    temp: 'hot',
    title: { da: 'Klassisk Filterkaffe', en: 'Classic Drip Coffee' },
    subtitle: { da: 'Ren, aromatisk morgenkaffe fra Hopper B', en: 'Clean, aromatic morning coffee from Hopper B' },
    machine: {
      program: 'Drip Coffee',
      volumeMl: 250,
      strength: 'Balanced',
      hopper: 'Hopper B · GrindIQ Medium',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_filter', amount: { da: 'Mellemristede bønner (auto)', en: 'Medium roast beans (auto)' } }
    ],
    steps: [
      { timer: 0, da: 'Sørg for at Hopper B er aktiv med mellemristede eller decaf-bønner.', en: 'Ensure Hopper B is active with medium roast or decaf beans.' },
      { timer: 60, da: 'Vælg Drip Coffee (250 ml) og tryk Start.', en: 'Select Drip Coffee (250 ml) and press Start.' }
    ]
  },
  {
    id: 'espresso-macchiato',
    category: 'milk',
    temp: 'hot',
    title: { da: 'Espresso Macchiato', en: 'Espresso Macchiato' },
    subtitle: { da: 'Espresso "plettet" med fløjlsblødt skum', en: 'Espresso stained with velvety microfoam' },
    machine: {
      program: 'Espresso',
      volumeMl: 35,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Fine',
      froth: { setting: 'Thick Froth', milkMl: 40 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '1 shot (35 ml)', en: '1 shot (35 ml)' } },
      { id: 'milk', amount: { da: '40 ml mælk', en: '40 ml milk' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 40 ml kold mælk i kanden og sæt FrothPerfect på Thick Froth + korrekt Milk Type.', en: 'Pour 40 ml cold milk into the jug and set FrothPerfect to Thick Froth + matching Milk Type.' },
      { timer: 30, da: 'Bryg 1 Espresso (35 ml, Rich) i en lille kop og skum mælken.', en: 'Brew 1 Espresso (35 ml, Rich) into a small cup and froth the milk.' },
      { timer: 0, da: 'Læg 1–2 skefulde tæt mælkeskum oven på cremaen.', en: 'Spoon 1–2 dollops of dense foam onto the crema.' }
    ]
  },
  {
    id: 'cortado',
    category: 'milk',
    temp: 'hot',
    title: { da: 'Cortado', en: 'Cortado' },
    subtitle: { da: '1:1 balance mellem Double Espresso og varm mælk', en: '1:1 balance of Double Espresso and silky milk' },
    machine: {
      program: 'Cortado',
      volumeMl: 120,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Fine',
      froth: { setting: 'Thin Froth', milkMl: 60 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml Double Espresso', en: '60 ml Double Espresso' } },
      { id: 'milk', amount: { da: '60 ml mælk', en: '60 ml milk' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 60 ml kold mælk i mælkekanden og vælg Thin Froth + korrekt Milk Type.', en: 'Pour 60 ml cold milk into the pitcher and select Thin Froth + matching Milk Type.' },
      { timer: 45, da: 'Vælg Cortado (120 ml) på maskinen og start brygningen.', en: 'Select Cortado (120 ml) on the machine and start brewing.' },
      { timer: 0, da: 'Hæld den let skummede mælk jævnt over espressoen i et 150 ml glas.', en: 'Pour the lightly textured milk evenly over the espresso into a 150 ml glass.' }
    ]
  },
  {
    id: 'flat-white',
    category: 'milk',
    temp: 'hot',
    title: { da: 'Flat White', en: 'Flat White' },
    subtitle: { da: 'Intens dobbelt espresso med silkeblødt mikroskum', en: 'Intense double espresso with silky microfoam' },
    machine: {
      program: 'Flat White',
      volumeMl: 180,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Fine',
      froth: { setting: 'Thin Froth', milkMl: 120 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml Double Espresso', en: '60 ml Double Espresso' } },
      { id: 'milk', amount: { da: '120 ml mælk', en: '120 ml milk' } }
    ],
    steps: [
      { timer: 0, da: 'Fyld 120 ml kold mælk i kanden. Indstil FrothPerfect til Thin Froth og vælg Dairy eller Plant-Based.', en: 'Add 120 ml cold milk to the jug. Set FrothPerfect to Thin Froth and select Dairy or Plant-Based.' },
      { timer: 55, da: 'Vælg Flat White (180 ml), Rich strength, og tryk Start.', en: 'Select Flat White (180 ml), Rich strength, and press Start.' },
      { timer: 0, da: 'Hæld mælken tæt fra midten for en blank, fløjlsblød overflade.', en: 'Pour the milk steadily into the center for a glossy, velvety finish.' }
    ]
  },
  {
    id: 'cappuccino',
    category: 'milk',
    temp: 'hot',
    title: { da: 'Klassisk Cappuccino', en: 'Classic Cappuccino' },
    subtitle: { da: 'Tredelt harmoni: espresso, varm mælk og tykt skum', en: 'Classic thirds: espresso, steamed milk, and thick foam' },
    machine: {
      program: 'Cappuccino',
      volumeMl: 180,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thick Froth', milkMl: 120 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '120 ml mælk', en: '120 ml milk' } },
      { id: 'cocoa_powder', amount: { da: '1 knivspids kakao (valgfri)', en: '1 pinch cocoa (optional)' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 120 ml kold mælk i kanden og vælg Thick Froth + korrekt Milk Type.', en: 'Pour 120 ml cold milk into the jug and choose Thick Froth + matching Milk Type.' },
      { timer: 60, da: 'Vælg Cappuccino (180 ml) på AutoBarista Pro og tryk Start.', en: 'Select Cappuccino (180 ml) on the AutoBarista Pro and press Start.' },
      { timer: 0, da: 'Drys evt. lidt kakaopulver på toppen af skummet.', en: 'Optionally dust a pinch of cocoa powder over the foam.' }
    ]
  },
  {
    id: 'caffe-latte',
    category: 'milk',
    temp: 'hot',
    title: { da: 'Caffè Latte', en: 'Caffè Latte' },
    subtitle: { da: 'Cremet og mild hverdagsklassiker', en: 'Creamy, mellow everyday favorite' },
    machine: {
      program: 'Latte',
      volumeMl: 240,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thin Froth', milkMl: 180 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '180 ml mælk', en: '180 ml milk' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 180 ml kold mælk i kanden og vælg Thin Froth + korrekt Milk Type.', en: 'Pour 180 ml cold milk into the jug and choose Thin Froth + matching Milk Type.' },
      { timer: 65, da: 'Vælg Latte (240 ml) på displayet og tryk Start.', en: 'Select Latte (240 ml) on the display and press Start.' },
      { timer: 0, da: 'Server i et stort krus eller latteglas.', en: 'Serve in a large mug or latte glass.' }
    ]
  },
  {
    id: 'latte-macchiato',
    category: 'milk',
    temp: 'hot',
    title: { da: 'Latte Macchiato', en: 'Latte Macchiato' },
    subtitle: { da: 'Flot lagdelt mælkedrik med ekstra tykt skum', en: 'Layered milk drink with extra thick foam' },
    machine: {
      program: 'Latte',
      volumeMl: 250,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Extra Thick Froth', milkMl: 200 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '45 ml espresso', en: '45 ml espresso' } },
      { id: 'milk', amount: { da: '200 ml mælk', en: '200 ml milk' } }
    ],
    steps: [
      { timer: 35, da: 'Skum 200 ml mælk med FrothPerfect på Extra Thick Froth og hæld den i et højt glas.', en: 'Froth 200 ml milk using FrothPerfect Extra Thick Froth and pour into a tall glass.' },
      { timer: 30, da: 'Bryg 1 Espresso (45 ml) direkte oven i mælken for at danne tre tydelige lag.', en: 'Brew 1 Espresso (45 ml) directly into the milk to create three distinct layers.' }
    ]
  },
  {
    id: 'vanilla-latte',
    category: 'specials',
    temp: 'hot',
    title: { da: 'Vanilje Latte', en: 'Vanilla Latte' },
    subtitle: { da: 'Blød café-latte med sød vaniljenote', en: 'Smooth café latte with sweet vanilla note' },
    machine: {
      program: 'Latte',
      volumeMl: 255,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thin Froth', milkMl: 180 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '180 ml mælk', en: '180 ml milk' } },
      { id: 'vanilla_syrup', amount: { da: '15 ml vaniljesirup', en: '15 ml vanilla syrup' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 15 ml vaniljesirup i bunden af et stort krus.', en: 'Pour 15 ml vanilla syrup into the bottom of a large mug.' },
      { timer: 65, da: 'Kør Latte (240 ml) med 180 ml mælk på Thin Froth.', en: 'Run Latte (240 ml) with 180 ml milk on Thin Froth.' },
      { timer: 0, da: 'Rør forsigtigt rundt så siruppen fordeles jævnt.', en: 'Stir gently to blend the syrup evenly.' }
    ]
  },
  {
    id: 'caramel-macchiato-hot',
    category: 'specials',
    temp: 'hot',
    title: { da: 'Varm Caramel Macchiato', en: 'Hot Caramel Macchiato' },
    subtitle: { da: 'Vaniljemælk toppet med espresso og karamelsauce', en: 'Vanilla milk topped with espresso and caramel drizzle' },
    machine: {
      program: 'Latte',
      volumeMl: 260,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thick Froth', milkMl: 180 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '180 ml mælk', en: '180 ml milk' } },
      { id: 'vanilla_syrup', amount: { da: '10 ml vaniljesirup', en: '10 ml vanilla syrup' } },
      { id: 'caramel_sauce', amount: { da: '15 ml karamelsauce', en: '15 ml caramel sauce' } }
    ],
    steps: [
      { timer: 0, da: 'Kom 10 ml vaniljesirup i koppen og skum 180 ml mælk på Thick Froth.', en: 'Add 10 ml vanilla syrup to the cup and froth 180 ml milk on Thick Froth.' },
      { timer: 40, da: 'Bryg Double Espresso (60 ml, Rich) oven i mælkeskummet.', en: 'Brew Double Espresso (60 ml, Rich) over the foamed milk.' },
      { timer: 0, da: 'Tegne et gitter af 15 ml karamelsauce på toppen.', en: 'Drizzle 15 ml caramel sauce in a crosshatch pattern on top.' }
    ]
  },
  {
    id: 'caffe-mocha',
    category: 'specials',
    temp: 'hot',
    title: { da: 'Caffè Mocha', en: 'Caffè Mocha' },
    subtitle: { da: 'Rig chokoladesauce møder dobbelt espresso', en: 'Rich chocolate sauce meets double espresso' },
    machine: {
      program: 'Latte',
      volumeMl: 260,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thin Froth', milkMl: 170 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '170 ml mælk', en: '170 ml milk' } },
      { id: 'choc_sauce', amount: { da: '25 ml chokoladesauce', en: '25 ml chocolate sauce' } },
      { id: 'whipped_cream', amount: { da: 'Topping (valgfri)', en: 'Topping (optional)' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 25 ml chokoladesauce i bunden af kruset.', en: 'Pour 25 ml chocolate sauce into the bottom of your mug.' },
      { timer: 40, da: 'Bryg Double Espresso (60 ml) ned i chokoladen og rør til en glat ganache.', en: 'Brew Double Espresso (60 ml) into the chocolate and stir smooth.' },
      { timer: 35, da: 'Skum 170 ml mælk på Thin Froth og hæld over. Top evt. med flødeskum.', en: 'Froth 170 ml milk on Thin Froth and pour over. Top with whipped cream if desired.' }
    ]
  },
  {
    id: 'white-choc-mocha',
    category: 'specials',
    temp: 'hot',
    title: { da: 'White Chocolate Mocha', en: 'White Chocolate Mocha' },
    subtitle: { da: 'Sødmefuld hvid chokolade og cremet mikroskum', en: 'Velvety white chocolate and creamy microfoam' },
    machine: {
      program: 'Latte',
      volumeMl: 260,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thin Froth', milkMl: 175 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '175 ml mælk', en: '175 ml milk' } },
      { id: 'white_choc', amount: { da: '25 ml hvid chokoladesauce', en: '25 ml white chocolate sauce' } }
    ],
    steps: [
      { timer: 0, da: 'Kom 25 ml hvid chokoladesauce i et varmt krus.', en: 'Add 25 ml white chocolate sauce to a warm mug.' },
      { timer: 65, da: 'Bryg Latte (240 ml) med 175 ml mælk på Thin Froth og rør godt sammen.', en: 'Brew Latte (240 ml) with 175 ml milk on Thin Froth and stir well.' }
    ]
  },
  {
    id: 'spanish-latte-hot',
    category: 'specials',
    temp: 'hot',
    title: { da: 'Varm Spanish Latte', en: 'Hot Spanish Latte' },
    subtitle: { da: 'Kondenseret mælk giver en karamelliseret sødme', en: 'Condensed milk adds caramelized richness' },
    machine: {
      program: 'Flat White',
      volumeMl: 210,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Fine',
      froth: { setting: 'Thin Froth', milkMl: 130 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml Double Espresso', en: '60 ml Double Espresso' } },
      { id: 'milk', amount: { da: '130 ml mælk', en: '130 ml milk' } },
      { id: 'sweet_condensed', amount: { da: '20 ml kondenseret mælk', en: '20 ml condensed milk' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 20 ml sødet kondenseret mælk i glasset.', en: 'Pour 20 ml sweetened condensed milk into the glass.' },
      { timer: 55, da: 'Kør Flat White (Rich) med 130 ml mælk på Thin Froth og rør grundigt.', en: 'Run Flat White (Rich) with 130 ml milk on Thin Froth and stir thoroughly.' }
    ]
  },
  {
    id: 'honey-cinnamon-latte',
    category: 'specials',
    temp: 'hot',
    title: { da: 'Honning & Kanel Latte', en: 'Honey Cinnamon Latte' },
    subtitle: { da: 'Naturlig honningsødme med varm kanel', en: 'Natural honey sweetness with warm cinnamon' },
    machine: {
      program: 'Latte',
      volumeMl: 240,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thin Froth', milkMl: 180 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '180 ml mælk', en: '180 ml milk' } },
      { id: 'honey', amount: { da: '15 ml flydende honning', en: '15 ml liquid honey' } },
      { id: 'cinnamon', amount: { da: '1/4 tsk stødt kanel', en: '1/4 tsp ground cinnamon' } }
    ],
    steps: [
      { timer: 0, da: 'Rør 15 ml honning og kanel ud i bunden af kruset.', en: 'Add 15 ml honey and cinnamon to the bottom of the mug.' },
      { timer: 65, da: 'Bryg Latte (240 ml) med 180 ml mælk (Thin Froth) direkte over.', en: 'Brew Latte (240 ml) with 180 ml milk (Thin Froth) directly on top.' },
      { timer: 0, da: 'Rør rundt og drys en anelse kanel på skummet.', en: 'Stir well and finish with a light dusting of cinnamon.' }
    ]
  },
  {
    id: 'pumpkin-spice-latte',
    category: 'specials',
    temp: 'hot',
    title: { da: 'Pumpkin Spice Latte', en: 'Pumpkin Spice Latte' },
    subtitle: { da: 'Krydret efterårsklassiker i stor kop', en: 'Spiced autumn classic in a generous mug' },
    machine: {
      program: 'Latte',
      volumeMl: 260,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thick Froth', milkMl: 180 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '180 ml mælk', en: '180 ml milk' } },
      { id: 'pumpkin_spice', amount: { da: '20 ml Pumpkin Spice sirup', en: '20 ml Pumpkin Spice syrup' } },
      { id: 'whipped_cream', amount: { da: 'Flødeskum (valgfri)', en: 'Whipped cream (optional)' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 20 ml Pumpkin Spice sirup i kruset.', en: 'Pour 20 ml Pumpkin Spice syrup into the mug.' },
      { timer: 65, da: 'Bryg Latte (240 ml) med 180 ml mælk på Thick Froth og rør rundt.', en: 'Brew Latte (240 ml) with 180 ml milk on Thick Froth and stir.' },
      { timer: 0, da: 'Top evt. med flødeskum og et drys kanel.', en: 'Optionally top with whipped cream and a pinch of cinnamon.' }
    ]
  },
  {
    id: 'hazelnut-cappuccino',
    category: 'specials',
    temp: 'hot',
    title: { da: 'Hasselnødde Cappuccino', en: 'Hazelnut Cappuccino' },
    subtitle: { da: 'Nøddeagtig sødme under tykt mælkeskum', en: 'Nutty sweetness beneath thick microfoam' },
    machine: {
      program: 'Cappuccino',
      volumeMl: 195,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thick Froth', milkMl: 120 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '120 ml mælk', en: '120 ml milk' } },
      { id: 'hazelnut_syrup', amount: { da: '15 ml hasselnøddesirup', en: '15 ml hazelnut syrup' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 15 ml hasselnøddesirup i cappuccinokoppen.', en: 'Add 15 ml hazelnut syrup to your cappuccino cup.' },
      { timer: 60, da: 'Vælg Cappuccino (180 ml) med 120 ml mælk på Thick Froth.', en: 'Select Cappuccino (180 ml) with 120 ml milk on Thick Froth.' }
    ]
  },
  {
    id: 'maple-oat-latte',
    category: 'specials',
    temp: 'hot',
    title: { da: 'Ahorn & Havre Latte', en: 'Maple Oat Latte' },
    subtitle: { da: 'Perfekt med havredrik (Plant-Based mode)', en: 'Tailored for oat milk (Plant-Based mode)' },
    machine: {
      program: 'Latte',
      volumeMl: 255,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Thin Froth', milkMl: 180 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '180 ml havredrik', en: '180 ml oat milk' } },
      { id: 'maple_syrup', amount: { da: '15 ml ahornsirup', en: '15 ml maple syrup' } }
    ],
    steps: [
      { timer: 0, da: 'Hæld 15 ml ahornsirup i kruset og sæt Milk Type til Plant-Based på maskinen.', en: 'Add 15 ml maple syrup to the mug and set Milk Type to Plant-Based on the machine.' },
      { timer: 65, da: 'Kør Latte (240 ml) med 180 ml havredrik på Thin Froth.', en: 'Run Latte (240 ml) with 180 ml oat milk on Thin Froth.' }
    ]
  },
  {
    id: 'iced-latte',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Klassisk Iced Latte', en: 'Classic Iced Latte' },
    subtitle: { da: 'Koldpresset eller klassisk espresso over is og mælk', en: 'Cold-pressed or classic espresso over ice and milk' },
    machine: {
      program: 'Iced Latte',
      volumeMl: 280,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'None', milkMl: 160 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '160 ml kold mælk', en: '160 ml cold milk' } },
      { id: 'ice', amount: { da: '120 g isterninger', en: '120 g ice cubes' } }
    ],
    steps: [
      { timer: 0, da: 'Fyld et højt glas (350 ml) med 120 g isterninger og hæld 160 ml kold mælk over.', en: 'Fill a tall glass (350 ml) with 120 g ice cubes and pour 160 ml cold milk over.' },
      { timer: 45, da: 'Vælg Iced Latte (eller Cold-Pressed Espresso) på maskinen og bryg direkte i glasset.', en: 'Select Iced Latte (or Cold-Pressed Espresso) on the machine and brew directly into the glass.' }
    ]
  },
  {
    id: 'iced-brown-sugar-oat',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Iced Brown Sugar Shaken Espresso', en: 'Iced Brown Sugar Shaken Espresso' },
    subtitle: { da: 'Rystet espresso med brun farin, kanel og havremælk', en: 'Shaken espresso with brown sugar, cinnamon, and oat milk' },
    machine: {
      program: 'Cold-Pressed Espresso',
      volumeMl: 260,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Fine',
      froth: { setting: 'None', milkMl: 140 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml Cold-Pressed Espresso', en: '60 ml Cold-Pressed Espresso' } },
      { id: 'brown_sugar', amount: { da: '15 g brun farin', en: '15 g brown sugar' } },
      { id: 'cinnamon', amount: { da: '1/4 tsk kanel', en: '1/4 tsp cinnamon' } },
      { id: 'milk', amount: { da: '140 ml kold mælk/havredrik', en: '140 ml cold milk/oat' } },
      { id: 'ice', amount: { da: '130 g isterninger', en: '130 g ice cubes' } }
    ],
    steps: [
      { timer: 40, da: 'Bryg 60 ml Cold-Pressed Espresso (eller Double Espresso) over 15 g brun farin og kanel.', en: 'Brew 60 ml Cold-Pressed Espresso (or Double Espresso) over 15 g brown sugar and cinnamon.' },
      { timer: 15, da: 'Tilsæt is i en shaker/glas med låg og ryst kraftigt i 15 sek. til den skummer.', en: 'Add ice in a shaker/jar with lid and shake vigorously for 15 sec until frothy.' },
      { timer: 0, da: 'Hæld i serveringsglas og top med 140 ml kold mælk eller havredrik.', en: 'Pour into a serving glass and top with 140 ml cold milk or oat milk.' }
    ]
  },
  {
    id: 'iced-vanilla-cold-foam',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Iced Latte med Vanilla Cold Foam', en: 'Iced Latte with Vanilla Cold Foam' },
    subtitle: { da: 'Silkeagtigt koldt mælkeskum med vanilje på toppen', en: 'Silky cold vanilla microfoam crown' },
    machine: {
      program: 'Iced Latte',
      volumeMl: 300,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Cold Foam', milkMl: 180 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'milk', amount: { da: '180 ml kold mælk (110 + 70 ml)', en: '180 ml cold milk (110 + 70 ml)' } },
      { id: 'vanilla_syrup', amount: { da: '15 ml vaniljesirup', en: '15 ml vanilla syrup' } },
      { id: 'ice', amount: { da: '120 g isterninger', en: '120 g ice cubes' } }
    ],
    steps: [
      { timer: 25, da: 'Hæld 70 ml kold mælk + 10 ml vaniljesirup i kanden og kør FrothPerfect på Cold Foam.', en: 'Add 70 ml cold milk + 10 ml vanilla syrup to the jug and run FrothPerfect on Cold Foam.' },
      { timer: 45, da: 'Fyld glasset med is, 110 ml kold mælk, 5 ml sirup og bryg Iced Latte / Double Espresso over.', en: 'Fill glass with ice, 110 ml cold milk, 5 ml syrup and brew Iced Latte / Double Espresso over.' },
      { timer: 0, da: 'Hæld den kolde vaniljeskum blødt over toppen.', en: 'Pour the cold vanilla foam gently on top.' }
    ]
  },
  {
    id: 'cold-brew-classic',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Ægte Cold Brew', en: 'True Cold Brew' },
    subtitle: { da: 'Blød, lav-syre koldbryg direkte fra maskinen', en: 'Smooth, low-acidity cold brew straight from the machine' },
    machine: {
      program: 'Cold Brew',
      volumeMl: 240,
      strength: 'Balanced',
      hopper: 'Hopper B · GrindIQ Coarse',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_filter', amount: { da: 'Mellemristede bønner (auto)', en: 'Medium roast beans (auto)' } },
      { id: 'ice', amount: { da: '120 g isterninger', en: '120 g ice cubes' } }
    ],
    steps: [
      { timer: 0, da: 'Fyld et 350 ml glas halvt med 120 g isterninger.', en: 'Fill a 350 ml glass halfway with 120 g ice cubes.' },
      { timer: 90, da: 'Vælg Cold Brew (240 ml) på touch-displayet og tryk Start.', en: 'Select Cold Brew (240 ml) on the touch display and press Start.' }
    ]
  },
  {
    id: 'salted-caramel-cold-brew',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Caramel Cream Cold Brew', en: 'Caramel Cream Cold Brew' },
    subtitle: { da: 'Koldbryg toppet med koldt karamelskum', en: 'Cold brew crowned with cold caramel foam' },
    machine: {
      program: 'Cold Brew',
      volumeMl: 280,
      strength: 'Rich',
      hopper: 'Hopper B · GrindIQ Coarse',
      froth: { setting: 'Cold Foam', milkMl: 70 }
    },
    ingredients: [
      { id: 'beans_filter', amount: { da: '210 ml Cold Brew', en: '210 ml Cold Brew' } },
      { id: 'milk', amount: { da: '50 ml kold mælk', en: '50 ml cold milk' } },
      { id: 'cream', amount: { da: '20 ml piskefløde (valgfri)', en: '20 ml heavy cream (optional)' } },
      { id: 'caramel_syrup', amount: { da: '15 ml karamelsirup', en: '15 ml caramel syrup' } },
      { id: 'ice', amount: { da: '120 g isterninger', en: '120 g ice cubes' } }
    ],
    steps: [
      { timer: 90, da: 'Bryg Cold Brew (210 ml, Rich) i et højt glas med 120 g is.', en: 'Brew Cold Brew (210 ml, Rich) into a tall glass with 120 g ice.' },
      { timer: 25, da: 'Pisk/skum 50 ml mælk + 20 ml fløde + 15 ml karamelsirup med FrothPerfect Cold Foam.', en: 'Froth 50 ml milk + 20 ml cream + 15 ml caramel syrup using FrothPerfect Cold Foam.' },
      { timer: 0, da: 'Hæld karamelskummet langsomt over din Cold Brew.', en: 'Slowly float the caramel cold foam on top of your Cold Brew.' }
    ]
  },
  {
    id: 'iced-americano',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Iced Americano', en: 'Iced Americano' },
    subtitle: { da: 'Frisk, sprød og kalorielet iskaffe', en: 'Crisp, refreshing, zero-milk iced coffee' },
    machine: {
      program: 'Cold-Pressed Espresso',
      volumeMl: 240,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'water_cold', amount: { da: '130 ml koldt vand', en: '130 ml cold water' } },
      { id: 'ice', amount: { da: '140 g isterninger', en: '140 g ice cubes' } }
    ],
    steps: [
      { timer: 0, da: 'Fyld et glas med 140 g isterninger og 130 ml iskoldt vand.', en: 'Fill a glass with 140 g ice cubes and 130 ml ice-cold water.' },
      { timer: 40, da: 'Bryg Double Espresso eller Cold-Pressed Espresso (60 ml) direkte ned i vandet.', en: 'Brew Double Espresso or Cold-Pressed Espresso (60 ml) directly into the water.' }
    ]
  },
  {
    id: 'iced-mocha',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Iced Caffè Mocha', en: 'Iced Caffè Mocha' },
    subtitle: { da: 'Kold chokoladekaffe med mælk og is', en: 'Chilled chocolate espresso over milk and ice' },
    machine: {
      program: 'Double Espresso',
      volumeMl: 280,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'None', milkMl: 160 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'choc_sauce', amount: { da: '25 ml chokoladesauce', en: '25 ml chocolate sauce' } },
      { id: 'milk', amount: { da: '160 ml kold mælk', en: '160 ml cold milk' } },
      { id: 'ice', amount: { da: '120 g isterninger', en: '120 g ice cubes' } }
    ],
    steps: [
      { timer: 40, da: 'Bryg 60 ml Double Espresso over 25 ml chokoladesauce i et lille glas og rør glat.', en: 'Brew 60 ml Double Espresso over 25 ml chocolate sauce in a small glass and stir smooth.' },
      { timer: 0, da: 'Fyld et stort glas med 120 g is og 160 ml kold mælk, og hæld chokolade-espressoen over.', en: 'Fill a tall glass with 120 g ice and 160 ml cold milk, then pour the chocolate espresso over.' }
    ]
  },
  {
    id: 'iced-spanish-latte',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Iced Spanish Latte', en: 'Iced Spanish Latte' },
    subtitle: { da: 'Cremet iskaffe med kondenseret mælk', en: 'Creamy iced latte with condensed milk' },
    machine: {
      program: 'Cold-Pressed Espresso',
      volumeMl: 260,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'None', milkMl: 150 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '60 ml espresso', en: '60 ml espresso' } },
      { id: 'sweet_condensed', amount: { da: '20 ml kondenseret mælk', en: '20 ml condensed milk' } },
      { id: 'milk', amount: { da: '150 ml kold mælk', en: '150 ml cold milk' } },
      { id: 'ice', amount: { da: '120 g isterninger', en: '120 g ice cubes' } }
    ],
    steps: [
      { timer: 0, da: 'Rør 20 ml kondenseret mælk sammen med 150 ml kold mælk i et glas med 120 g is.', en: 'Stir 20 ml condensed milk into 150 ml cold milk in a glass with 120 g ice.' },
      { timer: 40, da: 'Bryg 60 ml Cold-Pressed Espresso eller Double Espresso direkte over.', en: 'Brew 60 ml Cold-Pressed Espresso or Double Espresso directly on top.' }
    ]
  },
  {
    id: 'espresso-tonic',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Espresso Tonic', en: 'Espresso Tonic' },
    subtitle: { da: 'Sprudlende sommerdrik med citrusbitterhed', en: 'Sparkling summer drink with crisp tonic' },
    machine: {
      program: 'Double Espresso',
      volumeMl: 220,
      strength: 'Balanced',
      hopper: 'Hopper B · Light/Medium',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_filter', amount: { da: '50 ml espresso (lys/mellem)', en: '50 ml espresso (light/medium)' } },
      { id: 'tonic', amount: { da: '150 ml iskold tonic', en: '150 ml chilled tonic water' } },
      { id: 'ice', amount: { da: '130 g isterninger', en: '130 g ice cubes' } }
    ],
    steps: [
      { timer: 0, da: 'Fyld et glas med 130 g is og hæld 150 ml kold tonic water i.', en: 'Fill a glass with 130 g ice and pour in 150 ml chilled tonic water.' },
      { timer: 35, da: 'Bryg espresso (50 ml) i en lille kande og hæld den langsomt over isterningerne.', en: 'Brew espresso (50 ml) into a small pitcher and pour slowly over the ice.' }
    ]
  },
  {
    id: 'bumble-coffee',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Bumble Coffee (Orange Espresso)', en: 'Bumble Coffee (Orange Espresso)' },
    subtitle: { da: 'Overraskende frisk kombi af appelsinjuice og espresso', en: 'Surprisingly bright combo of orange juice and espresso' },
    machine: {
      program: 'Cold-Pressed Espresso',
      volumeMl: 230,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '50 ml espresso', en: '50 ml espresso' } },
      { id: 'orange_juice', amount: { da: '150 ml frisk appelsinjuice', en: '150 ml fresh orange juice' } },
      { id: 'caramel_syrup', amount: { da: '10 ml karamelsirup (valgfri)', en: '10 ml caramel syrup (optional)' } },
      { id: 'ice', amount: { da: '120 g isterninger', en: '120 g ice cubes' } }
    ],
    steps: [
      { timer: 0, da: 'Kom 120 g is, 10 ml karamelsirup og 150 ml appelsinjuice i et højt glas.', en: 'Add 120 g ice, 10 ml caramel syrup, and 150 ml orange juice to a tall glass.' },
      { timer: 40, da: 'Bryg 50 ml espresso forsigtigt over toppen, så den danner to flotte lag.', en: 'Brew 50 ml espresso gently on top to create two distinct layers.' }
    ]
  },
  {
    id: 'affogato',
    category: 'specials',
    temp: 'iced',
    title: { da: 'Affogato al Caffè', en: 'Affogato al Caffè' },
    subtitle: { da: 'Italiensk dessert: vaniljeis druknet i varm espresso', en: 'Italian dessert: vanilla gelato drowned in hot espresso' },
    machine: {
      program: 'Double Espresso',
      volumeMl: 50,
      strength: 'Rich',
      hopper: 'Hopper A · GrindIQ Fine',
      froth: { setting: 'None', milkMl: 0 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '50 ml varm espresso', en: '50 ml hot espresso' } },
      { id: 'vanilla_ice', amount: { da: '90 g vaniljeis (2 kugler)', en: '90 g vanilla ice cream (2 scoops)' } }
    ],
    steps: [
      { timer: 0, da: 'Læg 2 kugler kold vaniljeis (ca. 90 g) i et afkølet dessertglas.', en: 'Place 2 scoops of cold vanilla ice cream (~90 g) into a chilled dessert glass.' },
      { timer: 35, da: 'Bryg 50 ml Double Espresso (Rich) og hæld den straks over isen. Server med ske!', en: 'Brew 50 ml Double Espresso (Rich) and pour immediately over the ice cream. Serve with a spoon!' }
    ]
  },
  {
    id: 'dirty-matcha-iced',
    category: 'iced',
    temp: 'iced',
    title: { da: 'Iced Dirty Matcha Latte', en: 'Iced Dirty Matcha Latte' },
    subtitle: { da: 'Jordnær matcha, kold mælk og 1 shot espresso', en: 'Earthy matcha, cold milk, and 1 shot of espresso' },
    machine: {
      program: 'Espresso',
      volumeMl: 260,
      strength: 'Balanced',
      hopper: 'Hopper A · GrindIQ Auto',
      froth: { setting: 'Cold Foam', milkMl: 170 }
    },
    ingredients: [
      { id: 'beans_espresso', amount: { da: '35 ml espresso', en: '35 ml espresso' } },
      { id: 'matcha', amount: { da: '2 g matcha-pulver', en: '2 g matcha powder' } },
      { id: 'water_hot', amount: { da: '40 ml varmt vand (80°C)', en: '40 ml warm water (80°C)' } },
      { id: 'milk', amount: { da: '170 ml kold mælk', en: '170 ml cold milk' } },
      { id: 'ice', amount: { da: '120 g isterninger', en: '120 g ice cubes' } }
    ],
    steps: [
      { timer: 0, da: 'Pisk 2 g matcha ud i 40 ml varmt vand til det er helt uden klumper.', en: 'Whisk 2 g matcha in 40 ml warm water until completely smooth.' },
      { timer: 0, da: 'Fyld et glas med 120 g is, hæld 170 ml kold mælk i, og derefter matchaen.', en: 'Fill a glass with 120 g ice, pour 170 ml cold milk, then the matcha.' },
      { timer: 30, da: 'Bryg 1 Espresso (35 ml) og hæld forsigtigt over toppen.', en: 'Brew 1 Espresso (35 ml) and pour gently over the top.' }
    ]
  },
  {
    id: 'decaf-night-latte',
    category: 'milk',
    temp: 'hot',
    title: { da: 'Aften-Latte (Decaf Hopper B)', en: 'Evening Latte (Decaf Hopper B)' },
    subtitle: { da: 'Koffeinfri hygge med udskiftelig Hopper B', en: 'Caffeine-free comfort using swappable Hopper B' },
    machine: {
      program: 'Latte',
      volumeMl: 240,
      strength: 'Balanced',
      hopper: 'Hopper B · Decaf Beans',
      froth: { setting: 'Thin Froth', milkMl: 180 }
    },
    ingredients: [
      { id: 'beans_filter', amount: { da: '60 ml decaf espresso', en: '60 ml decaf espresso' } },
      { id: 'milk', amount: { da: '180 ml mælk', en: '180 ml milk' } },
      { id: 'vanilla_syrup', amount: { da: '10 ml vaniljesirup (valgfri)', en: '10 ml vanilla syrup (optional)' } }
    ],
    steps: [
      { timer: 0, da: 'Skift til din decaf-beholder (Hopper B) på AutoBarista Pro.', en: 'Swap to your decaf bean container (Hopper B) on the AutoBarista Pro.' },
      { timer: 65, da: 'Hæld 180 ml mælk i kanden (Thin Froth) og kør Latte (240 ml).', en: 'Pour 180 ml milk into the jug (Thin Froth) and run Latte (240 ml).' }
    ]
  }
];
