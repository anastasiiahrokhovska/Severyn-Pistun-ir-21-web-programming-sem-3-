// The menu itself opens with pure CSS (checkbox).
// This script only closes it after a click on a link, so the chosen section is visible.
const menuState = document.getElementById('menu-state');

document.querySelectorAll('.main-menu__link').forEach((link) => {
  link.addEventListener('click', () => {
    menuState.checked = false;
  });
});
