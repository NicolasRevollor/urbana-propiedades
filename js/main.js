// ============================================
// main.js — Interactividad del sitio
// ============================================

// --- Menú hamburguesa (mobile) ---
function toggleMenu() {
  document.getElementById('navbar').classList.toggle('menu-open');
}
function closeMenu() {
  document.getElementById('navbar').classList.remove('menu-open');
}

// --- Navbar: agregar clase al hacer scroll ---
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// --- Resaltar link activo según sección visible ---
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -40% 0px',
  threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--color-black)'
          : '';
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// --- Animación de aparición al hacer scroll (fade-in) ---
const fadeElements = document.querySelectorAll(
  '.prop-card, .rental-group, .amenity-item, .park-card, .contact-item, .floor-row'
);

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObserver.observe(el);
});

// --- Formulario de contacto ---
function enviarFormulario() {
  const nombre   = document.getElementById('nombre').value.trim();
  const email    = document.getElementById('email').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const interes  = document.getElementById('interes').value;
  const mensaje  = document.getElementById('mensaje').value.trim();

  if (!nombre || !email) {
    alert('Por favor, complete su nombre y correo electrónico.');
    return;
  }

  // Aquí irá la lógica de envío cuando se conecte el backend
  alert(`¡Gracias, ${nombre}! Su consulta ha sido enviada. Nos pondremos en contacto pronto.`);

  // Limpiar formulario
  document.getElementById('nombre').value   = '';
  document.getElementById('email').value    = '';
  document.getElementById('telefono').value = '';
  document.getElementById('interes').value  = '';
  document.getElementById('mensaje').value  = '';
}
