const burger = document.querySelector('.burger');
const mobileNav = document.getElementById('mobileNav');
if (burger && mobileNav) {
  burger.addEventListener('click', () => {
    const hidden = mobileNav.classList.toggle('hidden');
    burger.setAttribute('aria-expanded', String(!hidden));
  });
}


document.querySelectorAll('.year-now').forEach(el => {
  el.textContent = new Date().getFullYear();
});


function showToast(message, icon = '✓') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast fixed left-1/2 bottom-7 z-[200] flex -translate-x-1/2 translate-y-[140%] items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-xl transition-transform duration-300';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  toast.classList.remove('translate-y-[140%]');
  toast.classList.add('translate-y-0');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('translate-y-0');
    toast.classList.add('translate-y-[140%]');
  }, 2600);
}

function initAccordion(root) {
  root.querySelectorAll('.accordion-item').forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      root.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('is-open'));
      if (!wasOpen) item.classList.add('is-open');
    });
  });
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-accordion]').forEach(initAccordion);
});
