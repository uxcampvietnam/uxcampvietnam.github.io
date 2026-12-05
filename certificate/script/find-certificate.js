/**
 * Find-your-certificate page: validate email only, no API fetch (data loads on certificate list page).
 */
(function initFindCertificatePage() {
  const form = document.getElementById("certificate-lookup-form");
  const emailInput = document.getElementById("certificate-email");
  const submitButton = document.getElementById("certificate-submit");
  const fieldError = document.getElementById("certificate-field-error");

  if (!form || !emailInput || !submitButton) {
    return;
  }

  // newly added event on 27/05/2026
  if (typeof mixpanel !== 'undefined') {
    mixpanel.track('view_find_certificate_page');
  }

  function clearFieldError() {
    if (fieldError) {
      fieldError.hidden = true;
      fieldError.textContent = "";
    }
    emailInput.removeAttribute("aria-invalid");
  }

  function showFieldError(message) {
    if (fieldError) {
      fieldError.hidden = false;
      fieldError.textContent = message;
    }
    emailInput.setAttribute("aria-invalid", "true");
  }

  function setSubmitting(isSubmitting) {
    submitButton.setAttribute("aria-busy", String(isSubmitting));
    submitButton.textContent = isSubmitting ? "Continuing…" : "Find certificate";
    emailInput.disabled = isSubmitting;
    submitButton.disabled = isSubmitting;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFieldError();

    const email = emailInput.value.trim();

    if (!email) {
      // newly added event on 27/05/2026
      if (typeof mixpanel !== 'undefined') {
        mixpanel.track('find_certificate_validation_failed', {
          reason: 'empty_email'
        });
      }
      showFieldError("Vợ iu nhập email vào đã.");
      return;
    }

    if (!isValidEmail(email)) {
      // newly added event on 27/05/2026
      if (typeof mixpanel !== 'undefined') {
        mixpanel.track('find_certificate_validation_failed', {
          email: email,
          reason: 'invalid_format'
        });
      }
      showFieldError("SOS, đây không phải là email mà??");
      return;
    }

    setSubmitting(true);
    clearPersistedCertificateId();
    persistCertificateEmail(email);

    // newly added event on 27/05/2026
    if (typeof mixpanel !== 'undefined') {
      mixpanel.track('find_certificate_submit', {
        email: email
      });
    }

    window.location.assign(buildCertificateListUrlByEmail(email));
  });

  window.addEventListener("pageshow", () => {
    setSubmitting(false);
  });

  emailInput.addEventListener("input", clearFieldError);
})();
