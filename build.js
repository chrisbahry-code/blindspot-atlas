/* Blindspot Atlas, standalone site. No profile seed, no Claude features, file backup on. */
window.CBX_BUILD = { standalone: true, files: true, tag: '' };
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
