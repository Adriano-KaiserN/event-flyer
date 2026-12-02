// ---------- Image placeholders ----------
// If an image is missing, show the dashed placeholder box instead.
document.querySelectorAll('.slot').forEach(slot => {
  const img = slot.querySelector('img');
  const markMissing = () => slot.classList.add('missing');
  const markLoaded  = () => slot.classList.remove('missing');
  img.addEventListener('error', markMissing);
  img.addEventListener('load', markLoaded);
  if (img.complete && img.naturalWidth === 0) markMissing();
});

// ---------- Twinkling sparkles ----------
const flyer = document.getElementById('flyer');
const symbols = ['✦', '✧'];
for (let i = 0; i < 14; i++) {
  const s = document.createElement('i');
  s.className = 'sparkle';
  s.textContent = symbols[i % 2];
  s.style.top = Math.random() * 95 + '%';
  s.style.left = Math.random() * 95 + '%';
  s.style.fontSize = 12 + Math.random() * 16 + 'px';
  s.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';
  s.style.fontStyle = 'normal';
  flyer.appendChild(s);
}

// ---------- Confetti burst on load and on click ----------
const colors = ['#f5b82e', '#fff3b0', '#ff7a59', '#ffffff', '#4f7cff'];
function confetti(count = 40) {
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDuration = 2 + Math.random() * 2.5 + 's';
    c.style.animationDelay = Math.random() * 0.6 + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5500);
  }
}
window.addEventListener('load', () => confetti(50));
document.querySelector('.brand').addEventListener('click', () => confetti(60));