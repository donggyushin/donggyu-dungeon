const album = document.querySelector('.album');
const pictures = album.querySelectorAll('.prints img');
const [prev, next] = album.querySelectorAll('button');
let current = 0;

function turn(step) {
  pictures[current].hidden = true;
  current = (current + step + pictures.length) % pictures.length;
  pictures[current].hidden = false;
  album.querySelector('b').textContent = pictures[current].dataset.place;
  album.querySelector('span').textContent = (current + 1) + ' / ' + pictures.length;
}

prev.addEventListener('click', () => turn(-1));
next.addEventListener('click', () => turn(1));
album.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') turn(-1);
  if (event.key === 'ArrowRight') turn(1);
});

const prints = album.querySelector('.prints');
let start;
prints.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
prints.addEventListener('touchend', event => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(36, Math.abs(end.clientY - start.clientY) * 1.5)) {
    turn(dx < 0 ? 1 : -1);
  }
  start = null;
});
