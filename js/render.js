import DOM from './dom.js';
import state from './state.js';
import { getVisibleTasks } from './filters.js';
import { priority } from './constants.js';

function createTaskElement(task) {
  const newTask = document.createElement('article');

  newTask.classList.add('task-card');
  newTask.dataset.id = task.id;

  newTask.innerHTML = `
    <div class="task-main">
      <label class="checkbox">
        <input type="checkbox" />
        <span class="checkmark"></span>
      </label>

      <div class="task-content">
        <h3 class="task-title"></h3>

        <div class="task-info">
          <span class="task-date">${task.createdAt}</span>

          <span class="priority ${task.priority}">
            ${priority[task.priority]}
          </span>
        </div>
      </div>
    </div>

    <div class="task-actions">
      <button type="button" class="edit-button" aria-label="Edit task">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round">
          <path d="M12 20h9"></path>
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
        </svg>
      </button>

      <button type="button" class="delete-button" aria-label="Delete task">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
          <path d="M10 11v6"></path>
          <path d="M14 11v6"></path>
          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
        </svg>
      </button>
    </div>
  `;

  const title = newTask.querySelector('.task-title');
  title.textContent = task.title;

  const checkbox = newTask.querySelector('input[type="checkbox"]');

  checkbox.checked = task.isCompleted;

  newTask.classList.toggle('completed', task.isCompleted);

  DOM.tasksList.prepend(newTask);
}

function renderFilters() {
  const activeFilter = DOM.filters.querySelector('.active');
  activeFilter.classList.remove('active');

  const chosenFilter = DOM.filters.querySelector(`[data-filter="${state.chosenFilter}"]`);

  chosenFilter.classList.add('active');
}

function renderMessages(tasks) {
  const hasTasks = state.tasks.length > 0;
  const hasVisibleTasks = tasks.length > 0;

  DOM.createFirstTaskMessage.classList.toggle('hidden', hasTasks);
  DOM.emptyTasksMessage.classList.toggle('hidden', !hasTasks || hasVisibleTasks);
}

function renderTasks(tasks) {
  tasks.forEach(task => {
    createTaskElement(task);
  });
}

export function render() {
  DOM.tasksList.textContent = '';

  renderFilters();

  const tasksToRender = getVisibleTasks();

  renderMessages(tasksToRender);

  if (tasksToRender.length === 0) return;

  DOM.emptyTasksMessage.classList.add('hidden');

  renderTasks(tasksToRender);
}

export function changeFooter() {
  const countOfCompletedTasks = state.tasks.filter(task => task.isCompleted).length;

  DOM.footer.total.textContent = 'Total: ' + state.tasks.length;

  DOM.footer.completed.textContent = 'Completed: ' + countOfCompletedTasks;

  DOM.footer.active.textContent = 'Active: ' + String(state.tasks.length - countOfCompletedTasks);
}
