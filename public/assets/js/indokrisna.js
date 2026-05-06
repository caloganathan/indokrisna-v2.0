(function () {
  'use strict';

  /* Skip-link: move keyboard focus to #main on activation */
  var skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', function (e) {
      var target = document.getElementById('main');
      if (target) {
        e.preventDefault();
        target.setAttribute('tabindex', '-1');
        target.focus();
        history.replaceState(null, '', '#main');
      }
    });
  }

  /* Mark the active nav link based on the current URL path */
  var currentPath = window.location.pathname
    .replace(/\/$/, '')
    .replace(/\.html$/, '');

  document.querySelectorAll('nav a[href]').forEach(function (link) {
    var linkPath = link.getAttribute('href')
      .replace(/\/$/, '')
      .replace(/\.html$/, '');
    if (linkPath && linkPath === currentPath) {
      link.setAttribute('aria-current', 'page');
    }
  });

  /* Wrap every <table> in a scroll container for responsive overflow */
  document.querySelectorAll('article table').forEach(function (table) {
    if (table.parentNode.classList.contains('table-wrap')) return;
    var wrapper = document.createElement('div');
    wrapper.className = 'table-wrap';
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });

}());
