# To-Do List

A modern responsive To-Do List application built with **HTML, CSS, and JavaScript**.

The application allows users to create, edit, delete, search, and filter tasks, set task priorities, and track task progress.

## Live Demo

GitHub Pages:
https://8lightsaber8.github.io/to-do-list/

## Features

- Create, edit, and delete tasks
- Mark tasks as completed
- Set task priority:
  - High
  - Medium
  - Low
- Filter tasks:
  - All
  - Active
  - Completed
- Search tasks by title
- Task statistics
- Save tasks using `localStorage`
- Restore tasks after page reload
- Responsive design for different screen sizes
- XSS-safe task rendering
- Smooth UI interactions

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- ES Modules
- LocalStorage API

## Preview

![To-Do List Preview](./assets/screenshot.png)

## Project Structure

```text
To-Do-List/
│
├── index.html
├── styles.css
├── README.md
├── .gitignore
└── js/
    ├── main.js
    ├── dom.js
    ├── state.js
    ├── storage.js
    ├── constants.js
    ├── tasks.js
    ├── filters.js
    ├── render.js
    └── events.js
└── assets/
    └── screenshot.png
```

## How to Run

1. Clone the repository:

```bash
git clone https://github.com/8lightsaber8/to-do-list.git
```

2. Open the project folder.

3. Open index.html in your browser.

No additional installation required.

## Author

Created by **Danylo Nykytenko**
