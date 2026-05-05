// Navigation Toggle
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
});

links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
    });
});

// Image Slider
function slide(btn, dir) {
    const slides = btn.closest('.slider-wrapper').querySelector('.slides');
    const total = slides.children.length;
    const current = ((parseInt(slides.dataset.i || 0) + dir) + total) % total;
    slides.dataset.i = current;
    slides.style.transform = `translateX(-${current * 100}%)`;
}

// Art Commission modal
const modal = document.getElementById('modal');
const closeBtn = document.getElementById('closeCommissionModal');

document.querySelectorAll('.border-item').forEach(item => {
    item.addEventListener('click', () => modal.classList.add('open'));
});

closeBtn.addEventListener('click', () => modal.classList.remove('open'));

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
});

// Scroll Transition
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); 
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// Cursor Trail 
document.addEventListener('mousemove', e => {
  const paint = document.createElement('div');
  paint.classList.add('cursor-trail');
  paint.style.left = `${e.clientX}px`;
  paint.style.top  = `${e.clientY}px`;
  document.body.appendChild(paint);

  setTimeout(() => paint.remove(), 500);
});

