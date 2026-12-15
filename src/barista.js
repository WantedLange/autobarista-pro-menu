import { I18N } from '../data/i18n.js';
import { INGREDIENTS, MILK_OPTIONS } from '../data/ingredients.js';
import { saveState } from './state.js';
import { isSpeechSupported, speakText, stopSpeaking } from './speech.js';

const SHOT_ML = {
  single: 35,
  double: 60,
  triple: 95
};

const STRENGTH_OPTIONS = ['Light', 'Balanced', 'Rich'];
const FROTH_OPTIONS = ['None', 'Steamed Milk', 'Thin Froth', 'Thick Froth', 'Extra Thick Froth', 'Cold Foam'];

export function getDefaultShots(recipe) {
  if (recipe.machine.program === 'Espresso' && recipe.machine.volumeMl <= 40) {
    return 'single';
  }
  return 'double';
}

export function getEffectiveRecipe(recipe, state) {
  const custom = state.customRecipes?.[recipe.id];
  const baseShots = getDefaultShots(recipe);
  const shots = custom?.shots || baseShots;
  const baseShotMl = SHOT_ML[baseShots];
  const newShotMl = SHOT_ML[shots];
  const shotDelta = newShotMl - baseShotMl;

  const baseMilkMl = recipe.machine.froth.milkMl || 0;
  const milkMl = typeof custom?.milkMl === 'number' ? custom.milkMl : baseMilkMl;
  const milkDelta = milkMl - baseMilkMl;

  const strength = custom?.strength || recipe.machine.strength;
  const frothSetting = custom?.frothSetting || recipe.machine.froth.setting;

  let program = recipe.machine.program;
  if (shots === 'single' && program === 'Double Espresso') program = 'Espresso';
  else if (shots === 'double' && program === 'Espresso') program = 'Double Espresso';
  else if (shots === 'triple' && (program === 'Espresso' || program === 'Double Espresso')) {
    program = 'Double + Single';
  }

  const volumeMl = Math.max(25, recipe.machine.volumeMl + shotDelta + milkDelta);

  return {
    isCustom: Boolean(custom),
    shots,
    shotMl: newShotMl,
    milkMl,
    strength,
    frothSetting,
    program,
    volumeMl
  };
}

export function createBaristaController(state, { onRecipeUpdated, onToast } = {}) {
  const modal = document.getElementById('baristaModal');
  const titleEl = document.getElementById('baristaTitle');
  const closeBtn = document.getElementById('baristaClose');
  const speakBtn = document.getElementById('baristaSpeak');
  const machinePanel = document.getElementById('baristaMachinePanel');
  const shotCard = document.getElementById('baristaShotCard');
  const customCard = document.getElementById('baristaCustomCard');
  const ingTitle = document.getElementById('baristaIngTitle');
  const ingList = document.getElementById('baristaIngList');
  const stepsTitle = document.getElementById('baristaStepsTitle');
  const stepsList = document.getElementById('baristaStepsList');

  let activeRecipe = null;
  let draft = null;
  const timers = new Map();

  function clearAllTimers() {
    for (const entry of timers.values()) {
      if (entry.interval) clearInterval(entry.interval);
    }
    timers.clear();
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getIngredientLabel(id, lang) {
    const item = INGREDIENTS.find((i) => i.id === id);
    return item ? item.name[lang] : id;
  }

  function initDraft(recipe) {
    const eff = getEffectiveRecipe(recipe, state);
    draft = {
      shots: eff.shots,
      milkMl: eff.milkMl,
      strength: eff.strength,
      frothSetting: eff.frothSetting
    };
  }

  function computeDraftView(recipe) {
    const baseShots = getDefaultShots(recipe);
    const baseShotMl = SHOT_ML[baseShots];
    const newShotMl = SHOT_ML[draft.shots];
    const shotDelta = newShotMl - baseShotMl;
    const baseMilkMl = recipe.machine.froth.milkMl || 0;
    const milkDelta = draft.milkMl - baseMilkMl;

    let program = recipe.machine.program;
    if (draft.shots === 'single' && program === 'Double Espresso') program = 'Espresso';
    else if (draft.shots === 'double' && program === 'Espresso') program = 'Double Espresso';
    else if (draft.shots === 'triple' && (program === 'Espresso' || program === 'Double Espresso')) {
      program = 'Double + Single';
    } else if (draft.shots === 'triple') {
      program = `${program} (+1 Shot)`;
    }

    const volumeMl = Math.max(25, recipe.machine.volumeMl + shotDelta + milkDelta);
    return { program, volumeMl, shotMl: newShotMl };
  }

  function render() {
    if (!activeRecipe || !draft) return;
    const t = I18N[state.lang];
    const milkOpt = MILK_OPTIONS.find((m) => m.id === state.milkId) || MILK_OPTIONS[0];
    const m = activeRecipe.machine;
    const view = computeDraftView(activeRecipe);

    titleEl.textContent = activeRecipe.title[state.lang];
    closeBtn.textContent = t.baristaClose;
    speakBtn.hidden = !isSpeechSupported();
    speakBtn.textContent = `🔊 ${t.baristaSpeak}`;

    const frothDisplay =
      draft.frothSetting === 'None'
        ? t.noFroth
        : `${draft.frothSetting} (${draft.milkMl} ml)`;
    const milkTypeDisplay =
      draft.frothSetting === 'None' && draft.milkMl === 0 ? '—' : milkOpt.machineMilkType;

    machinePanel.innerHTML = `
      <div class="machine-panel-top">
        <span>${t.machinePanelTitle}</span>
        <span>AE1051EU / AE1052EU</span>
      </div>
      <div class="machine-readout">
        <div class="readout-cell">
          <div class="readout-label">${t.lblProgram}</div>
          <div class="readout-value is-highlight">${view.program}</div>
        </div>
        <div class="readout-cell">
          <div class="readout-label">${t.lblVolume}</div>
          <div class="readout-value">${view.volumeMl} ml</div>
        </div>
        <div class="readout-cell">
          <div class="readout-label">${t.lblStrength}</div>
          <div class="readout-value">${draft.strength}</div>
        </div>
        <div class="readout-cell">
          <div class="readout-label">${t.lblFroth}</div>
          <div class="readout-value">${frothDisplay}</div>
        </div>
        <div class="readout-cell">
          <div class="readout-label">${t.lblMilkType}</div>
          <div class="readout-value">${milkTypeDisplay}</div>
        </div>
        <div class="readout-cell">
          <div class="readout-label">${t.lblHopper}</div>
          <div class="readout-value">${m.hopper}</div>
        </div>
      </div>
    `;

    // Shot selector (Single / Double / Triple)
    shotCard.innerHTML = `
      <h3 class="group-title">${t.shotSelectorLabel}</h3>
      <div class="shot-segmented">
        ${[
          { id: 'single', label: t.shotSingle, ml: SHOT_ML.single },
          { id: 'double', label: t.shotDouble, ml: SHOT_ML.double },
          { id: 'triple', label: t.shotTriple, ml: SHOT_ML.triple }
        ]
          .map(
            (s) => `
          <button class="shot-btn ${draft.shots === s.id ? 'is-active' : ''}" data-shot="${s.id}">
            <strong>${s.label}</strong>
            <span>${s.ml} ml</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    // Customizer card
    const showMilkControls = draft.milkMl > 0 || activeRecipe.ingredients.some((i) => i.id === 'milk');
    customCard.innerHTML = `
      <h3 class="group-title">${t.customizeTitle}</h3>
      <div class="customizer-grid">
        <div class="custom-row">
          <span class="custom-label">${t.customizeStrength}</span>
          <div class="pill-toggle-group">
            ${STRENGTH_OPTIONS.map(
              (st) => `<button class="mini-pill ${draft.strength === st ? 'is-active' : ''}" data-strength="${st}">${st}</button>`
            ).join('')}
          </div>
        </div>

        ${
          showMilkControls
            ? `
          <div class="custom-row">
            <span class="custom-label">${t.customizeMilkMl}</span>
            <div class="stepper">
              <button class="stepper-btn" data-milk-delta="-20" aria-label="Decrease milk">−</button>
              <span class="stepper-val">${draft.milkMl} ml</span>
              <button class="stepper-btn" data-milk-delta="20" aria-label="Increase milk">+</button>
            </div>
          </div>
          <div class="custom-row">
            <span class="custom-label">${t.customizeFroth}</span>
            <div class="pill-toggle-group">
              ${FROTH_OPTIONS.map(
                (fr) =>
                  `<button class="mini-pill ${draft.frothSetting === fr ? 'is-active' : ''}" data-froth="${fr}">${
                    fr === 'None' ? t.noFroth : fr
                  }</button>`
              ).join('')}
            </div>
          </div>
        `
            : ''
        }

        <div class="custom-actions">
          <button class="btn-secondary" id="customResetBtn">${t.customizeReset}</button>
          <button class="btn-primary" id="customSaveBtn">${t.customizeSave}</button>
        </div>
      </div>
    `;

    // Ingredients list (live-scaled)
    ingTitle.textContent = t.baristaIngredients;
    ingList.innerHTML = activeRecipe.ingredients
      .map((ing) => {
        const isEspresso = ing.id === 'beans_espresso' || ing.id === 'beans_filter';
        const label =
          ing.id === 'milk'
            ? milkOpt.name[state.lang]
            : getIngredientLabel(ing.id, state.lang);

        let amountText = ing.amount[state.lang];
        if (ing.id === 'milk' && draft.milkMl > 0) {
          amountText = `${draft.milkMl} ml`;
        } else if (isEspresso && activeRecipe.machine.program !== 'Drip Coffee' && activeRecipe.machine.program !== 'Cold Brew') {
          amountText = `${view.shotMl} ml (${draft.shots})`;
        }

        return `
          <div class="ing-chip-row">
            <span>${label}</span>
            <strong>${amountText}</strong>
          </div>
        `;
      })
      .join('');

    // Unified numbered steps list
    stepsTitle.textContent = t.baristaStepsTitle;
    stepsList.innerHTML = activeRecipe.steps
      .map((step, idx) => {
        const hasTimer = step.timer && step.timer > 0;
        const timerEntry = timers.get(idx);
        const rem = timerEntry ? timerEntry.remaining : step.timer || 0;
        return `
          <div class="step-row">
            <span class="step-num">${idx + 1}</span>
            <div class="step-content">
              <p class="step-row-text">${step[state.lang]}</p>
              ${
                hasTimer
                  ? `
                <div class="inline-timer">
                  <span class="timer-clock" data-timer-clock="${idx}">${formatTime(rem)}</span>
                  <button class="btn-secondary" style="min-height:34px; padding:0 12px;" data-timer-start="${idx}">${t.baristaTimerStart}</button>
                  <button class="btn-secondary" style="min-height:34px; padding:0 12px;" data-timer-reset="${idx}">${t.baristaTimerReset}</button>
                </div>
              `
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');
  }

  function open(recipe) {
    clearAllTimers();
    activeRecipe = recipe;
    initDraft(recipe);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    render();
  }

  function close() {
    clearAllTimers();
    stopSpeaking();
    activeRecipe = null;
    draft = null;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', close);

  speakBtn.addEventListener('click', () => {
    if (!activeRecipe) return;
    const allText = activeRecipe.steps.map((s, i) => `${i + 1}. ${s[state.lang]}`).join(' ');
    speakText(allText, state.lang);
  });

  shotCard.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-shot]');
    if (!btn || !draft) return;
    draft.shots = btn.dataset.shot;
    render();
  });

  customCard.addEventListener('click', (e) => {
    if (!draft || !activeRecipe) return;
    const strBtn = e.target.closest('[data-strength]');
    if (strBtn) {
      draft.strength = strBtn.dataset.strength;
      render();
      return;
    }

    const frothBtn = e.target.closest('[data-froth]');
    if (frothBtn) {
      draft.frothSetting = frothBtn.dataset.froth;
      render();
      return;
    }

    const deltaBtn = e.target.closest('[data-milk-delta]');
    if (deltaBtn) {
      const delta = Number(deltaBtn.dataset.milkDelta);
      draft.milkMl = Math.max(0, Math.min(400, draft.milkMl + delta));
      render();
      return;
    }

    if (e.target.closest('#customSaveBtn')) {
      state.customRecipes[activeRecipe.id] = { ...draft };
      saveState(state);
      onRecipeUpdated?.();
      onToast?.(I18N[state.lang].customSavedToast);
      render();
      return;
    }

    if (e.target.closest('#customResetBtn')) {
      delete state.customRecipes[activeRecipe.id];
      saveState(state);
      initDraft(activeRecipe);
      onRecipeUpdated?.();
      onToast?.(I18N[state.lang].customResetToast);
      render();
    }
  });

  stepsList.addEventListener('click', (e) => {
    if (!activeRecipe) return;
    const startBtn = e.target.closest('[data-timer-start]');
    if (startBtn) {
      const idx = Number(startBtn.dataset.timerStart);
      const step = activeRecipe.steps[idx];
      if (!step) return;
      let entry = timers.get(idx);
      if (!entry) {
        entry = { remaining: step.timer, interval: null };
        timers.set(idx, entry);
      }
      if (entry.interval) return;
      entry.interval = setInterval(() => {
        if (entry.remaining > 0) {
          entry.remaining--;
          const clockEl = stepsList.querySelector(`[data-timer-clock="${idx}"]`);
          if (clockEl) clockEl.textContent = formatTime(entry.remaining);
        } else {
          clearInterval(entry.interval);
          entry.interval = null;
        }
      }, 1000);
      return;
    }

    const resetBtn = e.target.closest('[data-timer-reset]');
    if (resetBtn) {
      const idx = Number(resetBtn.dataset.timerReset);
      const step = activeRecipe.steps[idx];
      const entry = timers.get(idx);
      if (entry?.interval) clearInterval(entry.interval);
      timers.set(idx, { remaining: step.timer, interval: null });
      const clockEl = stepsList.querySelector(`[data-timer-clock="${idx}"]`);
      if (clockEl) clockEl.textContent = formatTime(step.timer);
    }
  });

  return { open, close, refresh: render };
}
