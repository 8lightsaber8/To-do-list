import DOM from './dom.js';
import state from './state.js';
import { saveToLocalStorage } from './storage.js';

function shouldShowTask(task) {
  if (state.chosenFilter === 'all') {
    return true;
  }

  if (state.chosenFilter === 'active') {
    return !task.isCompleted;
  }

  if (state.chosenFilter === 'completed') {
    return task.isCompleted;
  }
}

export function handleFilters(event) {
  const filter = event.target.dataset.filter;

  if (!filter) return false;

  state.chosenFilter = filter;

  saveToLocalStorage();

  return true;
}

export function getVisibleTasks() {
  const searchValue = DOM.searchInput.value.trim().toLowerCase();

  return state.tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchValue);
    const matchesFilter = shouldShowTask(task);

    return matchesSearch && matchesFilter;
  });
}
