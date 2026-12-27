// Ionity Legal — one-page hub for license / policy / compliance / governance / popia / gdpr / legal / terms.
// © 2018–2026 Antwerp Designs | Ionity (Pty) Ltd — All Rights Reserved — TM · Policy 986 AED · Licence AED 900.
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const ENTITY = 'Ionity Global (Pty) Ltd';
  const FOUNDER = 'Johan Wilhelm van Antwerp';
  const MAIL = 'legal@ionity.co.za';

  // ── Theme toggle ──────────────────────────────────────────────────────────
  const themeBtn = $('#btn-theme');
  function syncTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    if (themeBtn) themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  syncTheme();
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('ionity-legal-theme', next); } catch {}
    syncTheme();
  });

  // ── Antigravity field (soft drifting particles, TaxPilot sign-in look) ────
  const canvas = $('#field');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, pts = [], raf = 0, t0 = performance.now();
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(26, Math.min(64, Math.round((w * h) / 26000)));
      pts = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 0.9 + Math.random() * 2.1, a: 0.10 + Math.random() * 0.22,
        vx: (Math.random() - 0.5) * 0.16, vy: -0.05 - Math.random() * 0.16,
        hue: i % 3 === 0 ? '0,179,156' : '87,70,227', ph: Math.random() * 6.28
      }));
    }
    function draw(now) {
      const dark = document.documentElement.dataset.theme === 'dark';
      ctx.clearRect(0, 0, w, h);
      const t = (now - t0) / 1000;
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx + Math.sin(t * 0.25 + p.ph) * 0.12;
          p.y += p.vy;
          if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
          if (p.x < -12) p.x = w + 12; else if (p.x > w + 12) p.x = -12;
        }
        const pulse = 0.75 + 0.25 * Math.sin(t * 0.9 + p.ph);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = 'rgba(' + p.hue + ',' + (p.a * pulse * (dark ? 0.9 : 1)).toFixed(3) + ')';
        ctx.fill();
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d2 = dx * dx + dy * dy;
        if (d2 < 15000) {
          ctx.strokeStyle = 'rgba(87,70,227,' + ((1 - d2 / 15000) * (dark ? 0.10 : 0.07)).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
    }
    function loop(now) { draw(now); raf = requestAnimationFrame(loop); }
    function start() {
      cancelAnimationFrame(raf);
      if (reduce) { draw(t0); return; }
      raf = requestAnimationFrame(loop);
    }
    size(); start();
    let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { size(); start(); }, 150); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else start(); });
  }

  // ── Clause cards: reveal the full operative clause in place ───────────────
  $$('.card .more[aria-expanded]').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.card');
      const open = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.firstChild.textContent = open ? 'Hide clause ' : 'Read clause ';
    });
  });

  // ── Documents shared by every legal host ──────────────────────────────────
  const P = (t) => '<p>' + t + '</p>';
  const H = (n, t) => '<h3><span class="n">' + n + '</span>' + t + '</h3>';
  const UL = (items) => '<ul>' + items.map(i => '<li>' + i + '</li>').join('') + '</ul>';
  const NOTE = (t) => '<div class="note">' + t + '</div>';

  const DOCS = {
    popia: {
      eyebrow: 'POPIA · South Africa',
      title: 'Protection of Personal Information Act 4 of 2013',
      url: 'https://popia.ionity.co.za/',
      body: () =>
        NOTE('<b>Information Officer register.</b> ' + ENTITY + ', grown from Antwerp Designs (est. 2018), Roodepoort, Gauteng, 1724, South Africa. Information Officer: ' + FOUNDER + ' (Director &amp; Founder). Deputy Information Officers are appointed in writing and registered with the Information Regulator (South Africa). Contact: <a href="mailto:' + MAIL + '">' + MAIL + '</a>.') +
        H('01', 'Purpose of this notice') + P('This notice explains how ' + ENTITY + ' (&ldquo;Ionity&rdquo;, &ldquo;we&rdquo;) processes personal information in line with the eight conditions for lawful processing in the Protection of Personal Information Act 4 of 2013 (POPIA) and the Promotion of Access to Information Act 2 of 2000 (PAIA). It covers every Ionity website, product and service unless a product page carries a more specific notice (for example sally.ionity.co.za, scope.ionity.co.za, taxpilot.co.za).') +
        H('02', 'What we collect and why') + UL([
          '<b>Identity &amp; contact data</b> — name, email, telephone, company, registration number: to answer enquiries, conclude and perform contracts and meet FICA obligations.',
          '<b>Account &amp; usage data</b> — login identifiers, device, IP address, pages and features used: to operate, secure and improve the services.',
          '<b>Transaction data</b> — invoices, orders, licence and policy acknowledgements: to administer billing and prove compliance.',
          '<b>Communications</b> — emails, messages, support tickets and forms: to respond and keep an audit trail.',
          '<b>Special personal information</b> — only where you volunteer it or the law requires it (for example identity documents for onboarding). We never sell personal information.'
        ]) +
        H('03', 'Lawful basis') + P('We process personal information only where one of the POPIA section 11 grounds applies: your consent, performance of a contract, compliance with a legal obligation (FICA, tax, company law), protection of a legitimate interest, or because the information is necessary for a purpose you have agreed to.') +
        H('04', 'With whom we share it') + UL([
          '<b>Cloud &amp; hosting providers</b> — Cloudflare (edge network, DNS, Workers), Google Cloud / Firebase (databases, functions, storage hosted in Johannesburg, africa-south1, where enabled) and GitHub (source hosting). Each is bound by a data-processing agreement.',
          '<b>Professional advisers</b> — accountants, auditors, attorneys and insurers where necessary.',
          '<b>Authorities</b> — only where the law compels disclosure (for example a SARS or court order).',
          '<b>Cross-border transfers</b> — under POPIA section 72 we only transfer personal information outside the Republic if the recipient is subject to a law or binding agreement providing an adequate level of protection, or one of the section 72 exceptions applies.'
        ]) +
        H('05', 'Security safeguards') + P('We apply appropriate, reasonable technical and organisational measures: TLS in transit, encryption at rest, least-privilege access, MFA on administrative accounts, hash-chained audit logs, secure software development and regular reviews. Where a security compromise affects your personal information we notify you and the Information Regulator as soon as reasonably possible, in line with section 22.') +
        H('06', 'Retention') + P('Personal information is kept only for as long as necessary for the purpose for which it was collected, or as required by law (for example the Companies Act 71 of 2008, the Tax Administration Act 28 of 2011 and FICA), after which it is securely destroyed or de-identified.') +
        H('07', 'Your rights') + UL([
          'Be told whether we hold personal information about you, and to receive a copy (section 23).',
          'Request correction of inaccurate information (section 24).',
          'Request deletion or destruction of information that is no longer authorised to be retained (section 24).',
          'Object to processing on reasonable grounds (section 11(3)).',
          'Withdraw consent at any time, without affecting prior lawful processing.',
          'Lodge a complaint with the Information Regulator (South Africa): <a href="mailto:complaints.IR@justice.gov.za">complaints.IR@justice.gov.za</a> · <a href="tel:+27100235010">010 023 5010</a> · <a href="https://inforegulator.org.za" target="_blank" rel="noopener">inforegulator.org.za</a>.'
        ]) +
        H('08', 'Requests &amp; PAIA') + P('To exercise any right, email <a href="mailto:' + MAIL + '">' + MAIL + '</a> with the subject &ldquo;POPIA request&rdquo;. We respond within 30 days. The PAIA manual may be requested from the same address. No fee is charged for lodging a request; fees for copies may be charged at cost.'),
    },
    gdpr: {
      eyebrow: 'GDPR · European Union / UK',
      title: 'General Data Protection Regulation (EU) 2016/679',
      url: 'https://gdpr.ionity.co.za/',
      body: () =>
        NOTE('<b>Controller.</b> ' + ENTITY + ', Roodepoort, Gauteng, 1724, South Africa — <a href="mailto:' + MAIL + '">' + MAIL + '</a>. For EU/UK data subjects the contact point for privacy matters is the same address; where required by Article 27 a representative is named in the applicable contract. Our edge network terminates EU/UK traffic at Cloudflare data centres.') +
        H('01', 'Scope &amp; role') + P('This notice applies when you visit our websites, use our products or do business with ' + ENTITY + ' and your personal data falls within the territorial scope of the GDPR (Article 3). We are the controller for data we collect about you; where we process data on behalf of a customer we are a processor acting under Article 28 instructions and a data-processing agreement.') +
        H('02', 'Categories &amp; purposes') + UL([
          'Identity and contact details — enquiries, contracts, invoicing, account administration (Article 6(1)(b)).',
          'Technical data — IP address, device, browser, log data, cookie identifiers — security, fraud prevention, reliability and, with consent, analytics (Article 6(1)(a)/(f)).',
          'Usage and interaction data — improving products and support (Article 6(1)(f)).',
          'Compliance records — lawful obligations such as tax, accounting and anti-money-laundering (Article 6(1)(c)).'
        ]) +
        H('03', 'Your rights') + UL([
          'Right of access (Article 15) and portability (Article 20).',
          'Right to rectification (Article 16) and erasure (Article 17).',
          'Right to restriction of processing (Article 18) and to object (Article 21).',
          'Right to withdraw consent at any time (Article 7(3)).',
          'Right not to be subject to a decision based solely on automated processing where it produces legal or similarly significant effects (Article 22).',
          'Right to lodge a complaint with a supervisory authority (Article 77) — for example the UK Information Commissioner&rsquo;s Office (<a href="https://ico.org.uk" target="_blank" rel="noopener">ico.org.uk</a>) or your member-state authority.'
        ]) +
        H('04', 'Transfers') + P('Where personal data from the EU/UK is transferred to South Africa we rely on an adequacy decision (the European Commission adopted an adequacy decision for the United Kingdom; South Africa is undertaken by contract), or on the European Commission&rsquo;s Standard Contractual Clauses (2021/914) together with a transfer-impact assessment under Article 44 and the Schrems II jurisprudence. The UK Addendum is incorporated where applicable.') +
        H('05', 'Retention &amp; security') + UL([
          'Retention: only as long as needed for the purposes stated above or as required by law (tax, accounting, contract performance).',
          'Security: Article 32 measures — TLS 1.2+, encryption at rest, access control, MFA, monitoring, incident response.',
          'Breach notification: without undue delay and no later than 72 hours after becoming aware, where feasible (Article 33), and to data subjects without undue delay where the risk is high (Article 34).',
          'Sub-processors: listed in our DPA; we impose the same protection and give notice of changes.'
        ]) +
        H('06', 'Cookies &amp; consent') + P('We use strictly necessary cookies to remember your light/dark and consent choices. Optional cookies (analytics) are off until you consent. No advertising trackers are run by default. See also <a href="https://www.ionity.co.za/cookies.html" target="_blank" rel="noopener">ionity.co.za/cookies.html</a>.') +
        H('07', 'Complaints &amp; contact') + P('Email <a href="mailto:' + MAIL + '">' + MAIL + '</a> with the subject &ldquo;GDPR request&rdquo;. We respond within one month (Article 12(3)). You may also complain to your local supervisory authority.')
    },
    legal: {
      eyebrow: 'Legal hub',
      title: 'Legal notices, disclaimers &amp; entity information',
      url: 'https://legal.ionity.co.za/',
      body: () =>
        NOTE('<b>Legal notice.</b> This site is operated by ' + ENTITY + ', grown from Antwerp Designs (est. 2018), Roodepoort, Gauteng, 1724, South Africa. Proprietor: ' + FOUNDER + '. ' + ENTITY + ' is wholly independent of and unaffiliated with the European electric-vehicle charging network IONITY GmbH (ionity.eu).') +
        H('01', 'Entity') + P(ENTITY + ' (registration and VAT details on request) is a South African private company trading as &ldquo;Ionity Global&rdquo; and &ldquo;Antwerp Designs&rdquo;. Contact: <a href="mailto:' + MAIL + '">' + MAIL + '</a> · <a href="tel:+27646999877">+27 64 699 9877</a>.') +
        H('02', 'Intellectual property') + P('All content on ionity.co.za and its subdomains — text, designs, logos, wordmarks, software, source code, documentation, audio-visual material and databases — is owned by ' + ENTITY + ' or its licensors and protected by South African and international copyright and trademark law. &ldquo;Ionity&rdquo;, &ldquo;IONITY&rdquo;, &ldquo;AEDi&rdquo;, &ldquo;ProGramerly&rdquo;, &ldquo;Sally&rdquo;, &ldquo;TaxPilot&rdquo; and the IONITY node mark are trademarks of ' + ENTITY + '. All rights reserved unless a licence expressly says otherwise (see <a href="https://license.ionity.co.za/">Licence AED 900</a>).') +
        H('03', 'Open software statement') + P('Ionity is for <b>open software</b> and <b>freeware</b>. We ship code publicly where we can. <b>Non-development is open source unless stated</b>: products, builds and assets are not open source unless a repository, file header or licence page says so. Third-party components keep their own licences (MIT, Apache-2.0, BSD, GPL where noted).') +
        H('04', 'Services') + P('Services remain as they are and are required to be in alignment with the movement: any engagement, subscription, licence or partnership must respect this framework, the Ionity Public Licence AED 900 and Policy 986 AED. Where a service-specific term conflicts with this hub, the specific term prevails for that service only.') +
        H('05', 'No advice &amp; reliance') + P('Information on this site (including tax, legal, engineering and security content) is provided for general information only and does not constitute professional, tax, legal or financial advice. Use of the site is at your own risk; you are responsible for verifying information against primary sources before relying on it.') +
        H('06', 'Limitation of liability') + P('To the fullest extent permitted by law, ' + ENTITY + ', its directors, employees and contractors are not liable for any indirect, incidental, special or consequential loss, loss of profits, data or goodwill arising from use of, or inability to use, this site or any linked service. Nothing limits liability that cannot be limited under the Consumer Protection Act 68 of 2008 or other applicable law.') +
        H('07', 'Governing law &amp; jurisdiction') + P('These notices are governed by the laws of the Republic of South Africa. The High Court of South Africa, Gauteng Division, Pretoria has jurisdiction, save that the Intellectual Property Tribunal, the Information Regulator and sector regulators retain their statutory authority. Consumer rights under the ECTA (Act 25 of 2002) and CPA are unaffected.') +
        H('08', 'Disclaimer for external links') + P('Links to third-party sites are provided for convenience only. We do not control and are not responsible for their content, privacy practices or availability.'),
    },
    terms: {
      eyebrow: 'Terms of service',
      title: 'Terms &amp; conditions of use',
      url: 'https://terms.ionity.co.za/',
      body: () =>
        NOTE('<b>Agreement.</b> By accessing ionity.co.za, its subdomains or any Ionity product you agree to these terms. If you do not agree, do not use the site. These terms are supplemented by the <a href="https://www.ionity.co.za/privacy.html" target="_blank" rel="noopener">Privacy notice</a>, <a href="https://www.ionity.co.za/terms.html" target="_blank" rel="noopener">Terms</a> and the product-specific terms (for example ionity.co.za/terms-sally, ionity.co.za/terms-scope).') +
        H('01', 'Who we are') + P(ENTITY + ', Roodepoort, Gauteng, 1724, South Africa. Contact <a href="mailto:' + MAIL + '">' + MAIL + '</a>.') +
        H('02', 'Your account') + UL([
          'You must give accurate information and keep credentials confidential.',
          'You are responsible for all activity under your account; tell us immediately if you suspect compromise.',
          'We may suspend or terminate access for breach, fraud, abuse or security risk, with notice where practicable.'
        ]) +
        H('03', 'Acceptable use') + UL([
          'No unlawful, deceptive, harassing or infringing use.',
          'No attempts to bypass security, scrape at scale, reverse-engineer protected parts, or run denial-of-service, malware or spam.',
          'No use that violates the Ionity Public Licence (AED 900) or Policy 986 AED, including removing notices, copying branding, or building a competing or misleading product.',
          'No automated access except through published APIs, MCP servers or robots directives; respect <a href="https://ionity.co.za/llms.txt" target="_blank" rel="noopener">llms.txt</a> and <a href="https://ionity.co.za/security.txt" target="_blank" rel="noopener">security.txt</a>.'
        ]) +
        H('04', 'Software &amp; services') + P('Services remain as they are and are required to remain in alignment with the movement. We may change, suspend or discontinue features; we aim to give reasonable notice of material changes. Where services are provided under a separate order, that order governs the commercial terms; these terms fill gaps.') +
        H('05', 'Open software &amp; freeware') + P('We support open software and freeware. Code we publish with an open-source licence is governed by that licence. Non-development is open source unless stated: products, builds, brand assets and paid services are proprietary unless a licence page says otherwise. Third-party components remain under their own licences.') +
        H('06', 'Fees &amp; tax') + P('Fees are as quoted in ZAR (or the currency on the order) excluding VAT. Value-added tax is added where applicable. Payment terms are 30 days from invoice unless agreed otherwise; overdue amounts may accrue interest at the prescribed rate.') +
        H('07', 'Intellectual property') + P('We retain all right, title and interest in our software, brands, content and know-how. You receive a limited, non-exclusive, non-transferable right to use the services during the term. Feedback may be used to improve the services without obligation. You keep ownership of data you upload.') +
        H('08', 'Warranties &amp; liability') + P('The site and services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, subject to any non-excludable warranties in the South African Consumer Protection Act. To the fullest extent permitted by law our aggregate liability is limited to the fees paid by you in the 12 months before the claim, and we are not liable for indirect or consequential loss.') +
        H('09', 'Indemnity') + P('You indemnify ' + ENTITY + ' against claims, loss and costs arising from your breach of these terms, your unlawful use, or your infringement of third-party rights.') +
        H('10', 'Termination') + P('Either party may terminate an account or service on 30 days&rsquo; written notice, or immediately for material breach that remains uncured for 14 days after notice. On termination we return or delete your data in line with the retention rules.') +
        H('11', 'Governing law &amp; disputes') + P('South African law governs. The parties consent to the High Court of South Africa, Gauteng Division, Pretoria. Before litigation, the parties will attempt good-faith negotiation for 20 business days and, failing that, mediation under the Arbitration Foundation of Southern Africa (AFSA) rules. Nothing prevents urgent interim relief from a competent court.') +
        H('12', 'Changes &amp; contact') + P('We may update these terms; the date at the foot of the page shows the version. Material changes are flagged on the site and, where you have an account, emailed. Questions: <a href="mailto:' + MAIL + '">' + MAIL + '</a>.')
    }
  };

  // ── Dialog controller (open by click, deep-link hash, Esc closes) ─────────
  const dlg = $('#doc');
  if (dlg) {
    function docHtml(k) {
      return '<div class="doc-head">' +
        '<div><span class="eyebrow"><span class="dot"></span>' + DOCS[k].eyebrow + '</span><h2>' + DOCS[k].title + '</h2></div>' +
        '<button class="icon-btn" type="button" data-doc-close aria-label="Close">&#10005;</button></div>' +
        '<div class="doc-body">' + DOCS[k].body() + '</div>' +
        '<div class="doc-foot"><span>© 2018–2026 ' + ENTITY + ' · All Rights Reserved · TM · Policy 986 AED · Licence AED 900</span><span style="flex:1"></span><a href="' + DOCS[k].url + '">' + DOCS[k].url.replace('https://', '').replace(/\/$/, '') + ' →</a></div>';
    }
    function openDoc(k, push) {
      if (!DOCS[k]) return;
      dlg.innerHTML = docHtml(k);
      if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else { dlg.setAttribute('open', ''); }
      const b = $('.doc-body', dlg); if (b) b.scrollTop = 0;
      if (push !== false && history.replaceState) history.replaceState(null, '', '#' + k);
    }
    function closeDoc() {
      if (typeof dlg.close === 'function' && dlg.open) dlg.close(); else dlg.removeAttribute('open');
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    }
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-doc-close]')) closeDoc();
    });
    dlg.addEventListener('close', () => {
      if (history.replaceState && location.hash) history.replaceState(null, '', location.pathname + location.search);
    });
    $$('[data-doc]').forEach(a => a.addEventListener('click', (e) => {
      const k = a.getAttribute('data-doc');
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault(); openDoc(k);
    }));
    const fromHash = () => { const k = (location.hash || '').replace('#', ''); if (DOCS[k]) openDoc(k, false); };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }
})();
