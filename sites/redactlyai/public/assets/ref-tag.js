// Remembers the ?from= tag on the link a visitor arrived by (for example
// ?from=g2) so the free-trial form can send it with the trial request.
// Kept in this browser tab only (sessionStorage); nothing else is stored.
(function () {
  try {
    var t = new URLSearchParams(location.search).get('from');
    if (t && /^[A-Za-z0-9_-]{1,40}$/.test(t)) sessionStorage.setItem('rdct_from', t.toLowerCase());
  } catch (e) {}
})();
