// Сніг
const snow = document.getElementById('snow');
for (let i = 0; i < 50; i++) {
  const flake = document.createElement('span');
  const size = 2 + Math.random() * 5;
  flake.className = 'snow__flake';
  flake.style.cssText =
    `left:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
    `animation-duration:${6 + Math.random() * 8}s;animation-delay:-${Math.random() * 10}s`;
  snow.appendChild(flake);
}

// Побажання
const wishes = [
  'Нехай новий рік принесе тепло, добрі новини та сили на все задумане.',
  'Бажаю міцного здоров’я, світлих днів і людей, поруч з якими завжди затишно.',
  'Нехай усі плани збуваються, а перемога прийде швидше, ніж ми очікуємо.',
  'Миру, добра і приводів для щирої усмішки щодня!'
];
const wishEl = document.getElementById('wish');
let current = 0;
document.getElementById('wish-btn').addEventListener('click', () => {
  current = (current + 1) % wishes.length;
  wishEl.textContent = wishes[current];
});

// Відлік до 1 січня 2027
const target = new Date(2027, 0, 1);
function tick() {
  const diff = Math.max(0, target - new Date());
  const values = {
    days: Math.floor(diff / 864e5),
    hours: Math.floor(diff / 36e5) % 24,
    minutes: Math.floor(diff / 6e4) % 60,
    seconds: Math.floor(diff / 1e3) % 60
  };
  document.querySelectorAll('[data-unit]').forEach((el) => {
    el.textContent = values[el.dataset.unit];
  });
}
tick();
setInterval(tick, 1000);
