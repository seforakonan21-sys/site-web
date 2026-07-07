function renderServiceCard(s) {
  return `
    <article class="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md">
      <div class="aspect-[4/3] overflow-hidden">
        <img src="${s.img}" alt="${s.name}" class="h-full w-full object-cover">
      </div>
      <div class="p-6">
        <h3 class="font-serif font-bold">${s.name}</h3>
        <p class="mt-1.5 text-sm text-gray-500">${s.desc} Durée de la prestation : ${s.duration}.</p>
        <span class="mt-3 block text-sm font-semibold">À partir de ${money(s.price)}</span>
        <a href="rendez-vous.html?service=${s.id}" class="mt-4 block rounded-full bg-ink py-3 text-center text-sm font-semibold text-white hover:bg-black">Réserver</a>
      </div>
    </article>`;
}

function renderServices(filter) {
  const grid = document.getElementById('servicesGrid');
  const list = filter === 'all' ? SERVICES : SERVICES.filter(s => s.cat === filter);
  grid.innerHTML = list.map(renderServiceCard).join('');
}

function initFilterBar() {
  const bar = document.getElementById('filterBar');
  const params = new URLSearchParams(window.location.search);
  const initial = params.get('cat') || 'all';

  const chips = [{ id: 'all', label: 'Tous les services' }, ...SERVICE_CATEGORIES];
  bar.innerHTML = chips.map(c => {
    const count = c.id === 'all' ? SERVICES.length : SERVICES.filter(s => s.cat === c.id).length;
    const active = c.id === initial;
    return `<button class="chip rounded-full border px-5 py-2.5 text-sm font-medium transition ${active ? 'border-ink bg-ink text-white' : 'border-gray-200 text-gray-600 hover:border-ink/40'}" data-cat="${c.id}">${c.label} <span class="${active ? 'text-white/70' : 'text-gray-400'}">(${count})</span></button>`;
  }).join('');

  bar.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      bar.querySelectorAll('.chip').forEach(c => {
        c.classList.remove('border-ink', 'bg-ink', 'text-white');
        c.classList.add('border-gray-200', 'text-gray-600');
      });
      chip.classList.remove('border-gray-200', 'text-gray-600');
      chip.classList.add('border-ink', 'bg-ink', 'text-white');
      renderServices(chip.dataset.cat);
    });
  });

  renderServices(initial);
}

document.addEventListener('DOMContentLoaded', initFilterBar);
