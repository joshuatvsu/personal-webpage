// Simple script to highlight active nav link based on URL
document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('nav .nav-list li a');

  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath || (link.getAttribute('href') === 'index.html' && currentPath === '')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});


 