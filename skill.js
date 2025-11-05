$(document).keydown(function(e) {
  if (e.keyCode === 37) $('#flipbook').turn('previous'); // Left arrow
  if (e.keyCode === 39) $('#flipbook').turn('next');     // Right arrow
});
