// Ionity Legal — apply the saved light/dark choice before first paint (CSP-safe: external, synchronous).
// © 2018–2026 Antwerp Designs | Ionity (Pty) Ltd — All Rights Reserved — TM · Policy 986 AED · Licence AED 900.
try {
  const t = localStorage.getItem('ionity-legal-theme');
  if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t;
} catch { /* storage blocked: stay light */ }
