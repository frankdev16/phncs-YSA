const navButton = document.getElementById('nav-btn');
const navMenu = document.getElementById('nav-menu');
if (navButton && navMenu) {
    navButton.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        navButton.innerHTML = navMenu.classList.contains('open') ? '&#10005;' : '&#9776;';
    });
};