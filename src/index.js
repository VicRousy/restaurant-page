console.log("Restaurant page loaded!")

import loadHomePage from './home.js';
import loadMenuPage from './menu.js';
import loadContactPage from './contact.js'; 

loadHomePage();

document.getElementById('home-btn').addEventListener('click', () => {
  document.getElementById('content').innerHTML = '';
  loadHomePage();
});

document.getElementById('menu-btn').addEventListener('click', () => {
  document.getElementById('content').innerHTML = '';
  loadMenuPage();
});

document.getElementById('contact-btn').addEventListener('click', () => {
  document.getElementById('content').innerHTML = '';
  loadContactPage();
});