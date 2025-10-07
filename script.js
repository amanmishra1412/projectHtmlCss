const hamBurger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const overlay = document.getElementById('overlay');

hamBurger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    hamBurger.classList.toggle('active');
    overlay.classList.toggle('active');
});

closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    hamBurger.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    hamBurger.classList.remove('active');
    overlay.classList.remove('active');
});
