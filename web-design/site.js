/* ===== Horizon Program: shared script for every page ===== */
{
  // Mobile menu: show or hide the navigation when the "Menu" button is pressed.
  const btn = document.querySelector('.menu');
  const nav = document.querySelector('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  // Highlight the link for the page we are on.
  const here = location.pathname.split('/').pop() || 'index.html';
  for (const a of document.querySelectorAll('nav a')) {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  }

  // Put the current year in the footer.
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
