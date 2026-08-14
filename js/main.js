'use strict';

import { loadFromLocalStorage } from './storage.js';
import { setupEvents } from './events.js';
import { render, changeFooter } from './render.js';

loadFromLocalStorage();

setupEvents();

render();
changeFooter();
