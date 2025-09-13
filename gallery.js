// Open modal when clicking a gallery item
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const modalId = item.getAttribute('data-modal');
    const modal = document.getElementById(modalId);
    // Add the 'active' class to show the modal with animation
    modal.classList.add('active');
  });
});

// Close modal when clicking X
document.querySelectorAll('.close').forEach(btn => {
  btn.addEventListener('click', () => {
    const modal = btn.closest('.modal');
    // Remove the 'active' class to hide the modal with animation
    modal.classList.remove('active');
  });
});

// Close modal when clicking outside modal content
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    // Remove the 'active' class to hide the modal with animation
    e.target.classList.remove('active');
  }
});