// Phone ☰ menu: each item stands in for a button or panel that menu.css hides on small screens.
document.querySelectorAll('#menu button').forEach(b => {
  const el = $(b.dataset.for);
  b.prepend(el.querySelector('svg').cloneNode(true));
  b.onclick = e => {
    e.stopPropagation(); // settings.js would count this as an outside click and close the panel
    $('menu').hidePopover();
    if (el.tagName !== 'DETAILS') return el.click();
    el.open = true;
    el.querySelector('summary').focus();
  };
});

// Panels fill the screen on phones, so never start on one left open last time. Same query as menu.css.
const phone = matchMedia('(max-width: 600px), (max-height: 480px)');
const closePanels = () => {
  if (phone.matches) ['settings', 'lb', 'stats', 'histcard'].forEach(id => { $(id).open = false; });
};
phone.addEventListener('change', closePanels);
closePanels();
