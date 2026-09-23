// UTM capture — runs sitewide. Captures utm_source (and related params) on
// landing and persists them for the session so the quote wizard can attach
// them to a submission regardless of which page the visitor arrived on.
// The quote-submission handling itself now lives in assets/js/quote-wizard.js.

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

  captureUtmParams();
})();
