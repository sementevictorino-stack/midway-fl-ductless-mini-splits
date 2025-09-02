// Floating CTA always visible on scroll
window.addEventListener('scroll', function() {
  const cta = document.querySelector('.floating-cta');
  if (window.scrollY > 100) {
    cta.style.boxShadow = '0 8px 24px rgba(184,0,28,0.18)';
  } else {
    cta.style.boxShadow = '0 4px 16px rgba(26,0,51,0.2)';
  }
});
// Smooth scroll for nav links
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    if (this.hash) {
      e.preventDefault();
      document.querySelector(this.hash).scrollIntoView({ behavior: 'smooth' });
    }
  });
});
