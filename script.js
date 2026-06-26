const STORAGE_KEY = 'cleaningChecklist';

const checkboxes = document.querySelectorAll('#checklist input[type="checkbox"]');
const progressEl = document.getElementById('progress');
const resetBtn = document.getElementById('reset-btn');
const total = checkboxes.length;

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveState() {
  const state = {};
  checkboxes.forEach(cb => {
    state[cb.dataset.task] = cb.checked;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function updateProgress() {
  const done = Array.from(checkboxes).filter(cb => cb.checked).length;
  if (done === total) {
    progressEl.textContent = '🎉 Alla städmoment är klara!';
    progressEl.classList.add('done');
  } else {
    progressEl.textContent = `${done} av ${total} uppgifter klara`;
    progressEl.classList.remove('done');
  }
}

function init() {
  const state = loadState();
  checkboxes.forEach(cb => {
    cb.checked = state[cb.dataset.task] === true;
  });
  updateProgress();
}

checkboxes.forEach(cb => {
  cb.addEventListener('change', () => {
    saveState();
    updateProgress();
  });
});

resetBtn.addEventListener('click', () => {
  checkboxes.forEach(cb => { cb.checked = false; });
  localStorage.removeItem(STORAGE_KEY);
  updateProgress();
});

init();
