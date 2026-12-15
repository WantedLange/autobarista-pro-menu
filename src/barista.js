import { I18N } from '../data/i18n.js';
import { INGREDIENTS, MILK_OPTIONS } from '../data/ingredients.js';
import { isSpeechSupported, speakText, stopSpeaking } from './speech.js';

export function createBaristaController(state) {
  const modal = document.getElementById('baristaModal');
  const titleEl = document.getElementById('baristaTitle');
  const closeBtn = document.getElementById('baristaClose');
  const speakBtn = document.getElementById('baristaSpeak');
  const machinePanel = document.getElementById('baristaMachinePanel');
  const progressEl = document.getElementById('baristaProgress');
  const stepKicker = document.getElementById('baristaStepKicker');
  const stepText = document.getElementById('baristaStepText');
  const timerBox = document.getElementById('baristaTimerBox');
  const timerClock = document.getElementById('baristaTimerClock');
  const timerStartBtn = document.getElementById('baristaTimerStart');
  const timerResetBtn = document.getElementById('baristaTimerReset');
  const ingTitle = document.getElementById('baristaIngTitle');
  const ingList = document.getElementById('baristaIngList');
  const prevBtn = document.getElementById('baristaPrev');
  const nextBtn = document.getElementById('baristaNext');

  let activeRecipe = null;
  let stepIndex = 0;
  let timerRemaining = 0;
  let timerInterval = null;

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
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

  function render() {
    if (!activeRecipe) return;
    const t = I18N[state.lang];
    const milkOpt = MILK_OPTIONS.find((m) => m.id === state.milkId) || MILK_OPTIONS[0];
    const steps = activeRecipe.steps;
    const step = steps[stepIndex];
    const m = activeRecipe.machine;

    titleEl.textContent = activeRecipe.title[state.lang];
    closeBtn.textContent = t.baristaClose;
    speakBtn.hidden = !isSpeechSupported();
    speakBtn.textContent = `🔊 ${t.baristaSpeak}`;

    const frothDisplay =
      m.froth.setting === 'None'
        ? t.noFroth
        : `${m.froth.setting} (${m.froth.milkMl} ml)`;
    const milkTypeDisplay =
      m.froth.setting === 'None' ? '—' : milkOpt.machineMilkType;

    machinePanel.innerHTML = `
      <div class="machine-panel-top">
        <span>${t.machinePanelTitle}</span>
        <span>AE1051EU / AE1052EU</span>
      </div>
      <div class="machine-readout">
        <div class="readout-cell">
          <div class="readout-label">${t.lblProgram}</div>
          <div class="readout-value is-highlight">${m.program}</div>
        </div>
        <div class="readout-cell">
          <div class="readout-label">${t.lblVolume}</div>
          <div class="readout-value">${m.volumeMl} ml</div>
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

    progressEl.innerHTML = steps
      .map((_, i) => {
        const cls = i < stepIndex ? 'is-done' : i === stepIndex ? 'is-current' : '';
        return `<div class="step-bar ${cls}"></div>`;
      })
      .join('');

    stepKicker.textContent = t.baristaStepOf
      .replace('{cur}', stepIndex + 1)
      .replace('{total}', steps.length);
    stepText.textContent = step[state.lang];

    clearTimer();
    if (step.timer && step.timer > 0) {
      timerRemaining = step.timer;
      timerBox.hidden = false;
      timerClock.textContent = formatTime(timerRemaining);
      timerStartBtn.textContent = t.baristaTimerStart;
      timerResetBtn.textContent = t.baristaTimerReset;
    } else {
      timerBox.hidden = true;
    }

    ingTitle.textContent = t.baristaIngredients;
    ingList.innerHTML = activeRecipe.ingredients
      .map((ing) => {
        const label =
          ing.id === 'milk'
            ? `${milkOpt.name[state.lang]}`
            : getIngredientLabel(ing.id, state.lang);
        return `
          <div class="ing-chip-row">
            <span>${label}</span>
            <strong>${ing.amount[state.lang]}</strong>
          </div>
        `;
      })
      .join('');

    prevBtn.textContent = t.baristaPrev;
    prevBtn.disabled = stepIndex === 0;
    nextBtn.textContent = stepIndex === steps.length - 1 ? t.baristaFinish : t.baristaNext;
  }

  function open(recipe) {
    activeRecipe = recipe;
    stepIndex = 0;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    render();
  }

  function close() {
    clearTimer();
    stopSpeaking();
    activeRecipe = null;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => {
    if (stepIndex > 0) {
      stepIndex--;
      stopSpeaking();
      render();
    }
  });
  nextBtn.addEventListener('click', () => {
    if (!activeRecipe) return;
    stopSpeaking();
    if (stepIndex < activeRecipe.steps.length - 1) {
      stepIndex++;
      render();
    } else {
      close();
    }
  });

  speakBtn.addEventListener('click', () => {
    if (!activeRecipe) return;
    speakText(activeRecipe.steps[stepIndex][state.lang], state.lang);
  });

  timerStartBtn.addEventListener('click', () => {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
      if (timerRemaining > 0) {
        timerRemaining--;
        timerClock.textContent = formatTime(timerRemaining);
      } else {
        clearTimer();
      }
    }, 1000);
  });

  timerResetBtn.addEventListener('click', () => {
    if (!activeRecipe) return;
    clearTimer();
    timerRemaining = activeRecipe.steps[stepIndex].timer || 0;
    timerClock.textContent = formatTime(timerRemaining);
  });

  return { open, close, refresh: render };
}
