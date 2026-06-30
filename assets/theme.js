// Theme JS adapted from original script.js
document.addEventListener('DOMContentLoaded', function () {
  const buttons = document.querySelectorAll('[data-toast]');
  const toast = document.querySelector('.toast');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      if (!toast) return;
      toast.textContent = button.getAttribute('data-toast') || 'Added';
      toast.classList.add('show');
      window.setTimeout(() => toast.classList.remove('show'), 2200);
    });
  });

  // Basic enhancement for product images in sticky scroll sections is omitted for theme simplicity.
});
