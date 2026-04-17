/* HumanHacking Shopify Theme JS */

// Header scroll state
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Mobile nav toggle
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!toggle || !mobileNav) return;
  toggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  // Close on link click
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileNav.classList.remove('open'));
  });
})();

// Email capture form
(function () {
  const forms = document.querySelectorAll('.email-capture-form');
  forms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const wrap = form.closest('.email-form-wrap');
      const success = form.closest('.email-inner')?.querySelector('.email-success');
      if (wrap) wrap.classList.add('hide');
      if (success) success.classList.add('show');
    });
  });
})();

// Cart count update
(function () {
  const cartCountEls = document.querySelectorAll('.cart-count');
  fetch('/cart.js')
    .then(r => r.json())
    .then(cart => {
      const count = cart.item_count || 0;
      cartCountEls.forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
      });
    })
    .catch(() => {});
})();
