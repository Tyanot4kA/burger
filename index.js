const burger = document.getElementById('burgerBtn');
const menu = document.getElementById('mobileMenu');
const close = document.getElementById('closeBtn');

burger.addEventListener('click', () => {
  menu.classList.add('active');
  document.body.style.overflow = 'hidden';
});

close.addEventListener('click', () => {
  menu.classList.remove('active');
  document.body.style.overflow = '';
});
