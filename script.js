// ── MOBILE MENU ──
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');
const header     = document.getElementById('header');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuToggle.innerHTML = navLinks.classList.contains('open')
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

function closeMenu() {
  navLinks.classList.remove('open');
  menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
}

// ── STICKY HEADER + SCROLL REVEAL ──
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);

  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
});

// Trigger reveal check on load (for sections already in view)
setTimeout(() => {
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}, 100);

// ── TYPING ANIMATION ──
const texts = ['ECE Student', 'Cloud Computing Enthusiast', 'AI & ML Learner'];
let ti = 0, ci = 0, deleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const current = texts[ti];
  typingEl.textContent = deleting
    ? current.substring(0, ci--)
    : current.substring(0, ci++);

  if (!deleting && ci > current.length) {
    deleting = true;
    setTimeout(type, 1200);
    return;
  }

  if (deleting && ci < 0) {
    deleting = false;
    ti = (ti + 1) % texts.length;
    ci = 0;
  }

  setTimeout(type, deleting ? 45 : 95);
}

type();