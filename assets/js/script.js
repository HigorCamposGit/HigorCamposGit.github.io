const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.nav--mobile');
const navLinks = document.querySelectorAll('.menu__link');

function setMenuState(isOpen) {
  if (!menuToggle || !mobileNav) return;
  mobileNav.classList.toggle('hidden', !isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const isCurrentlyOpen = !mobileNav.classList.contains('hidden');
    setMenuState(!isCurrentlyOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const targetHref = link.getAttribute('href');
    navLinks.forEach((item) => {
      item.classList.toggle('active', item.getAttribute('href') === targetHref);
    });
  });
});