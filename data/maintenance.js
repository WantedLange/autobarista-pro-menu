export const MAINTENANCE_TASKS = [
  {
    id: 'drip_tray',
    intervalDays: 1,
    title: { da: 'Tøm drypbakke & grumsbeholder', en: 'Empty Drip Tray & Grounds Bin' },
    desc: {
      da: 'Skyl drypbakken i varmt vand og tøm brugte kaffepucks for at undgå fugt og skimmel.',
      en: 'Rinse the drip tray with warm water and empty used coffee pucks to prevent moisture buildup.'
    }
  },
  {
    id: 'froth_wand',
    intervalDays: 1,
    title: { da: 'Rengør FrothPerfect dampdyse', en: 'Clean FrothPerfect Steam Wand' },
    desc: {
      da: 'Aftør straks med en fugtig klud og kør en kort steam purge efter mælkeskumning.',
      en: 'Wipe immediately with a damp cloth and run a quick steam purge after frothing milk.'
    }
  },
  {
    id: 'brew_unit_rinse',
    intervalDays: 7,
    title: { da: 'Skyl bryggeenhed (Brew Unit)', en: 'Rinse Brew Unit' },
    desc: {
      da: 'Tag bryggeenheden ud, skyl den grundigt under lunkent vand (uden sæbe) og lad den lufttørre.',
      en: 'Remove the brew unit, rinse thoroughly under lukewarm water (no soap), and air dry.'
    }
  },
  {
    id: 'hopper_wipe',
    intervalDays: 14,
    title: { da: 'Aftør Dual Bean Hoppers', en: 'Wipe Dual Bean Hoppers' },
    desc: {
      da: 'Tør indersiden af begge bønnebeholdere med en tør klud for at fjerne kaffeolie.',
      en: 'Wipe the inside of both bean hoppers with a dry cloth to remove coffee oils.'
    }
  },
  {
    id: 'water_filter',
    intervalDays: 60,
    title: { da: 'Skift vandfilter i 1,9 L tank', en: 'Replace Water Filter (1.9 L Tank)' },
    desc: {
      da: 'Udskift vandfilteret hver 2. måned for optimal smag og mindre kalk.',
      en: 'Replace the water filter every 2 months for optimal taste and less scale.'
    }
  },
  {
    id: 'descale',
    intervalDays: 90,
    title: { da: 'Kør Descale-program (afkalkning)', en: 'Run Descale Program' },
    desc: {
      da: 'Brug Ninja-afkalkningsopløsning i vandtanken og følg maskinens Descale-guide.',
      en: 'Add descaling solution to the water tank and follow the on-screen Descale cycle.'
    }
  }
];
