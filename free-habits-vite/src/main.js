import './style.css';
import { renderApp } from './template.js';
import { initApp } from './app.js';

// Render the app template
document.querySelector('#app').innerHTML = renderApp();

// Initialize the app logic
initApp();
