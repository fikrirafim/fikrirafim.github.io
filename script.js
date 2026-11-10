function toggleMenu() {
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('drawer');
  hamburger.classList.toggle('open');
  drawer.classList.toggle('open');
  document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
}

function closeMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('drawer').classList.remove('open');
  document.body.style.overflow = '';
}

function goToGallery(project) {
  window.location.href = 'gallery.html?project=' + encodeURIComponent(project);
}

function goToGame(game) {
  window.location.href = 'games.html?game=' + encodeURIComponent(game);
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    const button = contactForm.querySelector('.submit-btn');
    const status = document.getElementById('formStatus');
    const originalText = button.textContent;
    button.textContent = 'Sending...';
    button.disabled = true;
    status.textContent = '';
    status.className = 'form-status';
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });
      if (!response.ok) throw new Error('Failed');
      status.textContent = '✓ Message sent successfully. I\'ll get back to you soon!';
      status.classList.add('success');
      contactForm.reset();
    } catch (error) {
      status.textContent = '✗ Something went wrong. Please try again or email me directly.';
      status.classList.add('error');
    } finally {
      button.textContent = originalText;
      button.disabled = false;
    }
  });
}
