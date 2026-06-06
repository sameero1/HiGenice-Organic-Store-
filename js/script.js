// ===== PRODUCT DATA =====
const products = [
  { id: 1, name: "Himalayan Pink Salt", cat: "Masalas & Spices", emoji: "🧂", price: 180, oldPrice: 220, badge: "Organic", desc: "Pure mineral-rich salt from Himalayan mountains. No additives.", rating: 4.8, reviews: 312, tags: ["salt","spice","natural"] },
  { id: 2, name: "Turmeric Powder", cat: "Masalas & Spices", emoji: "🌶️", price: 140, oldPrice: null, badge: "Organic", desc: "Premium golden turmeric, 100% pure, finely ground.", rating: 4.9, reviews: 540, tags: ["turmeric","spice","organic"] },
  { id: 3, name: "Refined Sugar", cat: "Sugar & Sweeteners", emoji: "🍬", price: 75, oldPrice: 90, badge: "Sale", desc: "Ultra-fine white sugar, hygienically packed & certified.", rating: 4.5, reviews: 210, tags: ["sugar","sweetener"] },
  { id: 4, name: "Full Cream Milk", cat: "Dairy", emoji: "🥛", price: 65, oldPrice: null, badge: null, desc: "Fresh farm milk, pasteurized daily. Rich in calcium & protein.", rating: 4.7, reviews: 890, tags: ["milk","dairy","fresh"] },
  { id: 5, name: "Farm Fresh Eggs", cat: "Eggs", emoji: "🥚", price: 120, oldPrice: 140, badge: "Sale", desc: "Cage-free eggs from healthy hens. Pack of 12.", rating: 4.6, reviews: 720, tags: ["eggs","protein","fresh"] },
  { id: 6, name: "Garam Masala", cat: "Masalas & Spices", emoji: "🫙", price: 195, oldPrice: null, badge: "Organic", desc: "Authentic blend of 12 premium spices. Chef's choice.", rating: 4.9, reviews: 455, tags: ["masala","spice","blend"] },
  { id: 7, name: "Brown Sugar", cat: "Sugar & Sweeteners", emoji: "🟫", price: 95, oldPrice: 115, badge: null, desc: "Natural unrefined cane sugar with rich molasses flavor.", rating: 4.4, reviews: 185, tags: ["sugar","brown","natural"] },
  { id: 8, name: "Butter", cat: "Dairy", emoji: "🧈", price: 220, oldPrice: 260, badge: "Sale", desc: "Creamy grass-fed butter, salted & unsalted options. 500g.", rating: 4.8, reviews: 390, tags: ["butter","dairy","fat"] },
  { id: 9, name: "Red Chili Powder", cat: "Masalas & Spices", emoji: "🌶️", price: 110, oldPrice: null, badge: "Organic", desc: "Vibrant red chili, medium heat, smoky aroma.", rating: 4.6, reviews: 275, tags: ["chili","spice","hot"] },
  { id: 10, name: "Honey", cat: "Sugar & Sweeteners", emoji: "🍯", price: 350, oldPrice: 420, badge: "Organic", desc: "Raw unfiltered forest honey. Antioxidant rich, pure & thick.", rating: 4.9, reviews: 621, tags: ["honey","sweet","natural"] },
  { id: 11, name: "Paneer", cat: "Dairy", emoji: "🧀", price: 280, oldPrice: null, badge: null, desc: "Soft fresh cottage cheese made from pure cow milk. 200g.", rating: 4.7, reviews: 445, tags: ["paneer","cheese","dairy"] },
  { id: 12, name: "Cumin Seeds", cat: "Masalas & Spices", emoji: "🌿", price: 85, oldPrice: 100, badge: null, desc: "Whole jeera seeds, aromatic & freshly sourced.", rating: 4.5, reviews: 198, tags: ["cumin","jeera","spice"] },
];

let cart = JSON.parse(localStorage.getItem('higenice_cart') || '[]');

// ===== CART HELPERS =====
function saveCart() { localStorage.setItem('higenice_cart', JSON.stringify(cart)); }
function getCartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
function getCartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }

function updateCartBadge() {
  document.querySelectorAll('.cart-badge').forEach(el => {
    const count = getCartCount();
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function addToCart(productId, qty = 1) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) { existing.qty += qty; }
  else { cart.push({ ...prod, qty }); }
  saveCart();
  updateCartBadge();
  renderCartSidebar();
  showToast(`${prod.emoji} ${prod.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartBadge();
  renderCartSidebar();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartBadge();
  renderCartSidebar();
}

// ===== CART SIDEBAR =====
function openCart() {
  document.getElementById('cartOverlay')?.classList.add('open');
  document.getElementById('cartSidebar')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.getElementById('cartSidebar')?.classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartSidebar() {
  const el = document.getElementById('cartItems');
  if (!el) return;
  if (cart.length === 0) {
    el.innerHTML = `<div class="empty-cart"><div class="empty-cart-icon">🛒</div><p>Your cart is empty</p><a href="shop.html" class="btn btn-primary btn-sm" style="margin-top:16px;display:inline-flex">Shop Now</a></div>`;
  } else {
    el.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">Rs. ${item.price}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty(${item.id},-1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id},1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
      </div>
    `).join('');
  }
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = `Rs. ${getCartTotal().toLocaleString()}`;
}

// ===== TOAST =====
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>✅</span><span>${msg}</span>`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ===== PRODUCT CARD RENDERER =====
function renderProductCard(prod) {
  return `
    <div class="product-card fade-up" data-id="${prod.id}">
      <div class="product-img-wrap">
        <div class="product-emoji">${prod.emoji}</div>
        ${prod.badge ? `<span class="product-badge ${prod.badge.toLowerCase() === 'organic' ? 'organic' : prod.badge.toLowerCase() === 'sale' ? 'sale' : ''}">${prod.badge}</span>` : ''}
        <button class="wishlist-btn" onclick="toggleWishlist(this, ${prod.id})" title="Wishlist">♡</button>
      </div>
      <div class="product-body">
        <div class="product-cat">${prod.cat}</div>
        <div class="product-name"><a href="product-detail.html?id=${prod.id}">${prod.name}</a></div>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(prod.rating))}${'☆'.repeat(5 - Math.floor(prod.rating))}</span>
          <span>${prod.rating} (${prod.reviews})</span>
        </div>
        <div class="product-desc">${prod.desc}</div>
        <div class="product-footer">
          <div>
            <span class="product-price">Rs. ${prod.price}</span>
            ${prod.oldPrice ? `<span class="product-old-price">Rs. ${prod.oldPrice}</span>` : ''}
          </div>
          <button class="add-cart-btn" onclick="addToCart(${prod.id})">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            Add
          </button>
        </div>
      </div>
    </div>
  `;
}

function toggleWishlist(btn, id) {
  btn.classList.toggle('active');
  btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
  const prod = products.find(p => p.id === id);
  if (prod) showToast(btn.classList.contains('active') ? `${prod.emoji} Added to wishlist!` : `${prod.emoji} Removed from wishlist`);
}

// ===== FADE UP OBSERVER =====
function initFadeUp() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
}

// ===== COUNTDOWN TIMER =====
function startCountdown() {
  const end = new Date();
  end.setHours(end.getHours() + 8, end.getMinutes() + 33, end.getSeconds() + 45);
  function tick() {
    const diff = end - new Date();
    if (diff <= 0) return;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2, '0');
    const hEl = document.getElementById('cdH');
    const mEl = document.getElementById('cdM');
    const sEl = document.getElementById('cdS');
    if (hEl) hEl.textContent = pad(h);
    if (mEl) mEl.textContent = pad(m);
    if (sEl) sEl.textContent = pad(s);
    setTimeout(tick, 1000);
  }
  tick();
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
    if (navLinks.classList.contains('mobile-open')) {
      navLinks.style.cssText = 'display:flex;flex-direction:column;position:absolute;top:70px;left:0;right:0;background:var(--white);padding:20px;box-shadow:0 8px 32px rgba(0,0,0,.12);z-index:999;gap:4px;border-bottom:1px solid rgba(0,0,0,.06)';
    } else {
      navLinks.style.cssText = '';
    }
  });
}

// ===== COMMON NAVBAR HTML =====
function getNavbarHTML(activePage) {
  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'shop.html', label: 'Shop' },
    { href: 'cart.html', label: 'Cart' },
  ];
  return `
    <nav class="navbar">
      <div class="navbar-inner">
        <a href="index.html" class="logo">
          <div class="logo-icon">🌿</div>
          Higeni<span>ce</span>
        </a>
        <div class="nav-links">
          ${pages.map(p => `<a href="${p.href}" class="${activePage===p.label?'active':''}">${p.label}</a>`).join('')}
        </div>
        <div class="nav-actions">
          <div class="nav-search">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input type="text" placeholder="Search products…" onkeydown="if(event.key==='Enter')window.location='shop.html?q='+this.value">
          </div>
          <button class="icon-btn" onclick="openCart()" aria-label="Cart">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span class="cart-badge">0</span>
          </button>
        </div>
        <div class="hamburger" aria-label="Menu">
          <span></span><span></span><span></span>
        </div>
      </div>
    </nav>
  `;
}

function getCartSidebarHTML() {
  return `
    <div class="cart-overlay" id="cartOverlay" onclick="closeCart()"></div>
    <div class="cart-sidebar" id="cartSidebar">
      <div class="cart-header">
        <h3>🛒 Your Cart</h3>
        <button class="close-btn" onclick="closeCart()">✕</button>
      </div>
      <div class="cart-items" id="cartItems"></div>
      <div class="cart-footer">
        <div class="cart-total">
          <span>Total</span>
          <span class="amount" id="cartTotal">Rs. 0</span>
        </div>
        <a href="checkout.html" class="btn btn-primary" style="width:100%;justify-content:center">Proceed to Checkout →</a>
      </div>
    </div>
  `;
}

function getFooterHTML() {
  return `
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="logo"><div class="logo-icon">🌿</div> Higeni<span>ce</span></a>
            <p>Your trusted source for hygienically packed, farm-fresh food essentials. Pure, natural, and delivered to your door.</p>
            <div class="social-links">
              <div class="social-link">📘</div>
              <div class="social-link">📸</div>
              <div class="social-link">🐦</div>
              <div class="social-link">▶️</div>
            </div>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="shop.html">Shop</a></li>
              <li><a href="cart.html">Cart</a></li>
              <li><a href="checkout.html">Checkout</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="shop.html">Masalas & Spices</a></li>
              <li><a href="shop.html">Sugar & Sweeteners</a></li>
              <li><a href="shop.html">Dairy Products</a></li>
              <li><a href="shop.html">Eggs</a></li>
            </ul>
          </div>
          <div class="footer-col footer-contact">
            <h4>Contact Us</h4>
            <p>📍 Phase 5, Hayatabad, Peshawar</p>
            <p>📞 +92 91 123 4567</p>
            <p>✉️ hello@higenice.pk</p>
            <p>⏰ Mon–Sat: 8am – 8pm</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2025 Higenice. All rights reserved.</p>
          <div class="payment-icons">
            <div class="payment-icon">JazzCash</div>
            <div class="payment-icon">EasyPaisa</div>
            <div class="payment-icon">Cash</div>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// ===== INIT ON DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderCartSidebar();
  initFadeUp();
  initMobileMenu();
  startCountdown();
});
