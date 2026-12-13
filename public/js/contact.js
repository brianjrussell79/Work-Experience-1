const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
if (form) {
const formStartTime = Date.now();
}
document.addEventListener("DOMContentLoaded", () => {
  const loadTime = form.querySelector('[name="formLoadTime"]');
  const jsEnabled = form.querySelector('[name="jsEnabled"]');

  if (loadTime) {
    loadTime.value = String(formStartTime);
  }

  if (jsEnabled) {
    jsEnabled.value = "1";
  }
});

  form.addEventListener("submit"), async (event) => {
    event.preventDefault();
  }
    
const button = form.querySelector('button[type="submit"]');

if (button) {
  button.disabled = true;
}

if (statusEl) {
  statusEl.textContent = "";
  statusEl.className = "form-status";
}

const data = Object.fromEntries(new FormData(form));
const honeypot = form.querySelector('[name="website"]');
const tooFast = Date.now() - formStartTime < 3000;

if (honeypot.value || tooFast) {
  // pretend it worked, but never send
  form.reset();
  statusEl.textContent = "Thanks, we'll be in touch within one business day.";
  statusEl.classList.add("form-status--success");
  if (button) button.disabled = false;
  return;
}