'use strict';

const bookingForm = document.getElementById('bookingForm');

if (!bookingForm) { /* Not on contact page */ }
else {

  
  const validators = {
    'full-name':    { group: 'group-name',    validate: val => val.trim().length >= 3 },
    'email':        { group: 'group-email',   validate: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) },
    'phone':        { group: 'group-phone',   validate: val => /^[6-9]\d{9}$/.test(val.replace(/\s/g, '')) },
    'destination':  { group: 'group-destination', validate: val => val !== '' },
    'travelers':    { group: 'group-travelers', validate: val => parseInt(val, 10) >= 1 },
    'travel-date':  { group: 'group-travel-date', validate: val => {
      if (!val) return false;
      return new Date(val) > new Date();
    }},
  };

  
  function setError(groupId, hasError) {
    const group = document.getElementById(groupId);
    if (!group) return;
    if (hasError) {
      group.classList.add('error');
    } else {
      group.classList.remove('error');
    }
  }

  
  Object.entries(validators).forEach(([fieldId, config]) => {
    const field = document.getElementById(fieldId);
    if (!field) return;

    field.addEventListener('blur', () => {
      const isValid = config.validate(field.value);
      setError(config.group, !isValid);
    });

    // Clear error on input
    field.addEventListener('input', () => {
      if (document.getElementById(config.group)?.classList.contains('error')) {
        const isValid = config.validate(field.value);
        if (isValid) setError(config.group, false);
      }
    });
  });

  
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;

    Object.entries(validators).forEach(([fieldId, config]) => {
      const field = document.getElementById(fieldId);
      if (!field) return;
      const isValid = config.validate(field.value);
      setError(config.group, !isValid);
      if (!isValid) isFormValid = false;
    });

    if (!isFormValid) {
      // Scroll to first error
      const firstError = bookingForm.querySelector('.form-group.error');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    
    const submitBtn = document.getElementById('form-submit-btn');
    if (submitBtn) {
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;
    }

    // Simulate network delay then redirect
    setTimeout(() => {
      window.location.href = 'success.html';
    }, 1200);
  });

}
