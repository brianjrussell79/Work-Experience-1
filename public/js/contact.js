const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  const data = Object.fromEntries(new FormData(form));

  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();

    if (!result.ok) {
      throw new Error(result.error || 'Something went wrong.');
    }

    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--success');
  } catch (error) {
    statusEl.textContent = error.message || 'Something went wrong. Please email hello@calicomedia.co instead.';
    statusEl.classList.add('form-status--error');
  } finally {
    button.disabled = false;
  }
});

// Timestamp

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("formLoadTime").value = Date.now();
});




// Don't trust client-side validaction...
const formLoadTime = parseInt(req.body.formLoadTime, 10);
const elapsedSeconds =
  (Date.now() - formLoadTime) / 1000;

// Server-side:
const formLoadTime = parseInt(req.body.formLoadTime, 10);
const elapsedSeconds =
  (Date.now() - formLoadTime) / 1000;

// If filled in...(HP)
 const honeypotTriggered =
  req.body.website &&
  req.body.website.trim() !== ""; 

  // If submitted too quickly....(time check)
  const tooFast = elapsedSeconds < 3;

  // Drop silently...(if/either)
  if (honeypotTriggered || tooFast) {
    return resizeBy.json( {
      success: true, 
      message: "Thanks, we'll be in touch."
    });
  }

  // Valid submission...
  if (!honeypotTriggered && !tooFast) {
  await sendSupportEmail(formData);

  return res.json({
    success: true,
    message: "Thanks, we'll be in touch."
  });
}

document.querySelector(
  '[name="jsEnabled"]'
).value = "1";

// Server

const noJavascript =
  req.body.jsEnabled !== "1";

 const honeypotFilled =
  req.body.website?.trim() !== "";

const elapsedMs =
  Number(req.body.formElapsed || 0);

const submittedTooFast =
  elapsedMs < 3000; 

  // Spam

  const isSpam =
  honeypotFilled ||
  submittedTooFast;
  

  if (isSpam) {
  return res.json({
    success: true,
    message: "Thanks, we'll be in touch."
  });
}

// Accept Submission

if (!isSpam) {
  await sendSupportEmail(req.body);
}

Spam/Legit
return res.json({
  success: true,
  message: "Thanks, we'll be in touch."
});



const formStartTime = Date.now();
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  formData.append(
    "formElapsed",
    Date.now() - formStartTime
  );

 





















