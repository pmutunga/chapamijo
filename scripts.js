// Mobile nav toggle
(function(){
  const btn = document.querySelector('.nav-toggle');
  if(!btn) return;
  const root = document.documentElement;
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    root.classList.toggle('nav-open');
  });
})();
