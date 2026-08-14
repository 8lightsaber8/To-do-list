import state from './state.js';

export function saveToLocalStorage() {
  localStorage.setItem('state', JSON.stringify(state));
}

export function loadFromLocalStorage() {
  const savedState = localStorage.getItem('state');

  if (!savedState) return;

  try {
    const parsedState = JSON.parse(savedState);

    Object.assign(state, parsedState);
  } catch (error) {
    console.error('Failed to load state from localStorage:', error);

    state.tasks = [];
    state.chosenFilter = 'all';

    localStorage.removeItem('state');
  }
}
