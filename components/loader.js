document.addEventListener('DOMContentLoaded', function () {
  const headerEl = document.getElementById('site-header');
  const footerEl = document.getElementById('site-footer');
  const basePath = document.querySelector('script[data-base]')?.dataset.base || '.';

  if (headerEl) {
    fetch(basePath + '/components/header.html')
      .then(r => r.text())
      .then(html => {
        headerEl.innerHTML = html;
        // Set active nav link
        const currentPage = location.pathname.split('/').pop() || 'index.html';
        const links = headerEl.querySelectorAll('[data-page]');
        links.forEach(link => {
          if (link.dataset.page === currentPage) {
            link.classList.add('text-gold', 'border-b-2', 'border-gold');
          }
        });
        // Mobile menu toggle
        const toggle = document.getElementById('mobile-menu-toggle');
        const drawer = document.getElementById('mobile-drawer');
        const overlay = document.getElementById('mobile-overlay');
        if (toggle && drawer) {
          toggle.addEventListener('click', () => {
            drawer.classList.toggle('-translate-x-full');
            overlay.classList.toggle('hidden');
          });
          overlay?.addEventListener('click', () => {
            drawer.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
          });
        }
      });
  }

  if (footerEl) {
    fetch(basePath + '/components/footer.html')
      .then(r => r.text())
      .then(html => { footerEl.innerHTML = html; });
  }
});
