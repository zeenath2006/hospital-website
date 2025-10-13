// ===============================
// HopeCare Hospital - script.js
// ===============================

// Function to handle contact form submission
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.querySelector('.contact-form');
  const successMsg = document.getElementById('success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple form validation
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        alert('Please fill in all fields before submitting.');
        return;
      }

      // Simulate sending message (In real application, connect with backend)
      console.log('Message Sent:', { name, email, message });

      // Show success message
      successMsg.style.display = 'block';

      // Reset form fields
      contactForm.reset();

      // Hide message after a few seconds
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 4000);
    });
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 50,
        behavior: 'smooth'
      });
    }
  });
});

// Highlight active navigation link on scroll
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const scrollPos = window.scrollY + 60;

  sections.forEach((section) => {
    const id = section.getAttribute('id');
    const link = document.querySelector(`nav a[href="#${id}"]`);

    if (section.offsetTop <= scrollPos && section.offsetTop + section.offsetHeight > scrollPos) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});
