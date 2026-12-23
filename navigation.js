const NAV_ITEMS = [
  { id: 'dashboard', label: 'Course Dashboard' },
  { id: 'physics', label: 'MOSFET Physics' },
  { id: 'mosfet-eq', label: 'Equation Lab' },
  { id: 'cmos-dc', label: 'CMOS DC Studio' },
  { id: 'dyn-logic', label: 'Dynamic & Logic' },
  { id: 'timing-mem', label: 'Timing & Memory' },
  { id: 'vlab', label: '20EC277 Virtual Lab' },
  { id: 'materials', label: 'Study Materials' },
  { id: 'assess', label: 'Quiz & AI Assistant' }
];

function renderPortalNav() {
  const host = document.getElementById('portal-nav-host');
  if (!host) return;
  host.className = 'portal-nav';
  host.setAttribute('aria-label', 'Course Modules');
  const inner = document.createElement('div');
  inner.className = 'portal-nav-inner';

  NAV_ITEMS.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.textContent = item.label;
    btn.dataset.tab = item.id;
    if (idx === 0) btn.classList.add('active');
    btn.addEventListener('click', () => {
      openTab(item.id, btn);
      inner.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
    btn.addEventListener('keydown', (e) => {
      const btns = Array.from(inner.querySelectorAll('button'));
      if (e.key === 'ArrowRight') btns[(idx + 1) % btns.length].focus();
      if (e.key === 'ArrowLeft') btns[(idx - 1 + btns.length) % btns.length].focus();
    });
    inner.appendChild(btn);
  });
  host.appendChild(inner);
}

document.addEventListener('DOMContentLoaded', renderPortalNav);
