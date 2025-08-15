const form = document.getElementById('loginForm');
const idInput = document.getElementById('identifier');
const passInput = document.getElementById('password');
const toggleBtn = document.querySelector('.toggle-pass');

toggleBtn.addEventListener('click', () => {
  const isHidden = passInput.type === 'password';
  passInput.type = isHidden ? 'text' : 'password';
  toggleBtn.textContent = isHidden ? 'Hide' : 'Show';
  toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
});

// tiny client-side validation demo (no real auth)
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const idVal = idInput.value.trim();
  const pwVal = passInput.value.trim();

  if (!idVal || !pwVal) {
    alert('Please enter both username/email/phone and password.');
    return;
  }

  if (pwVal.length < 6) {
    alert('Password should be at least 6 characters.');
    return;
  }

  // Demo only
  alert('Form submitted (demo). Implement real auth on the server.');
});

// optional: forgot action
document.getElementById('forgot').addEventListener('click', (e) => {
  e.preventDefault();
  alert('Password recovery flow goes here (demo).');
});
