// Runs before first paint (classic script: the admin page forbids inline scripts) to avoid a theme flash.
// Same theme as the player site: the admin's own choice if one was made here, otherwise the site's, otherwise dark (the site default).
try {
  var t = localStorage.getItem('rookery-admin:theme');
  if (t !== 'light' && t !== 'dark') t = localStorage.getItem('rookery:theme-hint');
  if (t !== 'light' && t !== 'dark') t = 'dark';
  document.documentElement.setAttribute('data-theme', t);
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute('content', t === 'dark' ? '#08130e' : '#f4efe2');
} catch (e) { /* ignore */ }
