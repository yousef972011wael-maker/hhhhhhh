const ProductManager = {
  STORAGE_KEY: 'atarah_products',
  SETTINGS_KEY: 'atarah_settings',

  defaultProducts: [
    { id: 1, title: "قرفة سيلانية", titleEn: "Ceylon Cinnamon", description: "قرفة سيلانية أصلية بنكهة عميقة ورائحة مميزة. من أفضل أنواع القرفة اللي بتتستخدم في الطبخ والمشروبات السخنة.", benefits: ["بتقلل السكر في الدم", "مضادة للالتهابات", "بتحسن الهضم", "غنية بمضادات الأكسدة"], image: "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=400", pricePerKg: 280, category: "بهارات", inStock: true },
    { id: 2, title: "كمون مطحون", titleEn: "Ground Cumin", description: "كمون مطحون طازج بنكهة قوية ومميزة. أساسي في المطبخ المصري والعربي.", benefits: ["مفيد للهضم", "بيقوي المناعة", "مصدر كويس للحديد", "بيساعد على التنحيف"], image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400", pricePerKg: 120, category: "بهارات", inStock: true },
    { id: 3, title: "زعتر بلدي", titleEn: "Thyme", description: "زعتر بلدي أصلي من الحقول المصرية. رائحته فواحة وطعمه لا يُقاوم.", benefits: ["مضاد للبكتيريا", "مفيد للتنفس", "بيقوي العظام", "مضاد للفطريات"], image: "https://images.unsplash.com/photo-1515686851038-77ca180e4b0e?w=400", pricePerKg: 150, category: "أعشاب", inStock: true },
    { id: 4, title: "كركم نباتي", titleEn: "Turmeric", description: "كركم نباتي نقي بلونه الذهبي الجميل وفوائده الصحية المتعددة.", benefits: ["مضاد للالتهابات", "مفيد للكبد", "بيحسن المزاج", "مضاد للأكسدة"], image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400", pricePerKg: 200, category: "بهارات", inStock: true },
    { id: 5, title: "نعناع مجفف", titleEn: "Dried Mint", description: "نعناع مجفف طبيعياً بنكهة منعشة. مثالي للشاي والأطباق المختلفة.", benefits: ["بيهدي المعدة", "بيحسن التنفس", "مفيد للصداع", "بيخفف الغثيان"], image: "https://images.unsplash.com/photo-1628557044792-f8d0e4944795?w=400", pricePerKg: 100, category: "أعشاب", inStock: true },
    { id: 6, title: "هيل أخضر", titleEn: "Green Cardamom", description: "هيل أخضر فاخر بنكهة عطرية مميزة. أساسي في المشروبات والحلويات.", benefits: ["بيحسن الهضم", "مضاد للإسهال", "بيزيل الرائحة الكريهة", "مفيد للأسنان"], image: "https://images.unsplash.com/photo-1599909036321-c55e09aa4c0d?w=400", pricePerKg: 600, category: "بهارات", inStock: true },
    { id: 7, title: "يانسون مطحون", titleEn: "Ground Fennel", description: "يانسون مطحون بنكهة حلوة خفيفة. ممتاز للشاي والمعدة.", benefits: ["مفيد للمعدة", "بيزيل الانتفاخ", "مفيد للتنفس", "بيحسن الإرضاع"], image: "https://images.unsplash.com/photo-1583265627959-fb7042f60a58?w=400", pricePerKg: 90, category: "بهارات", inStock: true },
    { id: 8, title: "ريحان طازج", titleEn: "Fresh Basil", description: "ريحان طازج بورق أخضر غامق ورائحة عطرية فواحة.", benefits: ["مضاد للبكتيريا", "بيحسن المزاج", "مفيد للجلد", "مضاد للأكسدة"], image: "https://images.unsplash.com/photo-1600698535002-dbe3e205750e?w=400", pricePerKg: 80, category: "أعشاب طازجة", inStock: true },
    { id: 9, title: "فلفل أسود مطحون", titleEn: "Ground Black Pepper", description: "فلفل أسود مطحون ناعم بتذوقته القوية والحرارية. أساسي في كل المطبخ.", benefits: ["بيحسن الهضم", "مفيد للتنحيف", "مضاد للاكتئاب", "بيزيل التقلصات"], image: "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=400", pricePerKg: 180, category: "بهارات", inStock: true },
    { id: 10, title: "بابونج", titleEn: "Chamomile", description: "بابونج مجفف طبيعي لعمل أشهى الشاي المهدئ والنوم الهنيء.", benefits: ["بيهدي الأعصاب", "بيحسن النوم", "مفيد للبشرة", "مضاد للالتهابات"], image: "https://images.unsplash.com/photo-1563911892437-1feda0179e1b?w=400", pricePerKg: 250, category: "أعشاب", inStock: true },
    { id: 11, title: "قرنفل", titleEn: "Cloves", description: "قرنفل كامل بنكهة قوية وعطرة. مفيد للأسنان والمعدة.", benefits: ["مفيد للأسنان", "مضاد للبكتيريا", "بيحسن الهضم", "مفيد للجهاز المناعي"], image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400", pricePerKg: 450, category: "بهارات", inStock: true },
    { id: 12, title: "شمر", titleEn: "Fennel Seeds", description: "بذور شمر كاملة بنكهة حلوة عطرة. ممتازة للمعده والتنفس.", benefits: ["بيزيل الانتفاخ", "مفيد للتنفس", "بيحسن الرضاعة", "مضاد للتشنجات"], image: "https://images.unsplash.com/photo-1583265627959-fb7042f60a58?w=400", pricePerKg: 110, category: "بهارات", inStock: true }
  ],

  defaultSettings: {
    bannerText: "توصيل مجاني للطلبات فوق 500 ج.م | خصم 10% على أول طلب",
    welcomeTitle: "أهلاً بيك في عطارة الشهداء!",
    welcomeMessage: "أهلاً وسهلاً بيك في محل عطارة الشهداء - أكبر محل عطارات في مصر. اكتشف أجود أنواع البهارات والأعشاب الطبيعية بأسعار منافسة.",
    discountCode: "AHLAN10",
    discountPercent: 10
  },

  init() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.defaultProducts));
    }
    if (!localStorage.getItem(this.SETTINGS_KEY)) {
      localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(this.defaultSettings));
    }
  },

  getAll() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
  },

  getById(id) {
    return this.getAll().find(p => p.id === parseInt(id));
  },

  getByCategory(category) {
    if (category === 'الكل') return this.getAll();
    return this.getAll().filter(p => p.category === category);
  },

  search(query) {
    const q = query.toLowerCase();
    return this.getAll().filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.titleEn.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  },

  add(product) {
    const products = this.getAll();
    product.id = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push(product);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(products));
    return product;
  },

  update(id, data) {
    const products = this.getAll();
    const idx = products.findIndex(p => p.id === parseInt(id));
    if (idx !== -1) {
      products[idx] = { ...products[idx], ...data };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(products));
      return products[idx];
    }
    return null;
  },

  delete(id) {
    const products = this.getAll().filter(p => p.id !== parseInt(id));
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(products));
  },

  getSettings() {
    return JSON.parse(localStorage.getItem(this.SETTINGS_KEY)) || this.defaultSettings;
  },

  updateSettings(data) {
    const settings = this.getSettings();
    const updated = { ...settings, ...data };
    localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(updated));
    return updated;
  },

  getCategories() {
    const cats = [...new Set(this.getAll().map(p => p.category))];
    return ['الكل', ...cats];
  },

  formatPrice(price) {
    return price.toFixed(2);
  },

  calculatePrice(pricePerKg, weightGrams) {
    return (pricePerKg / 1000) * weightGrams;
  }
};

const CartManager = {
  STORAGE_KEY: 'atarah_cart',

  getAll() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
  },

  add(productId, weightGrams, quantity = 1) {
    const cart = this.getAll();
    const product = ProductManager.getById(productId);
    if (!product) return;

    const existing = cart.find(item => item.productId === productId && item.weightGrams === weightGrams);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ productId, weightGrams, quantity });
    }
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
    return cart;
  },

  updateQuantity(productId, weightGrams, quantity) {
    const cart = this.getAll();
    const item = cart.find(i => i.productId === productId && i.weightGrams === weightGrams);
    if (item) {
      if (quantity <= 0) {
        return this.remove(productId, weightGrams);
      }
      item.quantity = quantity;
    }
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
    return cart;
  },

  remove(productId, weightGrams) {
    const cart = this.getAll().filter(i => !(i.productId === productId && i.weightGrams === weightGrams));
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
    return cart;
  },

  clear() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify([]));
  },

  getCount() {
    return this.getAll().reduce((sum, item) => sum + item.quantity, 0);
  },

  getItemsWithDetails() {
    return this.getAll().map(item => {
      const product = ProductManager.getById(item.productId);
      if (!product) return null;
      const unitPrice = ProductManager.calculatePrice(product.pricePerKg, item.weightGrams);
      const totalPrice = unitPrice * item.quantity;
      return { ...item, product, unitPrice, totalPrice };
    }).filter(Boolean);
  },

  getSubtotal() {
    return this.getItemsWithDetails().reduce((sum, item) => sum + item.totalPrice, 0);
  },

  getDeposit() {
    return this.getSubtotal() * 0.20;
  },

  getRemaining() {
    return this.getSubtotal() - this.getDeposit();
  }
};

const OrderManager = {
  STORAGE_KEY: 'atarah_orders',

  getAll() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
  },

  add(order) {
    const orders = this.getAll();
    order.id = orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1;
    order.date = new Date().toLocaleString('ar-EG');
    order.status = 'جديد';
    orders.push(order);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(orders));
    return order;
  },

  updateStatus(id, status) {
    const orders = this.getAll();
    const order = orders.find(o => o.id === parseInt(id));
    if (order) {
      order.status = status;
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(orders));
    }
  },

  delete(id) {
    const orders = this.getAll().filter(o => o.id !== parseInt(id));
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(orders));
  }
};

ProductManager.init();
