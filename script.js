document.querySelector(".full-Screen").addEventListener("click", function() {
  const elem = document.documentElement; // the whole page

  if (!document.fullscreenElement) {
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) { // Safari
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { // IE11
      elem.msRequestFullscreen();
    }
  } else {
    document.exitFullscreen();
  }
});









function updateClock() {
  const now = new Date();

  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');

  const day = now.getDate().toString().padStart(2, '0');
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const year = now.getFullYear();

  const time = `${hours}:${minutes}:${seconds}`;
  const date = `${day}-${month}-${year}`;

  document.getElementById("clock").innerHTML = `
    <time>${time}</time>
    <date>${date}</date>
  `;
}

updateClock();
setInterval(updateClock, 1000);
