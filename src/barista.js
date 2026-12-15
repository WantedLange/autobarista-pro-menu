import { I18N } from '../data/i18n.js';
import { INGREDIENTS, MILK_OPTIONS } from '../data/ingredients.js';
import { isSpeechSupported, speakText, stopSpeaking } from './speech.js';

const SHOT_ML = {
  single: 35,
  double: 60,
  triple: 95
};

const SHOT_SCALE = {
  single: 0.7,
  double: 1,
  triple: 1.35
};

export function getDefaultShots(recipe) {
  if (recipe.machine.program === 'Espresso' && recipe.machine.volumeMl <= 40) {
    return 'single';
  }
  return 'double';
}

function roundTo5(val) {
  return Math.max(5, Math.round(val / 5) * 5);
}

export function getScaledRecipe(recipe, shots) {
  const baseShots = getDefaultShots(recipe);
  const ratio = SHOT_SCALE[shots] / SHOT_SCALE[baseShots];
  const shotMl = SHOT_ML[shots];

  const baseMilkMl = recipe.machine.froth.milkMl || 0;
  const milkMl = baseMilkMl > 0 ? roundTo5(baseMilkMl * ratio) : 0;

  let program = recipe.machine.program;
  if (shots === 'single' && program === 'Double Espresso') {
    program = 'Espresso';
  } else if (shots === 'double' && program === 'Espresso') {
    program = 'Double Espresso';
  } else if (shots === 'triple') {
    if (program === 'Espresso' || program === 'Double Espresso') {
      program = 'Double + Single';
    } else {
      program = `${program} (+1 Shot)`;
    }
  }

  const volumeMl =
    shots === baseShots
      ? recipe.machine.volumeMl
      : roundTo5(
          recipe.machine.volumeMl === SHOT_ML[baseShots] || recipe.machine.volumeMl <= 65
            ? shotMl
            : recipe.machine.volumeMl * ratio
        );

  return {
    shots,
    baseShots,
    ratio,
    shotMl,
    milkMl,
    program,
    volumeMl
  };
}

function scaleAmountText(text, ratio) {
  if (ratio === 1) return text;
  return text.replace(/(\d+)\s*ml\b/gi, (_, num) => `${roundTo5(Number(num) * ratio)} ml`);
}

export function createBaristaController(state) {
  const modal = document.getElementById('baristaModal');
  const titleEl = document.getElementById('baristaTitle');
  const closeBtn = document.getElementById('baristaClose');
  const speakBtn = document.getElementById('baristaSpeak');
  const machinePanel = document.getElementById('baristaMachinePanel');
  const shotCard = document.getElementById('baristaShotCard');
  const ingTitle = document.getElementById('baristaIngTitle');
  const ingList = document.getElementById('baristaIngList');
  const stepsTitle = document.getElementById('baristaStepsTitle');
  const stepsList = document.getElementById('baristaStepsList');

  let activeRecipe = null;
  let selectedShots = 'double';

  function getIngredientLabel(id, lang) {
    const item = INGREDIENTS.find((i) => i.id === id);
    return item ? item.name[lang] : id;
  }

  function render() {
    if (!activeRecipe) return;
    const t = I18N[state.lang];
    const milkOpt = MILK_OPTIONS.find((m) => m.id === state.milkId) || MILK_OPTIONS[0];
    const m = activeRecipe.machine;
    const scaled = getScaledRecipe(activeRecipe, selectedShots);

    titleEl.textContent = activeRecipe.title[state.lang];
    closeBtn.textContent = t.baristaClose;
    speakBtn.hidden = !isSpeechSupported();
    speakBtn.textContent = `🔊 ${t.baristaSpeak}`;

    const frothDisplay =
      m.froth.setting === 'None'
        ? t.noFroth
        : `${m.froth.setting} (${scaled.milkMl} ml)`;
    const milkTypeDisplay =
      m.froth.setting === 'None' && scaled.milkMl === 0 ? '—' : milkOpt.machineMilkType;

    machinePanel.innerHTML = `
      <div class="machine-panel-top">
        <span>${t.machinePanelTitle}</span>
        <span>AE1051EU / AE1052EU</span>
      </div>
      <div class="machine-readout">
        <div class="readout-cell">
          <div class="readout-label">${t.lblProgram}</div>
          <div class="readout-value is-highlight">${scaled.program}</div>
        </div>
        <div class="readout-cell">
          <div class="readout-label">${t.lblVolume}</div>
          <div class="readout-value">${scaled.volumeMl} ml</div>
        </div>
        <div class="readout-cell">
          <div class="readout-label">${t.lblStrength}</div>
          <div class="readout-value">${m.strength}</div>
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
          <button class="shot-btn ${selectedShots === s.id ? 'is-active' : ''}" data-shot="${s.id}">
            <strong>${s.label}</strong>
            <span>${s.ml} ml</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    ingTitle.textContent = t.baristaIngredients;
    ingList.innerHTML = activeRecipe.ingredients
      .map((ing) => {
        const isEspresso = ing.id === 'beans_espresso' || ing.id === 'beans_filter';
        const label =
          ing.id === 'milk'
            ? milkOpt.name[state.lang]
            : getIngredientLabel(ing.id, state.lang);

        let amountText = scaleAmountText(ing.amount[state.lang], scaled.ratio);
        if (ing.id === 'milk' && scaled.milkMl > 0) {
          amountText = `${scaled.milkMl} ml`;
        } else if (
          isEspresso &&
          m.program !== 'Drip Coffee' &&
          m.program !== 'Cold Brew'
        ) {
          const shotWord =
            selectedShots === 'single'
              ? t.shotSingle
              : selectedShots === 'triple'
              ? t.shotTriple
              : t.shotDouble;
          amountText = `${scaled.shotMl} ml (${shotWord})`;
        }

        return `
          <div class="ing-chip-row">
            <span>${label}</span>
            <strong>${amountText}</strong>
          </div>
        `;
      })
      .join('');

    stepsTitle.textContent = t.baristaStepsTitle;
    stepsList.innerHTML = activeRecipe.steps
      .map(
        (step, idx) => `
          <div class="step-row">
            <span class="step-num">${idx + 1}</span>
            <div class="step-content">
              <p class="step-row-text">${scaleAmountText(step[state.lang], scaled.ratio)}</p>
            </div>
          </div>
        `
      )
      .join('');
  }

  function open(recipe) {
    activeRecipe = recipe;
    selectedShots = getDefaultShots(recipe);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    render();
  }

  function close() {
    stopSpeaking();
    activeRecipe = null;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', close);

  speakBtn.addEventListener('click', () => {
    if (!activeRecipe) return;
    const scaled = getScaledRecipe(activeRecipe, selectedShots);
    const allText = activeRecipe.steps
      .map((s, i) => `${i + 1}. ${scaleAmountText(s[state.lang], scaled.ratio)}`)
      .join(' ');
    speakText(allText, state.lang);
  });

  shotCard.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-shot]');
    if (!btn) return;
    selectedShots = btn.dataset.shot;
    render();
  });

  return { open, close, refresh: render };
}
