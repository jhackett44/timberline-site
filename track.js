(function () {
  // Count taps on phone and email links
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="tel:"], a[href^="mailto:"]') : null;
    if (!a || typeof gtag !== 'function') return;
    var isPhone = a.getAttribute('href').indexOf('tel:') === 0;
    gtag('event', isPhone ? 'phone_click' : 'email_click', {
      link_url: a.getAttribute('href'),
      page_path: location.pathname
    });
  });

  // Contact form: send in place, then thank the visitor
  var form = document.querySelector('form[action*="formspree.io"]');
  if (!form || !window.fetch) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.textContent;
    var old = form.querySelector('.form-error');
    if (old) old.remove();
    btn.disabled = true;
    btn.textContent = 'Sending...';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function (r) {
      if (!r.ok) throw new Error('bad status');
      if (typeof gtag === 'function') {
        gtag('event', 'generate_lead', {
          form_name: 'contact',
          kitchen_type: form.elements.kitchen_type.value
        });
      }
      var wrap = form.closest('.contact-form-wrap');
      wrap.innerHTML =
        '<div class="form-heading">Thanks. We got your message.</div>' +
        '<p class="form-sub">We reply within one business day. If it is urgent, call ' +
        '<a href="tel:+15038281460">(503) 828-1460</a>.</p>';
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = label;
      var p = document.createElement('p');
      p.className = 'form-error';
      p.setAttribute('role', 'alert');
      p.innerHTML = 'That did not go through. Please call ' +
        '<a href="tel:+15038281460">(503) 828-1460</a> or email ' +
        '<a href="mailto:hello@timberlinefiresystems.com">hello@timberlinefiresystems.com</a>.';
      form.appendChild(p);
    });
  });
})();
