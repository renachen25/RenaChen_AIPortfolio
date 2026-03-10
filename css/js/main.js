/* ============================================================
   ALEX RIVERA — PORTFOLIO
   main.js
   ============================================================ */

/* ── Custom Cursor ─────────────────────────────────────────── */
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');

let mouseX = 0, mouseY = 0;
let curX = 0, curY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

function animateCursor() {
  curX += (mouseX - curX) * 0.12;
  curY += (mouseY - curY) * 0.12;
  cursor.style.left = curX + 'px';
  cursor.style.top  = curY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effect
const hoverTargets = document.querySelectorAll('a, button, .project-card, .skill-tag');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover-active'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover-active'));
});


/* ── Navbar scroll ─────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });


/* ── Mobile nav ────────────────────────────────────────────── */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});

// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});


/* ── Scroll Reveal (Intersection Observer) ─────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stagger children in projects grid
      const card = entry.target;
      const delay = card.dataset.index ? parseInt(card.dataset.index) * 80 : 0;
      setTimeout(() => {
        card.classList.add('visible');
      }, delay);
      revealObserver.unobserve(card);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));


/* ── Skills stagger ────────────────────────────────────────── */
const skillTags = document.querySelectorAll('.skill-tag');
const skillsWrap = document.querySelector('.skills-wrap');

if (skillsWrap) {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillTags.forEach((tag, i) => {
          setTimeout(() => {
            tag.style.opacity = '1';
            tag.style.transform = 'translateY(0)';
          }, i * 70);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  // Set initial hidden state
  skillTags.forEach(tag => {
    tag.style.opacity = '0';
    tag.style.transform = 'translateY(20px)';
    tag.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.4s ease, color 0.4s ease, background 0.4s ease';
  });

  skillObserver.observe(skillsWrap);
}


/* ── Hero entrance ─────────────────────────────────────────── */
// Reveal hero elements immediately on load
window.addEventListener('load', () => {
  const heroEls = document.querySelectorAll('.hero .reveal');
  heroEls.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 200 + i * 150);
  });
});