const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${index * 90}ms`;
  observer.observe(element);
});

// Ensure the existing logo artwork is clearly visible on the dark header/footer.
const brandContrastStyles = document.createElement('style');
brandContrastStyles.textContent = `
  .header .brand-logo {
    width: 190px !important;
    max-height: 74px !important;
    filter: brightness(0) invert(1) !important;
  }
  .footer .brand-logo {
    width: 150px !important;
    max-height: 60px !important;
    filter: brightness(0) invert(1) !important;
  }
  @media (max-width: 700px) {
    .header .brand-logo { width: 165px !important; max-height: 64px !important; }
    .footer .brand-logo { width: 130px !important; max-height: 52px !important; }
  }
`;
document.head.append(brandContrastStyles);
