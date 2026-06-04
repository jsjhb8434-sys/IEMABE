// ── SCROLL REVEAL ──
// Oculta las tarjetas inicialmente y las anima al entrar en pantalla

document.addEventListener('DOMContentLoaded', () => {

  const cards = document.querySelectorAll(
    '.mv-card, .valor-card, .act-card, .stat-card'
  );

  // Ocultar todas las tarjetas al inicio
  cards.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
  });

  // Observer para revelar al hacer scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(el => observer.observe(el));

});
