import { DEFAULT_PANTRY, INGREDIENTS, MILK_OPTIONS } from '../data/ingredients.js';

const STORAGE_KEY = 'autobarista_pro_state_v1';

function getInitialTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark';
}

export function encodePantryMask(pantrySet) {
  let mask = 0n;
  INGREDIENTS.forEach((item, idx) => {
    if (pantrySet.has(item.id)) {
      mask |= 1n << BigInt(idx);
    }
  });
  return mask.toString(36);
}

export function decodePantryMask(encoded) {
  try {
    let big = 0n;
    const digits = '0123456789abcdefghijklmnopqrstuvwxyz';
    for (const ch of encoded.toLowerCase()) {
      const val = digits.indexOf(ch);
      if (val === -1) return null;
      big = big * 36n + BigInt(val);
    }
    const result = new Set();
    INGREDIENTS.forEach((item, idx) => {
      if ((big & (1n << BigInt(idx))) !== 0n) {
        result.add(item.id);
      }
    });
    return result;
  } catch {
    return null;
  }
}

export function loadState() {
  let saved = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch {
    saved = {};
  }

  const state = {
    lang: saved.lang === 'en' ? 'en' : 'da',
    theme: saved.theme === 'light' || saved.theme === 'dark' ? saved.theme : getInitialTheme(),
    milkId: MILK_OPTIONS.some((m) => m.id === saved.milkId) ? saved.milkId : 'whole_milk',
    pantry: new Set(Array.isArray(saved.pantry) ? saved.pantry : DEFAULT_PANTRY),
    favorites: new Set(Array.isArray(saved.favorites) ? saved.favorites : []),
    careLog: saved.careLog && typeof saved.careLog === 'object' ? saved.careLog : {},
    customRecipes: saved.customRecipes && typeof saved.customRecipes === 'object' ? saved.customRecipes : {},
    importedFromUrl: false
  };

  // Check URL ?pantry= parameter for shared household sync
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const pantryParam = params.get('pantry');
    if (pantryParam) {
      const decoded = decodePantryMask(pantryParam);
      if (decoded) {
        state.pantry = decoded;
        state.importedFromUrl = true;
        saveState(state);
        // Clean URL without reloading
        const cleanUrl = window.location.pathname + window.location.hash;
        window.history.replaceState({}, '', cleanUrl);
      }
    }
  }

  return state;
}

export function saveState(state) {
  try {
    const payload = {
      lang: state.lang,
      theme: state.theme,
      milkId: state.milkId,
      pantry: [...state.pantry],
      favorites: [...state.favorites],
      careLog: state.careLog,
      customRecipes: state.customRecipes
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}
