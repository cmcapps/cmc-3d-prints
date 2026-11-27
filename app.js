'use strict';
function connection(){document.querySelector('.offline').style.display=navigator.onLine?'none':'block';}
window.addEventListener('online',connection);window.addEventListener('offline',connection);connection();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(console.error);
