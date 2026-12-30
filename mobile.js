const mobileMenu = document.getElementById('menu');
if (mobileMenu) {
  mobileMenu.addEventListener('click', event => {
    if (event.target.closest('a') && window.matchMedia('(max-width: 991.98px)').matches && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(mobileMenu, {toggle: false}).hide();
    }
  });
}
