const CART_KEY = 'ebene_cart';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
  catch (e) { return {}; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function addToCart(id) {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCart(cart);
  renderCartDrawer();
  const product = PRODUCTS.find(p => p.id === id);
  if (product) showToast(`${product.name} ajouté au panier`, '🛍');
}
function setQty(id, qty) {
  const cart = getCart();
  if (qty <= 0) delete cart[id];
  else cart[id] = qty;
  saveCart(cart);
  renderCartDrawer();
}
function cartCount() {
  return Object.values(getCart()).reduce((a, b) => a + b, 0);
}
function cartTotal() {
  const cart = getCart();
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find(p => p.id === id);
    return sum + (p ? p.price * qty : 0);
  }, 0);
}
function updateCartCount() {
  document.querySelectorAll('.cart-count').forEach(el => {
    const n = cartCount();
    el.textContent = n;
    el.style.display = n > 0 ? 'flex' : 'none';
  });
}

/* ---------- Rendu du catalogue ---------- */
function renderProductCard(p) {
  return `
    <article class="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-cat="${p.cat}">
      <div class="relative aspect-square overflow-hidden bg-gray-50">
        <img src="${p.img}" alt="${p.name}" class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110">
        <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0 opacity-0 transition duration-300 group-hover:opacity-100"></div>
        <span class="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink shadow-sm backdrop-blur">${CATEGORIES.find(c => c.id === p.cat)?.label || ''}</span>
        <button class="absolute bottom-3 right-3 translate-y-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink opacity-0 shadow-sm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-ink hover:text-white" data-add="${p.id}">+ Ajouter</button>
      </div>
      <div class="p-5">
        <span class="text-xs uppercase tracking-wide text-gray-400">${CATEGORIES.find(c => c.id === p.cat)?.label || ''}</span>
        <h3 class="mt-1 font-serif font-bold">${p.name}</h3>
        <div class="mt-3 flex items-center justify-between">
          <span class="font-semibold">${money(p.price)}</span>
          <button class="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-black" data-add="${p.id}">Acheter</button>
        </div>
      </div>
    </article>`;
}

function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);
  grid.innerHTML = list.map(renderProductCard).join('');
  grid.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add));
  });
}

function initFilterBar() {
  const bar = document.getElementById('filterBar');
  if (!bar) return;
  bar.innerHTML = CATEGORIES.map((c, i) =>
    `<button class="chip rounded-full border px-5 py-2.5 text-sm font-medium transition ${i === 0 ? 'border-ink bg-ink text-white' : 'border-gray-200 text-gray-600 hover:border-ink/40'}" data-cat="${c.id}">${c.label}</button>`
  ).join('');
  bar.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      bar.querySelectorAll('.chip').forEach(c => {
        c.classList.remove('border-ink', 'bg-ink', 'text-white');
        c.classList.add('border-gray-200', 'text-gray-600');
      });
      chip.classList.remove('border-gray-200', 'text-gray-600');
      chip.classList.add('border-ink', 'bg-ink', 'text-white');
      renderProducts(chip.dataset.cat);
    });
  });
}

/* ---------- Panier (drawer) ---------- */
function renderCartDrawer() {
  const itemsWrap = document.getElementById('cartItems');
  const footWrap = document.getElementById('cartFoot');
  if (!itemsWrap) return;
  const cart = getCart();
  const entries = Object.entries(cart);

  if (entries.length === 0) {
    itemsWrap.innerHTML = `<div class="py-16 text-center text-sm text-gray-400">Votre panier est vide pour l'instant.<br>Ajoutez quelques pépites de la boutique ✨</div>`;
    if (footWrap) { footWrap.classList.add('hidden'); footWrap.classList.remove('flex'); }
    return;
  }
  if (footWrap) { footWrap.classList.remove('hidden'); footWrap.classList.add('flex'); }

  itemsWrap.innerHTML = entries.map(([id, qty]) => {
    const p = PRODUCTS.find(p => p.id === id);
    if (!p) return '';
    return `
      <div class="flex gap-3">
        <div class="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl"><img src="${p.img}" alt="${p.name}" class="h-full w-full object-cover"></div>
        <div class="flex-1 min-w-0">
          <h4 class="text-sm font-semibold">${p.name}</h4>
          <div class="mt-1.5 flex items-center gap-2.5">
            <button class="flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 text-xs" data-dec="${id}">−</button>
            <span class="text-sm">${qty}</span>
            <button class="flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 text-xs" data-inc="${id}">+</button>
            <span class="ml-auto text-sm font-semibold">${money(p.price * qty)}</span>
          </div>
          <span class="mt-1 inline-block cursor-pointer text-xs text-gray-400 underline" data-remove="${id}">Retirer</span>
        </div>
      </div>`;
  }).join('');

  itemsWrap.querySelectorAll('[data-inc]').forEach(b => b.addEventListener('click', () => {
    const cart = getCart(); setQty(b.dataset.inc, (cart[b.dataset.inc] || 0) + 1);
  }));
  itemsWrap.querySelectorAll('[data-dec]').forEach(b => b.addEventListener('click', () => {
    const cart = getCart(); setQty(b.dataset.dec, (cart[b.dataset.dec] || 0) - 1);
  }));
  itemsWrap.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => setQty(b.dataset.remove, 0)));

  const totalEl = document.getElementById('cartTotalValue');
  if (totalEl) totalEl.textContent = money(cartTotal());
}

function initCartDrawer() {
  const overlay = document.getElementById('cartOverlay');
  const drawer = document.getElementById('cartDrawer');
  const openBtns = document.querySelectorAll('[data-cart-open]');
  const closeBtns = document.querySelectorAll('[data-cart-close]');
  if (!drawer) return;

  const open = () => {
    overlay.classList.remove('overlay-hidden'); overlay.classList.add('overlay-visible');
    drawer.classList.remove('drawer-hidden'); drawer.classList.add('drawer-visible');
    renderCartDrawer();
  };
  const close = () => {
    overlay.classList.remove('overlay-visible'); overlay.classList.add('overlay-hidden');
    drawer.classList.remove('drawer-visible'); drawer.classList.add('drawer-hidden');
  };

  openBtns.forEach(b => b.addEventListener('click', open));
  closeBtns.forEach(b => b.addEventListener('click', close));
  overlay.addEventListener('click', close);
}

/* ---------- Modale de paiement (simulation) ---------- */
function initCheckout() {
  const checkoutBtn = document.getElementById('checkoutBtn');
  const modalOverlay = document.getElementById('payModal');
  if (!checkoutBtn || !modalOverlay) return;

  const closeBtns = modalOverlay.querySelectorAll('[data-modal-close]');
  const payOpts = modalOverlay.querySelectorAll('.pay-opt');
  const confirmStep = document.getElementById('payStepConfirm');
  const chooseStep = document.getElementById('payStepChoose');
  const confirmBtn = document.getElementById('payConfirmBtn');
  const totalEl = document.getElementById('payTotalValue');
  const orderNumEl = document.getElementById('orderNumber');
  let selectedMethod = null;

  const openModal = () => modalOverlay.classList.remove('overlay-hidden') || modalOverlay.classList.add('overlay-visible');
  const closeModal = () => { modalOverlay.classList.remove('overlay-visible'); modalOverlay.classList.add('overlay-hidden'); };

  checkoutBtn.addEventListener('click', () => {
    if (cartCount() === 0) { showToast('Votre panier est vide', '⚠'); return; }
    if (totalEl) totalEl.textContent = money(cartTotal());
    chooseStep.classList.remove('hidden');
    confirmStep.classList.add('hidden');
    openModal();
  });
  closeBtns.forEach(b => b.addEventListener('click', closeModal));
  modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });

  payOpts.forEach(opt => opt.addEventListener('click', () => {
    payOpts.forEach(o => o.classList.remove('border-ink'));
    opt.classList.add('border-ink');
    selectedMethod = opt.dataset.method;
    confirmBtn.disabled = false;
  }));

  confirmBtn.addEventListener('click', () => {
    if (!selectedMethod) return;
    chooseStep.classList.add('hidden');
    confirmStep.classList.remove('hidden');
    orderNumEl.textContent = 'CMD-' + Math.floor(100000 + Math.random() * 900000);
    saveCart({});
    renderCartDrawer();
    setTimeout(() => {
      document.getElementById('cartDrawer')?.classList.add('drawer-hidden');
      document.getElementById('cartDrawer')?.classList.remove('drawer-visible');
      document.getElementById('cartOverlay')?.classList.add('overlay-hidden');
      document.getElementById('cartOverlay')?.classList.remove('overlay-visible');
    }, 400);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initFilterBar();
  renderProducts('all');
  initCartDrawer();
  initCheckout();
  updateCartCount();
  renderCartDrawer();
});
