'use strict';

const DOM = {
  taskForm: document.querySelector('.task-form'),
  taskInput: document.querySelector('.task-input'),
  addButton: document.querySelector('.add-button'),

  filters: document.querySelector('.filters'),
  allFilters: document.querySelector('[data-filter="all"]'),
  activeFilters: document.querySelector('[data-filter="active"]'),
  completedFilters: document.querySelector('[data-filter="completed"]'),

  searchInput: document.querySelector('.search-input'),
  tasksList: document.querySelector('.tasks-list'),

  emptyTasksMessage: document.querySelector('#empty-tasks-message'),
  createFirstTaskMessage: document.querySelector('#create-first-task-message'),

  footer: {
    total: document.querySelector('.footer-total'),
    completed: document.querySelector('.footer-completed'),
    active: document.querySelector('.footer-active'),
  },
};

let state = {
  tasks: [],
  chosenFilter: 'all',
};

const priority = {
  high: 'High priority',
  medium: 'Medium priority',
  low: 'Low priority',
};

let editingTask = null;

// functions

function saveToLocalStorage() {
  localStorage.setItem('state', JSON.stringify(state));
}

function loadFromLocalStorage() {
  if (!localStorage.getItem('state')) return;

  state = JSON.parse(localStorage.getItem('state'));
}

function changeFooter() {
  const countOfCompletedTasks = state.tasks.filter(task => task.isCompleted).length;

  DOM.footer.total.textContent = 'Total: ' + state.tasks.length;

  DOM.footer.completed.textContent = 'Completed: ' + countOfCompletedTasks;

  DOM.footer.active.textContent = 'Active: ' + String(state.tasks.length - countOfCompletedTasks);
}

function createTaskElement(task) {
  const newTask = document.createElement('article');
  newTask.classList.add('task-card');
  newTask.dataset.id = task.id;
  newTask.innerHTML = ` <div class="task-main">
            <label class="checkbox">
              <input type="checkbox" />

              <span class="checkmark"></span>
            </label>

            <div class="task-content">
              <h3 class="task-title">${task.title}</h3>

              <div class="task-info">
                <span class="task-date">${task.createdAt}</span>

                <span class="priority ${task.priority}">${priority[task.priority]}</span>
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
          </div>`;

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

function render() {
  DOM.tasksList.textContent = '';

  renderFilters();

  const tasksToRender = getVisibleTasks();

  renderMessages(tasksToRender);

  if (tasksToRender.length === 0) return;

  DOM.emptyTasksMessage.classList.add('hidden');

  renderTasks(tasksToRender);
}

function createTask() {
  const task = {
    id: Date.now(),
    title: DOM.taskInput.value.trim(),
    isCompleted: false,
    priority: 'high',
    createdAt: new Date().toLocaleDateString(),
  };
  state.tasks.push(task);
}

function addTask(event) {
  event.preventDefault();

  if (DOM.taskInput.value.trim() === '') return;

  createTask();
  saveToLocalStorage();

  render();
  changeFooter();
  DOM.taskInput.value = '';
  DOM.taskInput.focus();
}

function getTaskByElement(elem) {
  const parentElemId = Number(elem.closest('.task-card').dataset.id);
  const task = state.tasks.find(value => value.id === parentElemId);
  return task;
}

function toggleTask(event) {
  const input = event.target;
  if (!input.matches('input[type="checkbox"]')) return;

  const task = getTaskByElement(input);

  task.isCompleted = !task.isCompleted;

  const taskElement = input.closest('.task-card');
  taskElement.classList.toggle('completed', task.isCompleted);

  saveToLocalStorage();
  changeFooter();
}

function changePriority(event) {
  const priorityButton = event.target;
  const task = getTaskByElement(priorityButton);

  if (priorityButton.classList.contains('high')) {
    priorityButton.classList.remove('high');
    priorityButton.classList.add('low');
    priorityButton.textContent = `${priority.low}`;
    task.priority = 'low';
  } else if (priorityButton.classList.contains('medium')) {
    priorityButton.classList.remove('medium');
    priorityButton.classList.add('high');
    priorityButton.textContent = `${priority.high}`;
    task.priority = 'high';
  } else if (priorityButton.classList.contains('low')) {
    priorityButton.classList.remove('low');
    priorityButton.classList.add('medium');
    priorityButton.textContent = `${priority.medium}`;
    task.priority = 'medium';
  }
  saveToLocalStorage();
}

function removeTask(event) {
  const removeElem = event.target.closest('.task-card');

  state.tasks = state.tasks.filter(value => value.id !== Number(removeElem.dataset.id));
  saveToLocalStorage();
  render();
  changeFooter();
}

function finishEditing(input, task) {
  let isSaved = false;

  function saveEdit() {
    if (isSaved) return;

    isSaved = true;

    const newText = input.value.trim();

    if (newText === '') {
      input.value = task.title;
    } else {
      task.title = newText;
    }

    const newTitle = document.createElement('h3');
    newTitle.className = 'task-title';
    newTitle.textContent = task.title;

    input.closest('.task-card').classList.remove('editing');

    input.replaceWith(newTitle);

    saveToLocalStorage();
    editingTask = null;
  }

  function cancelEdit() {
    if (isSaved) return;

    isSaved = true;

    const newTitle = document.createElement('h3');
    newTitle.className = 'task-title';
    newTitle.textContent = task.title;

    input.closest('.task-card').classList.remove('editing');

    input.replaceWith(newTitle);

    editingTask = null;
  }

  input.addEventListener('blur', saveEdit);

  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== 'Escape') return;

    if (event.key === 'Enter') {
      saveEdit();
    }

    if (event.key === 'Escape') {
      cancelEdit();
    }
  });
}

function editTitle(event) {
  if (editingTask !== null) return;

  const editButton = event.target.closest('.edit-button');

  const task = getTaskByElement(editButton);
  editingTask = task.id;

  const taskCard = editButton.closest('.task-card');
  taskCard.classList.add('editing');
  const title = taskCard.querySelector('.task-title');

  const input = document.createElement('input');
  input.type = 'text';
  input.value = title.textContent;
  input.className = 'edit-input';

  title.replaceWith(input);

  input.focus();

  finishEditing(input, task);
}

function handleClicks(event) {
  if (event.target.matches('.priority')) {
    changePriority(event);
  } else if (event.target.closest('.delete-button')) {
    removeTask(event);
  } else if (event.target.closest('.edit-button')) {
    editTitle(event);
  }
}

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

function handleFilters(event) {
  const filter = event.target.dataset.filter;

  if (!filter) return;

  state.chosenFilter = filter;

  saveToLocalStorage();
  render();
}

function getVisibleTasks() {
  const searchValue = DOM.searchInput.value.trim().toLowerCase();

  return state.tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchValue);
    const matchesFilter = shouldShowTask(task);

    return matchesSearch && matchesFilter;
  });
}

function searchTask() {
  render();
}

// events
DOM.taskForm.addEventListener('submit', addTask);
DOM.tasksList.addEventListener('change', toggleTask);
DOM.tasksList.addEventListener('click', handleClicks);
DOM.filters.addEventListener('click', handleFilters);
DOM.searchInput.addEventListener('input', searchTask);

loadFromLocalStorage();
render();
changeFooter();
