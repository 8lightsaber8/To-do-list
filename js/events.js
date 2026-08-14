import DOM from './dom.js';
import { addTask, toggleTask, handleClicks } from './tasks.js';
import { handleFilters } from './filters.js';
import { render } from './render.js';

export function setupEvents() {
  DOM.taskForm.addEventListener('submit', addTask);
  DOM.tasksList.addEventListener('change', toggleTask);
  DOM.tasksList.addEventListener('click', handleClicks);
  DOM.filters.addEventListener('click', event => {
    if (handleFilters(event)) {
      render();
    }
  });
  DOM.searchInput.addEventListener('input', render);
}
