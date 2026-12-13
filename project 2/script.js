const products = [
  {
    id: 1,
    name: "استارز سرعة خفيف FG - إصدار ذهبي",
    brand: "Pro Turf",
    category: "fg",
    price: 1150,
    oldPrice: 1400,
    bestsellerRank: 1,
    magnetic: true,
    specialEdition: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "استارز كورة ترتان TF مريح للتمرين",
    brand: "PitchFit",
    category: "tf",
    price: 850,
    oldPrice: 1050,
    bestsellerRank: 2,
    magnetic: true,
    specialEdition: false,
    inStock: true,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "استارز احترافي FG بثبات عالي للمباريات",
    brand: "StrikerX",
    category: "fg",
    price: 1650,
    oldPrice: 1950,
    bestsellerRank: 3,
    magnetic: true,
    specialEdition: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "استارز نجيلة صناعية AG - نعل مرن",
    brand: "GoalLine",
    category: "ag",
    price: 1250,
    oldPrice: 1500,
    bestsellerRank: 4,
    magnetic: true,
    specialEdition: false,
    inStock: true,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "استارز سباق سريع FG - نسخة محدودة",
    brand: "TurboBoot",
    category: "fg",
    price: 1950,
    oldPrice: 2300,
    bestsellerRank: 5,
    magnetic: true,
    specialEdition: true,
    inStock: false,
    image: "https://images.unsplash.com/photo-1560769629-975ec13e6d24?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "استارز ملاعب صناعية AG ببطانة داعمة",
    brand: "CopaStep",
    category: "ag",
    price: 1450,
    oldPrice: 1650,
    bestsellerRank: 6,
    magnetic: true,
    specialEdition: true,
    inStock: true,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "استارز يومي TF للملاعب الخماسية",
    brand: "StreetKick",
    category: "tf",
    price: 750,
    oldPrice: null,
    bestsellerRank: 7,
    magnetic: false,
    specialEdition: false,
    inStock: true,
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "شرابات كورة رياضية مانعة للانزلاق للاستارز",
    brand: "GripSock",
    category: "gear",
    price: 250,
    oldPrice: null,
    bestsellerRank: 8,
    magnetic: false,
    specialEdition: false,
    inStock: true,
    image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=700&q=80"
  }
];

let cart = [];
let currentCategory = "all";
let currentSearchTerm = "";

function getDiscountPercent(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

function getSortedProducts(list) {
  const sortSelect = document.getElementById("sortSelect");
  const sortBy = sortSelect ? sortSelect.value : "bestseller";
  const copy = [...list];

  if (sortBy === "price-asc") {
    copy.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    copy.sort((a, b) => b.price - a.price);
  } else if (sortBy === "discount") {
    copy.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
  } else {
    copy.sort((a, b) => (a.bestsellerRank || 99) - (b.bestsellerRank || 99));
  }

  return copy;
}

// عرض المنتجات في الصفحة
function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  const countText = document.getElementById("productCountText");
  if (!grid) return;

  const sortedList = getSortedProducts(list);
  grid.innerHTML = "";

  if (countText) {
    countText.textContent = `عرض ${sortedList.length} منتج`;
  }

  if (sortedList.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 24px; color: #9ca3af; font-weight: 700;">لا توجد منتجات استارز مطابقة للبحث أو التصنيف الحالي.</p>`;
    return;
  }

  sortedList.forEach(product => {
    const discount = getDiscountPercent(product);
    const oldPriceHTML = product.oldPrice
      ? `<span class="old-price">${product.oldPrice.toLocaleString()} ج.م</span>`
      : "";

    const magneticBadge = product.magnetic
      ? `<span class="badge-top-right">ثبات عالي</span>`
      : "";

    const discountBadge = discount > 0
      ? `<span class="badge-top-left">خصم ${discount}%</span>`
      : "";

    const specialBadge = product.specialEdition
      ? `<span class="badge-bottom-left">سبيشال اديشن</span>`
      : "";

    const soldOutBadge = !product.inStock
      ? `<span class="badge-bottom-right">خلص</span>`
      : "";

    const actionsHTML = product.inStock
      ? `
        <div class="card-actions">
          <button type="button" class="btn-buy-now" onclick="buyNow(${product.id})">شراء الآن</button>
          <button type="button" class="add-btn" onclick="addToCart(${product.id})">أضف للسلة</button>
        </div>
      `
      : `
        <div class="card-actions">
          <button type="button" class="btn-sold-out" disabled>خلص من المخزن</button>
        </div>
      `;

    grid.innerHTML += `
      <div class="product-card">
        <div class="product-media">
          ${magneticBadge}
          ${discountBadge}
          ${specialBadge}
          ${soldOutBadge}
          <img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.src='https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=700&q=80';" />
        </div>
        <div class="product-info">
          <span class="brand-tag">${product.brand}</span>
          <h4 class="product-title">${product.name}</h4>
          <div class="price-box">
            <span class="current-price">${product.price.toLocaleString()} ج.م</span>
            ${oldPriceHTML}
          </div>
          ${actionsHTML}
        </div>
      </div>
    `;
  });
}

function applyFiltersAndSort() {
  const filtered = products.filter(p => {
    const matchesCategory = currentCategory === "all" || p.category === currentCategory;
    const term = currentSearchTerm.trim().toLowerCase();
    const matchesSearch =
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.brand.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  renderProducts(filtered);
}

// تصفية حسب القسم
function filterProducts(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  applyFiltersAndSort();
}

// البحث الفوري
const searchInputEl = document.getElementById("searchInput");
if (searchInputEl) {
  searchInputEl.addEventListener("input", (e) => {
    currentSearchTerm = e.target.value;
    applyFiltersAndSort();
  });
}

// إدارة السلة
function addToCart(id, openDrawerAfter = false) {
  const item = products.find(p => p.id === id);
  if (!item || !item.inStock) return;
  cart.push(item);
  updateCartUI();

  if (openDrawerAfter) {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (drawer && !drawer.classList.contains("open")) {
      drawer.classList.add("open");
      if (overlay) overlay.classList.add("open");
    }
    showCheckoutForm();
  }
}

function buyNow(id) {
  addToCart(id, true);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function getCartTotalAmount() {
  return cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  if (countEl) countEl.textContent = cart.length;

  const cartItemsDiv = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const form = document.getElementById("orderForm");

  if (!cartItemsDiv || !cartTotalEl) return;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = `<p class="empty-msg">سلة المشتريات فارغة حالياً.</p>`;
    cartTotalEl.textContent = "0 ج.م";
    if (form) form.style.display = "none";
    return;
  }

  let total = 0;
  cartItemsDiv.innerHTML = "";
  cart.forEach((item, index) => {
    total += item.price;
    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <div>
          <strong style="font-size: 0.88rem;">${item.name}</strong>
          <div style="color:#22c55e; font-size:0.85rem; font-weight:800;">${item.price.toLocaleString()} ج.م</div>
        </div>
        <button type="button" onclick="removeFromCart(${index})" style="background:none;border:none;color:#ef4444;font-weight:700;cursor:pointer;">حذف</button>
      </div>
    `;
  });

  cartTotalEl.textContent = `${total.toLocaleString()} ج.م`;
  prepareOrderFormData();
}

function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (drawer) drawer.classList.toggle("open");
  if (overlay) overlay.classList.toggle("open");
}

// تعبئة بيانات المنتجات والإجمالي داخل النموذج
function prepareOrderFormData() {
  const hiddenItems = document.getElementById("hiddenOrderItems");
  const hiddenTotal = document.getElementById("hiddenOrderTotal");
  const total = getCartTotalAmount();

  const itemsSummary = cart.map((item, idx) => `${idx + 1}- ${item.name} (${item.price} ج.م)`).join(" | ");

  if (hiddenItems) hiddenItems.value = itemsSummary;
  if (hiddenTotal) hiddenTotal.value = `${total.toLocaleString()} ج.م`;
}

// فتح نموذج بيانات العميل عند الضغط على إتمام الطلب الآن
function showCheckoutForm() {
  if (cart.length === 0) {
    alert("السلة فارغة! أضف استارز أولاً.");
    return;
  }

  prepareOrderFormData();

  const form = document.getElementById("orderForm");
  if (form) {
    form.style.display = "block";
    const nameInput = document.getElementById("custName");
    if (nameInput) nameInput.focus();
  }
}

// إرسال الطلب وتأكيد العملية
function submitOrderForm(e) {
  const form = e.target;
  const name = document.getElementById("custName")?.value.trim() || "";
  const phone = document.getElementById("custPhone")?.value.trim() || "";
  const address = document.getElementById("custAddress")?.value.trim() || "";
  const notes = document.getElementById("custNotes")?.value.trim() || "لا يوجد";

  if (!name || !phone || !address) {
    e.preventDefault();
    alert("من فضلك اكتب الاسم ورقم التليفون والعنوان لإتمام الطلب.");
    return;
  }

  prepareOrderFormData();

  const actionUrl = form.getAttribute("action") || "";
  if (!actionUrl || actionUrl.includes("ضع_الكود_بتاعك_هنا")) {
    e.preventDefault();
    const summary = document.getElementById("hiddenOrderItems")?.value || "";
    const totalText = document.getElementById("hiddenOrderTotal")?.value || "0 ج.م";

    alert(
      `شكراً لطلبك من Anas Cube Shop!\n` +
      `الاسم: ${name}\n` +
      `التليفون: ${phone}\n` +
      `العنوان: ${address}\n` +
      `مقاس/ملاحظات: ${notes}\n` +
      `المنتجات: ${summary}\n` +
      `الإجمالي: ${totalText}`
    );

    form.reset();
    form.style.display = "none";
    cart = [];
    updateCartUI();
    toggleCart();
    return;
  }

  setTimeout(() => {
    cart = [];
    updateCartUI();
    form.reset();
    form.style.display = "none";
  }, 500);
}

function checkout() {
  showCheckoutForm();
}

document.addEventListener("DOMContentLoaded", () => {
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", submitOrderForm);
  }
  applyFiltersAndSort();
});