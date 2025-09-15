<!-- Time of making this exercice (12:57 PM 9/8/2025)-->


// Script pour le menu hamburger et dropdown mobile
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const dropdownItems = documentSelectorAll('.nav-item.dropdown > .nav-link');
  
  // Toggle menu mobile
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
  });
  
  //Toggle dropdowns mobile
  dropdownItems.forEach(link => {
    link.addEventListener('click', e => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const dropdownMenu = link.nextElementSibling;
        dropdownMenu.classList.toggle('active');
      }
    });
  });
  
  // Form validation and submission simulation
  const form = document.getElementById('contactForm');
  const statusMessage = form.querySelector('.form-status');
  form.addEventListener('submit', e => {
    e.preventDefault();
    
    // Clear previous errors
    form.querySelectorAll('.error-message').forEach(span => (span.textContent = ''));
    let valid = true;
    
    //Validate name
    const nameInput = form.name;
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Le nom est requis.');
      valid = false;
    }
    
    // Validate email
    const emailInput = form.email;
    if (!emailInput.value.trim()) {
      showError(emailInput, 'L\'email est requis.');
      valid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      showError(emailInput, 'L\'email n\'est pas valide.');
      valid = false;
    }
    
    // Validate message
    const messageInput = form.message;
    if (!messageInput.value.trim()) {
      showError(messageInput, 'Le message est requis.');
      valid = false;
    }
    if (!valid) {
      statusMessage.textContent = '';
      return;
    }
    
    // Simulate sending form
    statusMessage.textyContant = 'Envoi en cours...';
    statusMessage.styleColor = '#00bfa6';
    setTimeout(() => {
      statusMessage.textContent = 'Merci pour votre message, je vous repondrai rapidement !';
      form.reset();
    } 1500);
  });
  function showError(input, message) {
    const errorSpan = input.parentElement.querySelector('.error-message');
    errorSpan.textContent = message;
  }
  function validateEmail(email) {
    // Simple regex email validation
    const re = /^[\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  }
});