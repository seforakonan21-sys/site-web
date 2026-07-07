const SLOTS = ['08:30','09:15','10:00','10:45','11:30','13:00','13:45','14:30','15:15','16:00','16:45','17:30'];
const TAKEN = ['10:00','13:45','16:00']; // créneaux fictivement déjà pris, pour le réalisme

const state = { category: null, service: null, date: null, slot: null };

function renderCategories() {
  const wrap = document.getElementById('categoryChoices');
  wrap.innerHTML = SERVICE_CATEGORIES.map(c => {
    const sample = SERVICES.find(s => s.cat === c.id);
    const count = SERVICES.filter(s => s.cat === c.id).length;
    return `
      <button class="category-card group overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-cat="${c.id}">
        <div class="aspect-[4/3] overflow-hidden"><img src="${sample.img}" alt="${c.label}" class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"></div>
        <div class="flex items-center justify-between p-4">
          <div>
            <h3 class="font-serif font-bold">${c.label}</h3>
            <span class="text-sm text-gray-500">${count} prestation${count > 1 ? 's' : ''}</span>
          </div>
          <span class="text-gray-400 transition group-hover:translate-x-1 group-hover:text-ink">→</span>
        </div>
      </button>`;
  }).join('');
  wrap.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      state.category = card.dataset.cat;
      renderServiceChoices();
      goToStep(2);
    });
  });
}

function renderServiceChoices() {
  const wrap = document.getElementById('serviceChoices');
  const list = SERVICES.filter(s => s.cat === state.category);
  wrap.innerHTML = list.map(s => `
    <button class="service-card group overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-service="${s.id}">
      <div class="aspect-[4/3] overflow-hidden"><img src="${s.img}" alt="${s.name}" class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"></div>
      <div class="p-4">
        <h3 class="font-serif font-bold">${s.name}</h3>
        <p class="mt-1 text-sm text-gray-500">${s.duration} · ${money(s.price)}</p>
      </div>
    </button>`).join('');
  wrap.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => {
      state.service = SERVICES.find(s => s.id === card.dataset.service);
      goToStep(3);
    });
  });
}

function renderSlots() {
  const wrap = document.getElementById('slotChoices');
  wrap.innerHTML = SLOTS.map(t => {
    const taken = TAKEN.includes(t);
    return `<button type="button" class="slot rounded-full border px-4 py-2 text-sm ${taken ? 'cursor-not-allowed border-gray-100 text-gray-300 line-through' : 'border-gray-200 hover:border-ink'}" ${taken ? 'disabled' : ''} data-slot="${t}">${t}</button>`;
  }).join('');
  wrap.querySelectorAll('.slot:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => {
      wrap.querySelectorAll('.slot').forEach(s => { s.classList.remove('bg-ink', 'text-white', 'border-ink'); });
      btn.classList.add('bg-ink', 'text-white', 'border-ink');
      state.slot = btn.dataset.slot;
      checkStep3Ready();
    });
  });
}

function checkStep3Ready() {
  document.getElementById('toStep4').disabled = !(state.date && state.slot);
}

function fillStylists() {
  const sel = document.getElementById('bkStylist');
  sel.innerHTML = STYLISTS.map(st => `<option value="${st.id}">${st.name} — ${st.role}</option>`).join('');
}

function fillRecap() {
  const recap = document.getElementById('recapBox');
  const dateStr = state.date ? new Date(state.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
  recap.innerHTML = `
    <div class="flex items-center justify-between border-b border-gray-200 pb-3 text-sm"><span class="text-gray-500">Prestation</span><span class="font-semibold">${state.service.name}</span></div>
    <div class="flex items-center justify-between border-b border-gray-200 py-3 text-sm"><span class="text-gray-500">Durée</span><span class="font-semibold">${state.service.duration}</span></div>
    <div class="flex items-center justify-between border-b border-gray-200 py-3 text-sm"><span class="text-gray-500">Date</span><span class="font-semibold">${dateStr} à ${state.slot}</span></div>
    <div class="flex items-center justify-between pt-3 text-sm"><span class="text-gray-500">Prix</span><span class="font-semibold">${money(state.service.price)}</span></div>
  `;
}

function goToStep(n) {
  document.querySelectorAll('.booking-step').forEach(el => el.classList.add('hidden'));
  document.getElementById('step' + n).classList.remove('hidden');
  document.querySelectorAll('#stepTracker .step').forEach(el => {
    const i = Number(el.dataset.step);
    const dot = el.querySelector('.step-dot');
    dot.classList.remove('is-active', 'is-done');
    el.classList.remove('text-gray-400', 'text-ink');
    if (i < n) { dot.classList.add('is-done'); el.classList.add('text-ink'); }
    else if (i === n) { dot.classList.add('is-active'); el.classList.add('text-ink'); }
    else { el.classList.add('text-gray-400'); }
  });
  document.getElementById('bookingTop').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initBooking() {
  if (!document.getElementById('categoryChoices')) return;
  renderCategories();
  fillStylists();

  const dateInput = document.getElementById('dateInput');
  const today = new Date();
  dateInput.min = today.toISOString().split('T')[0];
  dateInput.addEventListener('change', () => { state.date = dateInput.value; checkStep3Ready(); });

  document.querySelectorAll('[data-back]').forEach(btn => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.back)));
  });

  document.getElementById('toStep4').addEventListener('click', () => {
    fillRecap();
    goToStep(4);
  });

  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bkName').value.trim();
    if (!name) return;
    document.getElementById('confirmName').textContent = name;
    document.getElementById('confirmCode').textContent = 'RDV-' + Math.floor(1000 + Math.random() * 9000);
    goToStep(5);
  });

  // Pré-sélection depuis la page Prestations (?service=ID)
  const params = new URLSearchParams(window.location.search);
  const preselect = params.get('service');
  if (preselect) {
    const svc = SERVICES.find(s => s.id === preselect);
    if (svc) {
      state.category = svc.cat;
      state.service = svc;
      renderServiceChoices();
      renderSlots();
      goToStep(3);
      return;
    }
  }
  renderSlots();
  goToStep(1);
}

document.addEventListener('DOMContentLoaded', initBooking);
