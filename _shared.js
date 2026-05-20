// Shared nav + footer injected into every page via inline script

function getPage() {
  return document.body.dataset.page || '';
}

function injectNav() {
  const page = getPage();
  const links = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'growth-foundations.html', label: 'Services', key: 'services' },
    { href: 'who-we-help.html', label: 'Who We Help', key: 'who' },
    { href: 'case-studies.html', label: 'Case Studies', key: 'cases' },
    { href: 'about.html', label: 'About', key: 'about' },
  ];
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  nav.innerHTML = `
    <a href="index.html" class="nav__logo" aria-label="Mxdify home">Mxd<b>ify</b></a>
    <button class="nav__mobile-toggle" aria-label="Open menu" onclick="document.querySelector('.nav__links').classList.toggle('open')">☰</button>
    <ul class="nav__links" role="list">
      ${links.map(l => `<li><a href="${l.href}" class="${page===l.key?'active':''}">${l.label}</a></li>`).join('')}
      <li><a href="contact.html" class="nav__cta">Let's Talk</a></li>
    </ul>`;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

function injectFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = `
  <div class="wrap">
    <div class="footer__grid">
      <div class="footer__brand">
        <p>Mxd<b>ify</b></p>
        <p class="tagline">Build predictable, profitable growth through instrumentation, experimentation, and automation. Replace guesswork with systems that compound.</p>
        <a href="contact.html" class="btn btn--ghost btn--sm">Get Started →</a>
      </div>
      <div class="footer__col">
        <h4>Services</h4>
        <ul>
          <li><a href="growth-foundations.html">Growth Foundations</a></li>
          <li><a href="instrumentation.html">Instrumentation</a></li>
          <li><a href="experimentation.html">Experimentation</a></li>
          <li><a href="unit-economics.html">Unit Economics</a></li>
          <li><a href="automation.html">Automation</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h4>Company</h4>
        <ul>
          <li><a href="who-we-help.html">Who We Help</a></li>
          <li><a href="case-studies.html">Case Studies</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h4>Connect</h4>
        <ul>
          <li><a href="contact.html">Start a Conversation</a></li>
          <li><a href="mailto:hello@mxdify.com">hello@mxdify.com</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <p class="footer__copy">© Mxdify 2026. All Rights Reserved.</p>
      <div class="footer__legal">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms</a>
      </div>
    </div>
  </div>`;
}

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
  initReveal();
});
