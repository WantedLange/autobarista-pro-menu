import { I18N } from '../data/i18n.js';
import { DEFAULT_PANTRY, INGREDIENT_GROUPS, INGREDIENTS, MILK_OPTIONS } from '../data/ingredients.js';
import { MAINTENANCE_TASKS } from '../data/maintenance.js';
import { RECIPES } from '../data/recipes.js';
import { createBaristaController, getEffectiveRecipe } from './barista.js';
import { renderQrSvg } from './qr.js';
import { encodePantryMask, loadState, saveState } from './state.js';

const state = loadState();
let activeTab = 'menu';
let activeFilter = 'all';
let searchQuery = '';

const barista = createBaristaController(state, {
  onRecipeUpdated: () => renderMenu(),
  onToast: (msg) => showToast(msg)
});

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('is-visible');
  setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', state.theme === 'dark' ? '#130e0b' : '#faf5ef');
  }
}

function getMissingIngredients(recipe) {
  return recipe.ingredients.filter((ing) => !state.pantry.has(ing.id));
}

function getCareStatus(task) {
  const iso = state.careLog[task.id];
  if (!iso) return { status: 'due', days: null };
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.max(0, Math.floor(diffMs / 86400000));
  if (days >= task.intervalDays) return { status: 'due', days };
  if (task.intervalDays > 1 && days >= task.intervalDays - 1) return { status: 'soon', days };
  return { status: 'ok', days };
}

function renderStaticLabels() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.getElementById('brandSub').textContent = t.brandSub;
  document.getElementById('langToggle').textContent = state.lang.toUpperCase();

  document.getElementById('navLabelMenu').textContent = t.navMenu;
  document.getElementById('navLabelPantry').textContent = t.navPantry;
  document.getElementById('navLabelCare').textContent = t.navCare;
  document.getElementById('navLabelShare').textContent = t.navShare;

  document.getElementById('menuTitle').textContent = t.menuTitle;
  document.getElementById('searchInput').placeholder = t.searchPlaceholder;
  document.getElementById('milkBarLabel').textContent = t.milkLabel;

  document.getElementById('pantryTitle').textContent = t.pantryTitle;
  document.getElementById('pantrySub').textContent = t.pantrySub;
  document.getElementById('pantryResetBtn').textContent = t.pantryReset;
  document.getElementById('pantryAllBtn').textContent = t.pantrySelectAll;

  document.getElementById('careTitle').textContent = t.careTitle;
  document.getElementById('careSub').textContent = t.careSub;

  document.getElementById('shareTitle').textContent = t.shareTitle;
  document.getElementById('shareQrTitle').textContent = t.shareQrTitle;
  document.getElementById('shareQrDesc').textContent = t.shareQrDesc;
  document.getElementById('copyShareLinkBtn').textContent = t.copyLink;
  document.getElementById('pwaTitle').textContent = t.pwaTitle;
  document.getElementById('pwaDesc').textContent = t.pwaDesc;
}

function renderMilkBar() {
  const select = document.getElementById('milkSelect');
  const pill = document.getElementById('machineMilkPill');
  select.innerHTML = MILK_OPTIONS.map(
    (m) => `<option value="${m.id}" ${m.id === state.milkId ? 'selected' : ''}>${m.name[state.lang]}</option>`
  ).join('');
  const current = MILK_OPTIONS.find((m) => m.id === state.milkId) || MILK_OPTIONS[0];
  pill.textContent = current.machineMilkType;
}

function renderFilterChips() {
  const t = I18N[state.lang];
  const filters = [
    { id: 'all', label: t.filterAll },
    { id: 'ready', label: t.filterReady },
    { id: 'fav', label: t.filterFav },
    { id: 'hot', label: t.filterHot },
    { id: 'iced', label: t.filterIced },
    { id: 'espresso', label: t.filterEspresso }
  ];
  const row = document.getElementById('filterChips');
  row.innerHTML = filters
    .map(
      (f) =>
        `<button class="chip ${activeFilter === f.id ? 'is-active' : ''}" data-filter="${f.id}">${f.label}</button>`
    )
    .join('');
}

function renderMenu() {
  const t = I18N[state.lang];
  const q = searchQuery.trim().toLowerCase();
  const milkOpt = MILK_OPTIONS.find((m) => m.id === state.milkId) || MILK_OPTIONS[0];

  const filtered = RECIPES.filter((r) => {
    const missing = getMissingIngredients(r);
    if (activeFilter === 'ready' && missing.length > 0) return false;
    if (activeFilter === 'fav' && !state.favorites.has(r.id)) return false;
    if (activeFilter === 'hot' && r.temp !== 'hot') return false;
    if (activeFilter === 'iced' && r.temp !== 'iced') return false;
    if (activeFilter === 'espresso' && r.category !== 'espresso') return false;

    if (!q) return true;
    const hay = [
      r.title.da,
      r.title.en,
      r.subtitle.da,
      r.subtitle.en,
      r.machine.program,
      ...r.ingredients.map((i) => {
        const found = INGREDIENTS.find((x) => x.id === i.id);
        return found ? `${found.name.da} ${found.name.en}` : '';
      })
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });

  document.getElementById('recipesCount').textContent = t.recipesCount
    .replace('{shown}', filtered.length)
    .replace('{total}', RECIPES.length);

  const grid = document.getElementById('recipeGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">${t.emptyRecipes}</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((r) => {
      const missing = getMissingIngredients(r);
      const isFav = state.favorites.has(r.id);
      const isReady = missing.length === 0;
      const eff = getEffectiveRecipe(r, state);
      const shotLabel =
        eff.shots === 'single' ? t.shotSingle : eff.shots === 'triple' ? t.shotTriple : t.shotDouble;
      const frothTxt =
        eff.frothSetting === 'None'
          ? ''
          : `<span class="spec-pill">${eff.frothSetting} · ${eff.milkMl} ml (${milkOpt.machineMilkType})</span>`;

      const ingHtml = r.ingredients
        .map((ing) => {
          const has = state.pantry.has(ing.id);
          const item = INGREDIENTS.find((x) => x.id === ing.id);
          const name = ing.id === 'milk' ? milkOpt.name[state.lang] : item ? item.name[state.lang] : ing.id;
          return `<span class="ing-dot ${has ? 'has-it' : 'missing-it'}">${has ? '✓' : '○'} ${name} (${ing.amount[state.lang]})</span>`;
        })
        .join('');

      return `
        <article class="recipe-card">
          <div class="recipe-card-top">
            <div>
              <h2 class="recipe-title">${r.title[state.lang]}</h2>
              <p class="recipe-sub">${r.subtitle[state.lang]}</p>
            </div>
            <button class="fav-btn ${isFav ? 'is-fav' : ''}" data-fav="${r.id}" aria-label="Favorite">
              ${isFav ? '♥' : '♡'}
            </button>
          </div>
          <div class="spec-pills">
            <span class="spec-pill is-program">${eff.program}</span>
            <span class="spec-pill">${shotLabel} Shot</span>
            <span class="spec-pill">${eff.volumeMl} ml</span>
            <span class="spec-pill ${r.temp === 'iced' ? 'is-iced' : ''}">${r.temp === 'iced' ? '❄ Iced' : '🔥 Hot'}</span>
            ${frothTxt}
            ${eff.isCustom ? `<span class="spec-pill is-program">★ ${t.customBadge}</span>` : ''}
          </div>
          <div class="recipe-ing-preview">${ingHtml}</div>
          <div class="recipe-card-foot">
            <span class="ready-badge ${isReady ? 'is-ready' : 'is-missing'}">
              ${isReady ? t.readyNow : t.missingCount.replace('{n}', missing.length)}
            </span>
            <button class="btn-primary" data-barista="${r.id}">${t.startBarista}</button>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderPantry() {
  const container = document.getElementById('pantryGroups');
  container.innerHTML = INGREDIENT_GROUPS.map((grp) => {
    const items = INGREDIENTS.filter((i) => i.group === grp.id);
    return `
      <div class="group-card">
        <h3 class="group-title">${grp.title[state.lang]}</h3>
        <div class="pantry-grid">
          ${items
            .map((item) => {
              const checked = state.pantry.has(item.id);
              return `
                <button class="pantry-item ${checked ? 'is-checked' : ''}" data-pantry-id="${item.id}">
                  <span>${item.name[state.lang]}</span>
                  <span>${checked ? '✓' : '+'}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }).join('');
}

function renderCare() {
  const t = I18N[state.lang];
  const list = document.getElementById('careList');
  let dueCount = 0;

  list.innerHTML = MAINTENANCE_TASKS.map((task) => {
    const info = getCareStatus(task);
    if (info.status === 'due') dueCount++;
    const statusLabel =
      info.status === 'ok'
        ? t.careStatusOk
        : info.status === 'soon'
        ? t.careStatusSoon
        : t.careStatusDue;
    const lastText =
      info.days === null
        ? t.careNever
        : info.days === 0
        ? t.careToday
        : t.careDaysAgo.replace('{n}', info.days);

    return `
      <div class="care-row">
        <div class="care-info">
          <h3>${task.title[state.lang]}</h3>
          <p>${task.desc[state.lang]}</p>
          <span class="care-status ${info.status}">${statusLabel} · ${lastText}</span>
        </div>
        <button class="btn-secondary" data-care-done="${task.id}">${t.careDoneBtn}</button>
      </div>
    `;
  }).join('');

  const badge = document.getElementById('careBadge');
  badge.hidden = dueCount === 0;
  badge.textContent = String(dueCount);
}

function getShareUrl() {
  const base = `${window.location.origin}${window.location.pathname}`;
  const mask = encodePantryMask(state.pantry);
  return `${base}?pantry=${mask}`;
}

function renderShare() {
  const url = getShareUrl();
  const qrBox = document.getElementById('qrContainer');
  try {
    qrBox.innerHTML = renderQrSvg(url);
  } catch {
    qrBox.textContent = url;
  }
}

function renderAll() {
  renderStaticLabels();
  renderMilkBar();
  renderFilterChips();
  renderMenu();
  renderPantry();
  renderCare();
  renderShare();
}

function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll('.view-panel').forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tabId;
  });
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tabId);
  });
  if (tabId === 'share') renderShare();
}

function initEvents() {
  document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState(state);
    applyTheme();
  });

  document.getElementById('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'da' ? 'en' : 'da';
    saveState(state);
    renderAll();
    barista.refresh();
  });

  document.getElementById('milkSelect').addEventListener('change', (e) => {
    state.milkId = e.target.value;
    saveState(state);
    renderMilkBar();
    renderMenu();
    barista.refresh();
  });

  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    searchClear.hidden = searchQuery.length === 0;
    renderMenu();
  });
  searchClear.addEventListener('click', () => {
    searchQuery = '';
    searchInput.value = '';
    searchClear.hidden = true;
    renderMenu();
  });

  document.getElementById('filterChips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilterChips();
    renderMenu();
  });

  document.getElementById('recipeGrid').addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      const id = favBtn.dataset.fav;
      if (state.favorites.has(id)) state.favorites.delete(id);
      else state.favorites.add(id);
      saveState(state);
      renderMenu();
      return;
    }
    const barBtn = e.target.closest('[data-barista]');
    if (barBtn) {
      const recipe = RECIPES.find((r) => r.id === barBtn.dataset.barista);
      if (recipe) barista.open(recipe);
    }
  });

  document.getElementById('pantryGroups').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pantry-id]');
    if (!btn) return;
    const id = btn.dataset.pantryId;
    if (state.pantry.has(id)) state.pantry.delete(id);
    else state.pantry.add(id);
    saveState(state);
    renderPantry();
    renderMenu();
  });

  document.getElementById('pantryResetBtn').addEventListener('click', () => {
    state.pantry = new Set(DEFAULT_PANTRY);
    saveState(state);
    renderPantry();
    renderMenu();
  });

  document.getElementById('pantryAllBtn').addEventListener('click', () => {
    state.pantry = new Set(INGREDIENTS.map((i) => i.id));
    saveState(state);
    renderPantry();
    renderMenu();
  });

  document.getElementById('careList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-care-done]');
    if (!btn) return;
    state.careLog[btn.dataset.careDone] = new Date().toISOString();
    saveState(state);
    renderCare();
  });

  document.getElementById('copyShareLinkBtn').addEventListener('click', async () => {
    const url = getShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast(I18N[state.lang].linkCopied);
    } catch {
      showToast(url);
    }
  });

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

applyTheme();
initEvents();
renderAll();
registerServiceWorker();

if (state.importedFromUrl) {
  showToast(I18N[state.lang].pantryImported);
}
