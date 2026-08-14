import DOM from './dom.js';
import state from './state.js';
import { saveToLocalStorage } from './storage.js';
import { priority } from './constants.js';
import { render, changeFooter } from './render.js';

let editingTask = null;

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

export function addTask(event) {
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

export function toggleTask(event) {
  const input = event.target;
  if (!input.matches('input[type="checkbox"]')) return;

  const task = getTaskByElement(input);

  task.isCompleted = !task.isCompleted;

  const taskElement = input.closest('.task-card');
  taskElement.classList.toggle('completed', task.isCompleted);

  saveToLocalStorage();
  changeFooter();
}

export function changePriority(event) {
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

export function removeTask(event) {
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

export function editTitle(event) {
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

export function handleClicks(event) {
  if (event.target.matches('.priority')) {
    changePriority(event);
  } else if (event.target.closest('.delete-button')) {
    removeTask(event);
  } else if (event.target.closest('.edit-button')) {
    editTitle(event);
  }
}
