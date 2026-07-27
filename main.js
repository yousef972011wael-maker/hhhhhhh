const WEIGHTS = [
  { grams: 1, label: '1 جرام' },
  { grams: 50, label: '50 جرام' },
  { grams: 100, label: '100 جرام' },
  { grams: 250, label: '250 جرام' },
  { grams: 500, label: '500 جرام' },
  { grams: 1000, label: '1 كيلو' },
  { grams: 2000, label: '2 كيلو' },
  { grams: 3000, label: '3 كيلو' },
  { grams: 4000, label: '4 كيلو' },
  { grams: 5000, label: '5 كيلو' }
];

function formatWeight(grams) {
  if (grams >= 1000) {
    const kg = grams / 1000;
    return (kg % 1 === 0 ? kg : kg.toFixed(1)) + ' كيلو';
  }
  return grams + ' جرام';
}

function renderWeightSlider(productId, pricePerKg, defaultWeight) {
  defaultWeight = defaultWeight || 50;
  return `
    <div class="weight-slider-wrap">
      <div class="weight-slider-header">
        <label>⚖️ اختر الوزن</label>
        <span class="weight-slider-value" id="wval-${productId}">${formatWeight(defaultWeight)}</span>
      </div>
      <input type="range" class="weight-slider" min="1" max="5000" step="1" value="${defaultWeight}"
        id="wslider-${productId}"
        oninput="onCardSliderChange(${productId}, ${pricePerKg}, this.value)">
      <div class="weight-slider-labels">
        <span>1 جرام</span>
        <span>1 كيلو</span>
        <span>3 كيلو</span>
        <span>5 كيلو</span>
      </div>
    </div>`;
}

function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '\u2705', warning: '\u26A0\uFE0F', error: '\u274C', info: '\u2139\uFE0F' };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.classList.add('removing'); setTimeout(() => this.parentElement.remove(), 300)">&times;</button>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = CartManager.getCount();
  badges.forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
    badge.classList.remove('pulse');
    void badge.offsetWidth;
    badge.classList.add('pulse');
  });
}

function openCartSidebar() {
  document.querySelector('.cart-overlay').classList.add('open');
  document.querySelector('.cart-sidebar').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCartSidebar();
}

function closeCartSidebar() {
  document.querySelector('.cart-overlay').classList.remove('open');
  document.querySelector('.cart-sidebar').classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartSidebar() {
  const items = CartManager.getItemsWithDetails();
  const itemsContainer = document.getElementById('cartItems');
  const footerContainer = document.getElementById('cartFooter');

  if (items.length === 0) {
    itemsContainer.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <h3>سلتك فاضية</h3>
        <p>ابدأ التسوق وأضف منتجات للسلة</p>
      </div>`;
    footerContainer.style.display = 'none';
    return;
  }

  footerContainer.style.display = 'block';
  itemsContainer.innerHTML = items.map(item => `
    <div class="cart-item">
      <img src="${item.product.image}" alt="${item.product.title}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23E3F2FD%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 font-size=%2230%22>🌿</text></svg>'">
      <div class="cart-item-info">
        <h4>${item.product.title}</h4>
        <div class="item-weight">${item.weightGrams >= 1000 ? (item.weightGrams/1000) + ' كيلو' : item.weightGrams + ' جرام'} × ${item.quantity}</div>
        <div class="item-price">${ProductManager.formatPrice(item.totalPrice)} ج.م</div>
      </div>
      <button class="cart-item-remove" onclick="removeCartItem(${item.productId}, ${item.weightGrams})">✕</button>
    </div>
  `).join('');

  const subtotal = CartManager.getSubtotal();
  const deposit = CartManager.getDeposit();
  const remaining = CartManager.getRemaining();

  document.getElementById('cartSubtotal').textContent = ProductManager.formatPrice(subtotal) + ' ج.م';
  document.getElementById('cartDeposit').textContent = ProductManager.formatPrice(deposit) + ' ج.م';
  document.getElementById('cartRemaining').textContent = ProductManager.formatPrice(remaining) + ' ج.م';
}

function removeCartItem(productId, weightGrams) {
  CartManager.remove(productId, weightGrams);
  updateCartBadge();
  renderCartSidebar();
  showToast('تم حذف المنتج من السلة', 'info');
}

function renderProductCards(products, containerId = 'productsGrid') {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (products.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1">
        <div class="empty-icon">🔍</div>
        <h3>لا توجد نتائج</h3>
        <p>جرب البحث بكلمة تانية</p>
      </div>`;
    return;
  }

  container.innerHTML = products.map((product, idx) => {
    const price50g = ProductManager.calculatePrice(product.pricePerKg, 50);
    return `
      <div class="product-card animate-on-scroll stagger-${(idx % 6) + 1}">
        <div class="product-image">
          <span class="product-tag">${product.category}</span>
          <img src="${product.image}" alt="${product.title}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 220%22><rect fill=%22%23E3F2FD%22 width=%22400%22 height=%22220%22/><text x=%22200%22 y=%22120%22 text-anchor=%22middle%22 font-size=%2250%22>🌿</text></svg>'">
          <div class="product-overlay">
            <a href="product.html?id=${product.id}" class="btn btn-primary">عرض التفاصيل</a>
          </div>
        </div>
        <div class="product-info">
          <h3 class="product-title">${product.title}</h3>
          <div class="product-subtitle">${product.titleEn}</div>
          <p class="product-desc">${product.description}</p>
          ${renderWeightSlider(product.id, product.pricePerKg, 50)}
          <div class="product-price-row">
            <div class="price-display" id="price-${product.id}">
              ${ProductManager.formatPrice(price50g)} <small>ج.م</small>
            </div>
            <button class="btn btn-solid btn-sm" onclick="addToCartFromCard(${product.id})">
              🛒 أضف للسلة
            </button>
          </div>
        </div>
      </div>`;
  }).join('');

  setTimeout(() => observeScrollAnimations(), 100);
}

function onCardSliderChange(productId, pricePerKg, grams) {
  grams = parseInt(grams);
  const price = ProductManager.calculatePrice(pricePerKg, grams);
  const valEl = document.getElementById(`wval-${productId}`);
  const priceEl = document.getElementById(`price-${productId}`);
  if (valEl) valEl.textContent = formatWeight(grams);
  if (priceEl) {
    priceEl.style.animation = 'none';
    void priceEl.offsetWidth;
    priceEl.style.animation = 'bounceIn 0.4s ease';
    priceEl.innerHTML = `${ProductManager.formatPrice(price)} <small>ج.م</small>`;
  }
}

function addToCartFromCard(productId) {
  const slider = document.getElementById(`wslider-${productId}`);
  const weight = slider ? parseInt(slider.value) : 50;
  CartManager.add(productId, weight, 1);
  updateCartBadge();
  showToast('تمت إضافة المنتج للسلة بنجاح!');

  const badge = document.querySelector('.cart-badge');
  if (badge) {
    badge.classList.remove('pulse');
    void badge.offsetWidth;
    badge.classList.add('pulse');
  }
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

function observeScrollAnimations() {
  initScrollAnimations();
}

function initWelcomeModal() {
  const visited = localStorage.getItem('atarah_visited');
  if (!visited) {
    setTimeout(() => {
      const overlay = document.querySelector('.welcome-overlay');
      if (overlay) {
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    }, 1000);
  }
}

function closeWelcomeModal() {
  const overlay = document.querySelector('.welcome-overlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  localStorage.setItem('atarah_visited', 'true');
}

function initMobileNav() {
  const btn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.mobile-nav');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const closeBtn = nav?.querySelector('.close-btn');

  if (btn && nav && overlay) {
    btn.addEventListener('click', () => {
      nav.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    const closeMobileNav = () => {
      nav.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    };

    overlay.addEventListener('click', closeMobileNav);
    if (closeBtn) closeBtn.addEventListener('click', closeMobileNav);

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });
  }
}

function loadBanner() {
  const settings = ProductManager.getSettings();
  const bannerEl = document.getElementById('bannerText');
  if (bannerEl) bannerEl.textContent = settings.bannerText;
}

function loadWelcomeContent() {
  const settings = ProductManager.getSettings();
  const titleEl = document.getElementById('welcomeTitle');
  const msgEl = document.getElementById('welcomeMessage');
  const discountEl = document.getElementById('welcomeDiscount');
  if (titleEl) titleEl.textContent = settings.welcomeTitle;
  if (msgEl) msgEl.textContent = settings.welcomeMessage;
  if (discountEl) discountEl.textContent = `خصم ${settings.discountPercent}% - كود: ${settings.discountCode}`;
}

function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute; width: 20px; height: 20px;
        background: rgba(255,255,255,0.5); border-radius: 50%;
        transform: scale(0); animation: ripple 0.6s linear;
        pointer-events: none;
      `;
      const rect = this.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left - 10) + 'px';
      ripple.style.top = (e.clientY - rect.top - 10) + 'px';
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

function initSmoothParallax() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroParticles = document.querySelectorAll('.hero-particle');
    heroParticles.forEach((p, i) => {
      const speed = 0.3 + (i * 0.1);
      p.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

function initCategoryFilter() {
  const container = document.getElementById('categoriesBar');
  const sidebarContainer = document.getElementById('sidebarCategories');
  if (!sidebarContainer) return;

  const categories = ProductManager.getCategories();
  const categoryIcons = {
    'الكل': '📦',
    'بهارات': '🌶️',
    'أعشاب': '🌿',
    'أعشاب طازجة': '🍃'
  };

  sidebarContainer.innerHTML = categories.map((cat, idx) => {
    const count = cat === 'الكل' ? ProductManager.getAll().length : ProductManager.getByCategory(cat).length;
    return `
      <li>
        <button class="sidebar-item ${idx === 0 ? 'active' : ''}" onclick="filterCategory('${cat}', this)" data-category="${cat}">
          <span class="cat-icon">${categoryIcons[cat] || '🏷️'}</span>
          <span>${cat}</span>
          <span class="cat-count">${count}</span>
        </button>
      </li>`;
  }).join('');

  if (container) {
    container.innerHTML = categories.map((cat, idx) => `
      <button class="category-btn ${idx === 0 ? 'active' : ''}" onclick="filterCategory('${cat}', this)">${cat}</button>
    `).join('');
  }
}

function filterCategory(category, btn) {
  document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.sidebar-item').forEach(b => b.classList.remove('active'));

  document.querySelectorAll(`.category-btn`).forEach(b => {
    if (b.textContent.trim() === category) b.classList.add('active');
  });
  document.querySelectorAll(`.sidebar-item`).forEach(b => {
    if (b.dataset.category === category) b.classList.add('active');
  });

  const products = ProductManager.getByCategory(category);
  renderProductCards(products);

  const grid = document.getElementById('productsGrid');
  if (grid) {
    grid.style.animation = 'none';
    void grid.offsetWidth;
    grid.style.animation = 'fadeInUp 0.5s ease';
  }
}

function initSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;

  let debounce;
  input.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      const query = input.value.trim();
      const products = query ? ProductManager.search(query) : ProductManager.getAll();
      renderProductCards(products);
    }, 300);
  });
}

function resetAdminPassword() {
  if (confirm('هل تريد إعادة تعيين كلمة المرور؟')) {
    localStorage.removeItem('atarah_admin_pass');
    alert('تم إعادة تعيين كلمة المرور. كلمة المرور الافتراضية: admin123');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadBanner();
  loadWelcomeContent();
  initWelcomeModal();
  initMobileNav();
  updateCartBadge();
  initRipple();
  initSmoothParallax();
});
