// UTM capture + quote form submission handling
// Captures utm_source (and related params) on landing, persists for the session,
// and submits the /request-a-quote/ form to the serverless CRM proxy.

(function () {
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  var STORAGE_KEY = 'qm_utm_params';

  function captureUtmParams() {
    var params = new URLSearchParams(window.location.search);
    var found = {};
    var hasAny = false;
    UTM_KEYS.forEach(function (key) {
      var value = params.get(key);
      if (value) {
        found[key] = value;
        hasAny = true;
      }
    });
    if (hasAny) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
      } catch (e) {
        /* sessionStorage unavailable — non-fatal */
      }
    }
    return hasAny ? found : readStoredUtmParams();
  }

  function readStoredUtmParams() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  var utmParams = captureUtmParams();

  function fillHiddenUtmField(form) {
    var existing = form.querySelector('input[name="utm_source"]');
    if (existing && !existing.value) {
      existing.value = utmParams.utm_source || window.location.hostname;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form[data-utm-fill]').forEach(fillHiddenUtmField);

    var quoteForm = document.querySelector('form[data-quote-form]');
    if (!quoteForm) return;

    var statusEl = quoteForm.querySelector('.form-status');
    var submitBtn = quoteForm.querySelector('.btn-submit');

    quoteForm.addEventListener('submit', function (evt) {
      evt.preventDefault();

      var formData = new FormData(quoteForm);
      var payload = Object.fromEntries(formData.entries());
      payload.utm_source = utmParams.utm_source || payload.utm_source || window.location.hostname;

      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      fetch('/api/submit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          });
        })
        .then(function (result) {
          if (!result.ok) {
            throw new Error((result.data && result.data.error) || 'Submission failed.');
          }
          quoteForm.reset();
          if (statusEl) {
            statusEl.className = 'form-status is-visible is-success';
            statusEl.textContent = "Thanks — we've got your request. We'll call you back the next business day.";
          }
        })
        .catch(function (err) {
          if (statusEl) {
            statusEl.className = 'form-status is-visible is-error';
            statusEl.textContent = err.message || 'Something went wrong. Please call (866) 958-8773 instead.';
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send My Quote Request';
          }
        });
    });
  });
})();
