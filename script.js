const cover = document.getElementById('cover');
const openBtn = document.getElementById('openBtn');

openBtn.addEventListener('click', function () {
  cover.classList.add('is-hidden');
  setTimeout(function () {
    document.getElementById('inicio').scrollIntoView({ behavior: 'smooth' });
  }, 420);
});
