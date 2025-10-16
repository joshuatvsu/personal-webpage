document.addEventListener('DOMContentLoaded', () => {
  const profileImage = document.querySelector('.profile-image');
  if (!profileImage) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        profileImage.classList.add('visible');
        observer.unobserve(profileImage);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(profileImage);
});