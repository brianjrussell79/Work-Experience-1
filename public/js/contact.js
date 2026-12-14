const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
const formStartTime = Date.now();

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

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = form.querySelector('button[type="submit"]');

  if (button) {
    button.disabled = true;
  }

  if (statusEl) {
    statusEl.textContent = "";
    statusEl.className = "form-status";
  }

  const data = Object.fromEntries(new FormData(form));
  data.formElapsed = String(Date.now() - formStartTime);

  const honeypot = form.querySelector('[name="website"]');
  const tooFast = Date.now() - formStartTime < 3000;

  if ((honeypot && honeypot.value) || tooFast) {
    form.reset();
    if (statusEl) {
      statusEl.textContent =
        "Thanks, we'll be in touch within one business day.";
      statusEl.classList.add("form-status--success");
    }
    if (button) button.disabled = false;

    return;
  }

  try {
    const response = await fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok || result.ok === false) {
      throw new Error(
        result.error || result.message || "Something went wrong.",
      );
    }

    form.reset();
    if (statusEl) {
      statusEl.textContent =
        "Thanks, we'll be in touch within one business day.";
      statusEl.classList.add("form-status--success");
    }
  } catch (error) {
    if (statusEl) {
      statusEl.textContent = error.message || "Something went wrong.";
      statusEl.classList.add("form-status--error");
    }
  } finally {
    if (button) button.disabled = false;
  }
});
