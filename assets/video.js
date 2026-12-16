// Discourage casual saving of the demo video: no right-click menu, no drag-out.
document.querySelectorAll('video').forEach(function (v) {
  v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  v.addEventListener('dragstart', function (e) { e.preventDefault(); });
});
