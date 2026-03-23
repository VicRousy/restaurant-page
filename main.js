/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst loadContactPage = () => {\r\n  const content = document.getElementById('content');\r\n  content.innerHTML = '';\r\n\r\n  const div = document.createElement('div');\r\n  div.style.cssText = `\r\n    max-width: 600px;\r\n    margin: 60px auto;\r\n    text-align: center;\r\n    font-family: Georgia, serif;\r\n  `;\r\n\r\n  div.innerHTML = `\r\n    <h1 style=\"color:#b8860b; margin-bottom:40px;\">Contact Us 📞</h1>\r\n    <div style=\"background:white; padding:40px; border-radius:12px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);\">\r\n      <p style=\"font-size:18px; margin-bottom:16px;\">📍 123 Golden Street, Food City</p>\r\n      <p style=\"font-size:18px; margin-bottom:16px;\">📞 +1 (555) 123-4567</p>\r\n      <p style=\"font-size:18px; margin-bottom:16px;\">📧 hello@goldenfork.com</p>\r\n      <p style=\"font-size:18px;\">🕐 Open daily 12pm - 10pm</p>\r\n    </div>\r\n  `;\r\n\r\n  content.appendChild(div);\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadContactPage);\n\n//# sourceURL=webpack://restaurant-page/./src/contact.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst loadHomePage = () => {\r\n  const content = document.getElementById('content');\r\n  content.innerHTML = '';\r\n\r\n  const div = document.createElement('div');\r\n  div.style.cssText = `\r\n    max-width: 800px;\r\n    margin: 60px auto;\r\n    text-align: center;\r\n    font-family: Georgia, serif;\r\n  `;\r\n\r\n  div.innerHTML = `\r\n    <h1 style=\"font-size: 48px; color: #b8860b; margin-bottom: 20px;\">Welcome to The Golden Fork 🍴</h1>\r\n    <img src=\"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700\" style=\"width:100%; border-radius:12px; margin-bottom:24px;\">\r\n    <p style=\"font-size: 18px; color: #555; margin-bottom: 12px;\">Experience the finest dining in the city. Our chefs craft every dish with passion and the freshest ingredients.</p>\r\n    <p style=\"font-size: 16px; color: #888;\">🕐 Open daily from 12pm - 10pm</p>\r\n  `;\r\n\r\n  content.appendChild(div);\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadHomePage);\n\n//# sourceURL=webpack://restaurant-page/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\nconsole.log(\"Restaurant page loaded!\")\r\n\r\n;\r\n\r\n \r\n\r\n(0,_home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\r\n\r\ndocument.getElementById('home-btn').addEventListener('click', () => {\r\n  document.getElementById('content').innerHTML = '';\r\n  (0,_home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\r\n});\r\n\r\ndocument.getElementById('menu-btn').addEventListener('click', () => {\r\n  document.getElementById('content').innerHTML = '';\r\n  (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\r\n});\r\n\r\ndocument.getElementById('contact-btn').addEventListener('click', () => {\r\n  document.getElementById('content').innerHTML = '';\r\n  (0,_contact_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\r\n});\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst loadMenuPage = () => {\r\n  const content = document.getElementById('content');\r\n  content.innerHTML = '';\r\n\r\n  const div = document.createElement('div');\r\n  div.style.cssText = `\r\n    max-width: 800px;\r\n    margin: 60px auto;\r\n    font-family: Georgia, serif;\r\n  `;\r\n\r\n  div.innerHTML = `\r\n    <h1 style=\"text-align:center; color:#b8860b; margin-bottom:40px;\">Our Menu 🍽️</h1>\r\n    \r\n    <div style=\"margin-bottom:32px;\">\r\n      <h2 style=\"border-bottom: 2px solid #b8860b; padding-bottom:8px; margin-bottom:16px;\">Starters</h2>\r\n      <div style=\"display:flex; justify-content:space-between; margin-bottom:8px;\"><span>Garlic Bread</span><span>$5</span></div>\r\n      <div style=\"display:flex; justify-content:space-between;\"><span>Soup of the Day</span><span>$7</span></div>\r\n    </div>\r\n\r\n    <div style=\"margin-bottom:32px;\">\r\n      <h2 style=\"border-bottom: 2px solid #b8860b; padding-bottom:8px; margin-bottom:16px;\">Mains</h2>\r\n      <div style=\"display:flex; justify-content:space-between; margin-bottom:8px;\"><span>Grilled Salmon</span><span>$22</span></div>\r\n      <div style=\"display:flex; justify-content:space-between;\"><span>Ribeye Steak</span><span>$35</span></div>\r\n    </div>\r\n\r\n    <div style=\"margin-bottom:32px;\">\r\n      <h2 style=\"border-bottom: 2px solid #b8860b; padding-bottom:8px; margin-bottom:16px;\">Desserts</h2>\r\n      <div style=\"display:flex; justify-content:space-between; margin-bottom:8px;\"><span>Chocolate Lava Cake</span><span>$9</span></div>\r\n      <div style=\"display:flex; justify-content:space-between;\"><span>Ice Cream</span><span>$6</span></div>\r\n    </div>\r\n  `;\r\n\r\n  content.appendChild(div);\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (loadMenuPage);\n\n//# sourceURL=webpack://restaurant-page/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;