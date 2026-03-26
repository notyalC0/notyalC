const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animate() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;

  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';

  requestAnimationFrame(animate);
}

animate();

// Typed effect
const lines = [
  'ADS @ IFBA · 2º semestre',
  'Flutter Developer',
  'Java Spring Boot Dev',
  'Anime enjoyer',
  'Manga reader',
  'Music lover',
];
let li = 0, ci = 0, deleting = false;
const el = document.getElementById('typed');
function type() {
  const cur = lines[li];
  if (!deleting) {
    el.textContent = cur.slice(0, ++ci);
    if (ci === cur.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    el.textContent = cur.slice(0, --ci);
    if (ci === 0) { deleting = false; li = (li + 1) % lines.length; }
  }
  setTimeout(type, deleting ? 45 : 80);
}
type();

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('section[id]'); // ← define antes
const navLinks = document.querySelectorAll('.nav-links a'); // ← define antes
let lastScrollY = window.scrollY;

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.remove('from-top', 'from-bottom');
      e.target.classList.add(lastScrollY < window.scrollY ? 'from-bottom' : 'from-top');

      void e.target.offsetWidth;

      requestAnimationFrame(() => {
        e.target.classList.add('visible');
      });
    } else {
      e.target.classList.remove('visible', 'from-top', 'from-bottom');
    }
  });
}, { threshold: 0.1 });

reveals.forEach(r => io.observe(r));

window.addEventListener('scroll', () => {
  lastScrollY = window.scrollY;

  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--lilac)' : '';
  });
});
