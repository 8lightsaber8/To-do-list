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

export default DOM;
