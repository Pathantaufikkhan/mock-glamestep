// ==========================================================================
// VÉRANO Luxury E-Commerce — State & Interactive Logic
// ==========================================================================

const VERANO_STATE = {
  cart: [
    {
      id: 'chrono-steel',
      name: 'VÉRANO Chronograph Steel',
      category: 'Watches',
      price: 399,
      qty: 1,
      variant: 'Steel / Black Dial',
      image: 'images/watch-chrono.jpg'
    },
    {
      id: 'milano-sneaker',
      name: 'VÉRANO Milano Leather Sneaker',
      category: 'Shoes',
      price: 189,
      qty: 1,
      variant: 'Warm Ivory / Gold / Size 42',
      image: 'images/shoe-sneaker.jpg'
    }
  ],
  wishlist: new Set(['chrono-steel', 'milano-sneaker']),
  activeScreen: '01',
  activeViewMode: 'presentation', // 'presentation' or 'fullscreen'
  pdpGalleryIndex: 0,
  appliedPromo: null,
  taxRate: 0.08
};

// All Product Catalog Data
const PRODUCTS = [
  {
    id: 'milano-sneaker',
    name: 'VÉRANO Milano Leather Sneaker',
    category: 'Shoes',
    type: 'Sneakers',
    price: 189,
    rating: 4.9,
    reviews: 142,
    image: 'images/shoe-sneaker.jpg',
    colors: ['#f4f0e8', '#1c1d21', '#8b5a2b'],
    badge: 'Bestseller',
    isNew: false
  },
  {
    id: 'executive-loafer',
    name: 'VÉRANO Executive Loafer',
    category: 'Shoes',
    type: 'Loafers',
    price: 229,
    rating: 4.8,
    reviews: 89,
    image: 'images/shoe-loafer.jpg',
    colors: ['#3e2723', '#111111'],
    badge: 'Handcrafted',
    isNew: false
  },
  {
    id: 'heritage-runner',
    name: 'VÉRANO Heritage Runner',
    category: 'Shoes',
    type: 'Sneakers',
    price: 169,
    rating: 4.9,
    reviews: 64,
    image: 'images/shoe-runner.jpg',
    colors: ['#1e1e1e', '#e0e0e0', '#3b4d61'],
    badge: 'Limited',
    isNew: true
  },
  {
    id: 'classic-chelsea',
    name: 'VÉRANO Classic Chelsea Boot',
    category: 'Shoes',
    type: 'Boots',
    price: 249,
    rating: 5.0,
    reviews: 112,
    image: 'images/shoe-chelsea.jpg',
    colors: ['#1a1a1a', '#5d4037'],
    badge: 'Italian Calfskin',
    isNew: false
  },
  {
    id: 'chrono-steel',
    name: 'VÉRANO Chronograph Steel',
    category: 'Watches',
    type: 'Chronographs',
    price: 399,
    rating: 4.9,
    reviews: 128,
    image: 'images/watch-chrono.jpg',
    colors: ['#c0c0c0', '#212121'],
    badge: 'Iconic',
    isNew: false
  },
  {
    id: 'auto-heritage',
    name: 'VÉRANO Automatic Heritage',
    category: 'Watches',
    type: 'Automatic',
    price: 549,
    rating: 4.9,
    reviews: 95,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    colors: ['#d4af37', '#795548'],
    badge: 'Swiss Movement',
    isNew: true
  },
  {
    id: 'minimal-gold',
    name: 'VÉRANO Minimal Gold',
    category: 'Watches',
    type: 'Minimal',
    price: 479,
    rating: 4.8,
    reviews: 73,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    colors: ['#e5c992', '#ffffff'],
    badge: '18K Gold Plated',
    isNew: false
  },
  {
    id: 'classic-moonphase',
    name: 'VÉRANO Classic Moonphase',
    category: 'Watches',
    type: 'Luxury',
    price: 699,
    rating: 5.0,
    reviews: 58,
    image: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=800&q=80',
    colors: ['#1a237e', '#424242'],
    badge: 'Masterpiece',
    isNew: true
  }
];

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initPills();
  initCart();
  initWishlist();
  initPDPGallery();
  initAccordions();
  initModals();
  initFilterBars();
  initMobileInteractions();
  updateCartBadge();
});

// Toast notification helper
function showToast(message) {
  let toast = document.getElementById('toastNotice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#27c93f" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// Navigation and Mode Switching
function initNavigation() {
  const modeBtns = document.querySelectorAll('.deck-mode-btn');
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-mode');
      document.body.setAttribute('data-view-mode', mode);
      if (mode === 'live') {
        scrollToScreen('01');
      }
    });
  });
}

// Case Study Screen Jump Pills
function initPills() {
  const pills = document.querySelectorAll('.deck-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const targetId = pill.getAttribute('data-screen');
      scrollToScreen(targetId);
    });
  });

  // Intersection observer to highlight current screen pill on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('data-screen-num');
        if (id) {
          pills.forEach(p => {
            if (p.getAttribute('data-screen') === id) {
              pills.forEach(x => x.classList.remove('active'));
              p.classList.add('active');
            }
          });
        }
      }
    });
  }, { threshold: 0.35 });

  document.querySelectorAll('.screen-module').forEach(el => observer.observe(el));
}

function scrollToScreen(screenNum) {
  const target = document.getElementById(`screen-${screenNum}`);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// PDP Image Gallery Switcher
function initPDPGallery() {
  const mainImg = document.getElementById('pdpMainImage');
  const thumbs = document.querySelectorAll('.pdp-thumb');
  
  if (!mainImg || thumbs.length === 0) return;

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const newSrc = thumb.getAttribute('data-full-img');
      if (newSrc) {
        mainImg.style.opacity = '0.3';
        setTimeout(() => {
          mainImg.src = newSrc;
          mainImg.style.opacity = '1';
        }, 150);
      }
    });
  });
}

// Expandable Accordions for PDP & Specs
function initAccordions() {
  const triggers = document.querySelectorAll('.pdp-accordion-trigger');
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.pdp-accordion-item');
      if (parent) {
        parent.classList.toggle('open');
      }
    });
  });
}

// Cart State Management
function initCart() {
  renderCartRows();
  updateCartBadge();

  // Add to Bag buttons throughout UI
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.btn-add-to-bag, .btn-quick-add, .btn-mobile-sticky-add');
    if (addBtn) {
      e.preventDefault();
      const productId = addBtn.getAttribute('data-product-id') || 'chrono-steel';
      addToCart(productId);
    }

    const removeBtn = e.target.closest('.cart-item-remove');
    if (removeBtn) {
      e.preventDefault();
      const idx = parseInt(removeBtn.getAttribute('data-cart-idx'), 10);
      removeFromCart(idx);
    }
  });

  // Quantity adjustments in PDP
  const qtyDec = document.getElementById('pdpQtyDec');
  const qtyInc = document.getElementById('pdpQtyInc');
  const qtyVal = document.getElementById('pdpQtyVal');
  if (qtyDec && qtyInc && qtyVal) {
    qtyDec.addEventListener('click', () => {
      let v = parseInt(qtyVal.textContent, 10);
      if (v > 1) qtyVal.textContent = v - 1;
    });
    qtyInc.addEventListener('click', () => {
      let v = parseInt(qtyVal.textContent, 10);
      qtyVal.textContent = v + 1;
    });
  }

  // Promo code apply
  const promoBtn = document.getElementById('btnApplyPromo');
  const promoInput = document.getElementById('cartPromoInput');
  if (promoBtn && promoInput) {
    promoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const code = promoInput.value.trim().toUpperCase();
      if (code === 'VERANO10' || code === 'LUXURY') {
        VERANO_STATE.appliedPromo = { code: code, discountPct: 0.1 };
        showToast(`Promo "${code}" applied! 10% discount subtracted.`);
        renderCartRows();
      } else if (code) {
        showToast('Invalid promo code. Try "VERANO10" for 10% off.');
      }
    });
  }
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  const existing = VERANO_STATE.cart.find(item => item.id === productId);
  
  if (existing) {
    existing.qty += 1;
  } else {
    VERANO_STATE.cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      qty: 1,
      variant: product.category === 'Shoes' ? 'Warm Ivory / Size 42' : 'Steel / Black Dial',
      image: product.image
    });
  }

  updateCartBadge();
  renderCartRows();
  showToast(`Added "${product.name}" to your Shopping Bag.`);
}

function removeFromCart(index) {
  if (index >= 0 && index < VERANO_STATE.cart.length) {
    const removed = VERANO_STATE.cart.splice(index, 1)[0];
    updateCartBadge();
    renderCartRows();
    showToast(`Removed "${removed.name}" from Bag.`);
  }
}

function updateCartBadge() {
  const totalCount = VERANO_STATE.cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count-badge').forEach(badge => {
    badge.textContent = totalCount;
  });
}

function renderCartRows() {
  const cartList = document.getElementById('cartItemsList');
  const summarySubtotal = document.getElementById('summarySubtotal');
  const summaryTax = document.getElementById('summaryTax');
  const summaryTotal = document.getElementById('summaryTotal');
  const checkoutItemsList = document.getElementById('checkoutItemsList');

  if (!cartList) return;

  if (VERANO_STATE.cart.length === 0) {
    cartList.innerHTML = `
      <div style="padding: 3rem 0; text-align: center; color: var(--text-muted);">
        <p style="font-family: var(--font-serif); font-size: 1.4rem; color: #fff; margin-bottom: 0.5rem;">Your bag is currently empty.</p>
        <p style="font-size: 0.85rem;">Discover our latest arrivals in Footwear & Timepieces.</p>
      </div>
    `;
  } else {
    cartList.innerHTML = VERANO_STATE.cart.map((item, idx) => `
      <div class="cart-item-row">
        <div class="cart-item-info">
          <img src="${item.image}" alt="${item.name}" class="cart-item-thumb">
          <div>
            <h4 class="cart-item-title">${item.name}</h4>
            <div class="cart-item-variant">${item.variant}</div>
            <a href="#" class="cart-item-remove" data-cart-idx="${idx}">Remove</a>
          </div>
        </div>
        <div style="color: var(--text-secondary); font-size: 0.95rem;">$${item.price}</div>
        <div>
          <div class="qty-counter" style="width: fit-content;">
            <button class="qty-btn" onclick="updateItemQty(${idx}, -1)">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="updateItemQty(${idx}, 1)">+</button>
          </div>
        </div>
        <div style="font-weight: 600; text-align: right; color: #fff; font-size: 1.05rem;">
          $${(item.price * item.qty).toLocaleString()}
        </div>
      </div>
    `).join('');
  }

  // Calculate totals
  const subtotal = VERANO_STATE.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const discount = VERANO_STATE.appliedPromo ? subtotal * VERANO_STATE.appliedPromo.discountPct : 0;
  const taxableAmount = subtotal - discount;
  const tax = Math.round(taxableAmount * VERANO_STATE.taxRate);
  const total = taxableAmount + tax;

  if (summarySubtotal) summarySubtotal.textContent = `$${subtotal.toLocaleString()}`;
  if (summaryTax) summaryTax.textContent = `$${tax.toLocaleString()}`;
  if (summaryTotal) summaryTotal.textContent = `$${total.toLocaleString()}`;

  // Also sync with Screen 06 Checkout side summary
  if (checkoutItemsList) {
    checkoutItemsList.innerHTML = VERANO_STATE.cart.map(item => `
      <div class="checkout-item">
        <div style="position: relative;">
          <img src="${item.image}" alt="${item.name}" class="checkout-item-img">
          <span class="checkout-item-badge">${item.qty}</span>
        </div>
        <div style="flex: 1;">
          <div style="font-family: var(--font-serif); font-size: 1.05rem; color: #fff;">${item.name}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${item.variant}</div>
        </div>
        <div style="font-weight: 600; color: #fff;">$${(item.price * item.qty).toLocaleString()}</div>
      </div>
    `).join('');
  }

  const checkoutSub = document.getElementById('checkoutSubtotal');
  const checkoutTax = document.getElementById('checkoutTax');
  const checkoutTot = document.getElementById('checkoutTotal');
  if (checkoutSub) checkoutSub.textContent = `$${subtotal.toLocaleString()}`;
  if (checkoutTax) checkoutTax.textContent = `$${tax.toLocaleString()}`;
  if (checkoutTot) checkoutTot.textContent = `$${total.toLocaleString()}`;
}

window.updateItemQty = function(idx, delta) {
  if (VERANO_STATE.cart[idx]) {
    VERANO_STATE.cart[idx].qty += delta;
    if (VERANO_STATE.cart[idx].qty <= 0) {
      VERANO_STATE.cart.splice(idx, 1);
    }
    updateCartBadge();
    renderCartRows();
  }
};

// Wishlist interaction
function initWishlist() {
  document.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('.product-wishlist-btn');
    if (wishBtn) {
      e.preventDefault();
      const pId = wishBtn.getAttribute('data-product-id');
      if (VERANO_STATE.wishlist.has(pId)) {
        VERANO_STATE.wishlist.delete(pId);
        wishBtn.classList.remove('active');
        showToast('Removed item from Wishlist.');
      } else {
        VERANO_STATE.wishlist.add(pId);
        wishBtn.classList.add('active');
        showToast('Saved to your private Wishlist.');
      }
    }
  });
}

// Quick View Modal
function initModals() {
  const modal = document.getElementById('quickViewModal');
  const closeBtn = document.getElementById('closeQuickView');

  document.addEventListener('click', (e) => {
    const qvBtn = e.target.closest('.btn-quick-view');
    if (qvBtn) {
      e.preventDefault();
      const pId = qvBtn.getAttribute('data-product-id');
      const prod = PRODUCTS.find(p => p.id === pId) || PRODUCTS[0];
      
      document.getElementById('qvTitle').textContent = prod.name;
      document.getElementById('qvPrice').textContent = `$${prod.price}`;
      document.getElementById('qvCategory').textContent = prod.category;
      document.getElementById('qvImage').src = prod.image;
      document.getElementById('qvAddBtn').setAttribute('data-product-id', prod.id);

      modal.classList.add('active');
    }
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  }
}

// PLP Filter bar logic
function initFilterBars() {
  const shoeFilter = document.getElementById('shoeCategoryFilter');
  const shoeSort = document.getElementById('shoeSortSelect');
  const watchFilter = document.getElementById('watchCategoryFilter');
  const watchSort = document.getElementById('watchSortSelect');

  function applyFilter(gridId, category, typeFilterVal, sortVal) {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    let items = PRODUCTS.filter(p => p.category === category);
    
    if (typeFilterVal && typeFilterVal !== 'ALL') {
      items = items.filter(p => p.type.toUpperCase() === typeFilterVal.toUpperCase());
    }

    if (sortVal === 'price-low') {
      items.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-high') {
      items.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'rating') {
      items.sort((a, b) => b.rating - a.rating);
    }

    // Re-render cards inside grid
    grid.innerHTML = items.map(p => `
      <div class="product-card">
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
          <button class="product-wishlist-btn ${VERANO_STATE.wishlist.has(p.id) ? 'active' : ''}" data-product-id="${p.id}" aria-label="Add to Wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${VERANO_STATE.wishlist.has(p.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <div class="product-quick-actions">
            <button class="btn-quick-view" data-product-id="${p.id}">Quick View</button>
            <button class="btn-quick-add" data-product-id="${p.id}">Quick Add</button>
          </div>
        </div>
        <div class="product-details">
          <span class="product-category">${p.category} • ${p.type}</span>
          <h3 class="product-name">${p.name}</h3>
          <div class="product-rating-row">
            <span class="stars">★★★★★</span>
            <span>${p.rating} (${p.reviews})</span>
          </div>
          <div class="product-price-row">
            <span class="product-price">$${p.price}</span>
            <div class="color-dots">
              ${p.colors.map(c => `<span class="color-dot" style="background: ${c}"></span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  if (shoeFilter && shoeSort) {
    shoeFilter.addEventListener('change', () => applyFilter('shoesProductGrid', 'Shoes', shoeFilter.value, shoeSort.value));
    shoeSort.addEventListener('change', () => applyFilter('shoesProductGrid', 'Shoes', shoeFilter.value, shoeSort.value));
  }

  if (watchFilter && watchSort) {
    watchFilter.addEventListener('change', () => applyFilter('watchesProductGrid', 'Watches', watchFilter.value, watchSort.value));
    watchSort.addEventListener('change', () => applyFilter('watchesProductGrid', 'Watches', watchFilter.value, watchSort.value));
  }
}

// Mobile specific gestures and accordions
function initMobileInteractions() {
  const checkoutBtn = document.getElementById('btnPlaceOrder');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('✓ Order #VR-8942 placed successfully! Confirmation sent to your email.');
    });
  }

  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(f => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Welcome to the Inner Circle. Private invitation sent.');
      f.reset();
    });
  });
}
