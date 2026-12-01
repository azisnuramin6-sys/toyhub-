// ==========================================
// 1. DATA PRODUK TOY HUB
// ==========================================
const DEFAULT_PRODUCTS = [
  { id: 1, name: "Boneka Beruang Cokelat Jumbo", category: "Boneka", price: 85000, icon: "🧸", image: "", desc: "Boneka beruang ukuran jumbo 60cm berbahan rasfur halus dan isian dakron full empuk, aman berstandar SNI.", variants: ["Cokelat Tua", "Krem", "Cokelat Muda"] },
  { id: 2, name: "Boneka Kelinci Pink Pastel", category: "Boneka", price: 45000, icon: "🐰", image: "", desc: "Boneka kelinci telinga panjang dengan warna pink pastel lembut, cocok untuk kado ulang tahun.", variants: ["Pink", "Putih", "Ungu Pastel"] },
  { id: 3, name: "Plushie Kucing Oren Gemoy", category: "Plushie", price: 38000, icon: "🐱", image: "", desc: "Plushie kucing bulat super lembut yang nyaman dijadikan bantal peluk maupun pajangan kamar.", variants: ["Oren", "Abu-abu", "Calico"] },
  { id: 4, name: "Boneka Bebek Topi Kuning", category: "Plushie", price: 32000, icon: "🐥", image: "", desc: "Boneka bebek lucu lengkap dengan aksesoris topi rajut yang bisa dilepas pasang.", variants: ["Topi Kuning", "Topi Pink"] },
  { id: 5, name: "Lego Balok Edukasi 120 Pcs", category: "Mainan Edukasi", price: 65000, icon: "🧱", image: "", desc: "Set balok susun warna-warni untuk melatih motorik halus dan imajinasi anak usia 3+ tahun.", variants: ["120 Pcs", "240 Pcs"] },
  { id: 6, name: "Robot Transformer Mini", category: "Action Figure", price: 55000, icon: "🤖", image: "", desc: "Action figure robot yang bisa diubah menjadi mobil dalam beberapa langkah mudah.", variants: ["Biru", "Merah", "Kuning"] },
  { id: 7, name: "Mobil Remote Control Offroad", category: "Mainan Anak", price: 125000, icon: "🚙", image: "", desc: "Mobil RC suspensi kuat dengan ban karet anti-slip, termasuk baterai isi ulang USB.", variants: ["Merah", "Hijau Army"] },
  { id: 8, name: "Boneka Panda Lucu 30cm", category: "Boneka", price: 49000, icon: "🐼", image: "", desc: "Boneka panda hitam-putih klasik dengan bulu lembut yang tidak mudah rontok.", variants: ["30cm", "45cm"] }
];

function getProducts() {
  const saved = localStorage.getItem("toyhub_products");
  if (!saved) {
    localStorage.setItem("toyhub_products", JSON.stringify(DEFAULT_PRODUCTS));
    return [...DEFAULT_PRODUCTS];
  }
  return JSON.parse(saved);
}

function saveProducts(list) {
  localStorage.setItem("toyhub_products", JSON.stringify(list));
  PRODUCTS = list;
}

function resetProducts() {
  localStorage.setItem("toyhub_products", JSON.stringify(DEFAULT_PRODUCTS));
  PRODUCTS = [...DEFAULT_PRODUCTS];
}

let PRODUCTS = getProducts();

// ==========================================
// 2. DATA PESANAN
// ==========================================
function getOrders() {
  return JSON.parse(localStorage.getItem("toyhub_orders") || "[]");
}

function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem("toyhub_orders", JSON.stringify(orders));
  localStorage.setItem("toyhub_last_order", order.id);
}

function updateOrderStatus(orderId, status) {
  const orders = getOrders().map(o => (o.id === orderId ? { ...o, status } : o));
  localStorage.setItem("toyhub_orders", JSON.stringify(orders));
}

// ==========================================
// 3. SISTEM PEMISAH ROLE (ADMIN & CUSTOMER)
// ==========================================
function initDefaultUsers() {
  const existing = JSON.parse(localStorage.getItem("toyhub_users") || "[]");
  const defaultUsers = [
    { name: "Admin Toy Hub", email: "admin@toyhub.id", phone: "08113164001", password: "admin123", role: "admin" },
    { name: "Customer Demo", email: "demo@toyhub.id", phone: "081234567890", password: "123456", role: "customer" }
  ];

  const merged = [
    ...defaultUsers.filter(du => !existing.some(eu => eu.email === du.email)),
    ...existing.map(eu => ({ ...eu, role: eu.role || "customer" }))
  ];
  localStorage.setItem("toyhub_users", JSON.stringify(merged));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("toyhub_current_user") || "null");
}

function logoutUser() {
  localStorage.removeItem("toyhub_current_user");
  alert("Kamu berhasil keluar.");
  window.location.href = "login.html";
}

// ==========================================
// 4. KERANJANG BELANJA
// ==========================================
function formatRupiah(num) {
  return "Rp" + Number(num).toLocaleString("id-ID");
}

function getCart() {
  return JSON.parse(localStorage.getItem("toyhub_cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("toyhub_cart", JSON.stringify(cart));
  renderCartUI();
}

function addToCart(productId, qty = 1, variant = "") {
  const product = getProducts().find(p => p.id === productId);
  if (!product) return;

  const selectedVariant = variant || (product.variants ? product.variants[0] : "Standar");
  const cart = getCart();
  const existing = cart.find(item => item.id === productId && item.variant === selectedVariant);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, variant: selectedVariant, qty });
  }
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function checkoutCart() {
  window.location.href = "checkout.html";
}

// ==========================================
// 5. HEADER & FOOTER OTOMATIS
// ==========================================
function renderLayout(activePage) {
  initDefaultUsers();

  const headerEl = document.getElementById("header-placeholder");
  const footerEl = document.getElementById("footer-placeholder");
  const currentUser = getCurrentUser();

  // Tentukan tombol akun di pojok kanan atas berdasarkan role
  let authLinkHTML = `<a href="login.html">👤 Login</a>`;
  if (currentUser) {
    if (currentUser.role === "admin") {
      authLinkHTML = `<a href="admin.html" style="color:#d35400; font-weight:bold;">⚙️ Panel Admin</a>`;
    } else {
      authLinkHTML = `<a href="akun.html">👤 Halo, ${currentUser.name.split(" ")[0]}</a>`;
    }
  }

  if (headerEl) {
    headerEl.innerHTML = `
      <div class="top-bar">
        <div>Yuk Beli di <strong>Toy Hub</strong> — Pusat Mainan & Boneka Lucu</div>
        <div class="top-bar-right">
          <span>📞 Bantuan: 0811-3164-001</span>
          <a href="kontak.html#lacak">📦 Telusuri Pesanan</a>
          ${authLinkHTML}
        </div>
      </div>

      <header class="main-header">
        <a href="index.html" class="logo">🧸 Toy Hub</a>

        <div class="search-area">
          <form class="search-box" onsubmit="handleSearch(event)">
            <input type="text" id="global-search" placeholder="Aku mau Belanja..." />
            <button type="submit">Cari</button>
          </form>
          <div class="trending-tags">
            <span>Trending:</span>
            <a href="katalog.html?q=boneka">#boneka-lucu</a>
            <a href="katalog.html?q=plushie">#toyhub</a>
            <a href="katalog.html?q=edukasi">#mainan-edukasi</a>
            <a href="katalog.html?q=beruang">#boneka-premium</a>
          </div>
        </div>

        <div class="header-icons" id="header-cart-wrapper">
          <button class="icon-btn" title="Notifikasi" onclick="alert('Belum ada notifikasi baru.')">
            🔔<span class="badge">0</span>
          </button>
          <button class="icon-btn" title="Keranjang" onclick="toggleCart()">
            🛒<span class="badge" id="cart-count">0</span>
          </button>

          <div class="cart-popover" id="cart-popover">
            <div id="cart-content"></div>
          </div>
        </div>
      </header>

      <nav class="navbar">
        <a href="katalog.html" class="${activePage === 'katalog' ? 'active' : ''}">☰ Kategori</a>
        <a href="index.html" class="${activePage === 'beranda' ? 'active' : ''}">Beranda</a>
        <a href="tentang.html" class="${activePage === 'tentang' ? 'active' : ''}">Tentang & Klien</a>
        <a href="artikel.html" class="${activePage === 'artikel' ? 'active' : ''}">Artikel</a>
        <a href="kontak.html" class="${activePage === 'kontak' ? 'active' : ''}">Kontak</a>
      </nav>
    `;
  }

  if (footerEl) {
    footerEl.innerHTML = `
      <footer>
        <p><strong>Toy Hub Official Shop</strong> — Marketplace Mainan & Boneka Terlengkap</p>
        <p style="margin-top:6px; opacity:0.8;">&copy; 2026 Toy Hub. Semua Hak Dilindungi.</p>
      </footer>
    `;
  }

  renderCartUI();
}

function toggleCart() {
  const popover = document.getElementById("cart-popover");
  if (popover) popover.classList.toggle("show");
}

document.addEventListener("click", function (e) {
  const wrapper = document.getElementById("header-cart-wrapper");
  const popover = document.getElementById("cart-popover");
  if (wrapper && popover && !wrapper.contains(e.target)) {
    popover.classList.remove("show");
  }
});

function renderCartUI() {
  const cart = getCart();
  const countEl = document.getElementById("cart-count");
  const contentEl = document.getElementById("cart-content");
  if (!countEl || !contentEl) return;

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = totalQty;

  if (cart.length === 0) {
    contentEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-big-icon">🛒</div>
        <h4>Wah keranjang belanjaanmu kosong!</h4>
        <p>Daripada dianggurin, mending isi dengan barang-barang impianmu. Yuk, cek sekarang!</p>
        <a href="katalog.html" class="btn-primary" style="width:100%;">Mulai Belanja</a>
      </div>
    `;
  } else {
    let total = 0;
    const itemsHTML = cart.map((item, idx) => {
      total += item.price * item.qty;
      return `
        <div class="cart-item">
          <div>
            <strong>${item.icon} ${item.name}</strong><br>
            <small style="color:#666;">${item.variant || 'Standar'} • ${item.qty} x ${formatRupiah(item.price)}</small>
          </div>
          <button onclick="removeFromCart(${idx})" style="border:none;background:none;color:red;cursor:pointer;font-weight:bold;">✕</button>
        </div>
      `;
    }).join("");

    contentEl.innerHTML = `
      <h4 style="margin-bottom:10px;">Keranjang Belanja</h4>
      <div style="max-height:240px; overflow-y:auto;">${itemsHTML}</div>
      <div class="cart-total"><span>Total:</span><span>${formatRupiah(total)}</span></div>
      <button class="btn-primary" style="width:100%;" onclick="checkoutCart()">Checkout Sekarang</button>
    `;
  }
}

function handleSearch(e) {
  e.preventDefault();
  const q = document.getElementById("global-search").value.trim();
  window.location.href = `katalog.html?q=${encodeURIComponent(q)}`;
}

function renderProductCards(list, targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `<p>Produk tidak ditemukan. Coba kata kunci lain.</p>`;
    return;
  }

  container.innerHTML = list.map(p => {
    const thumbContent = p.image ? `<img src="${p.image}" alt="${p.name}" />` : p.icon;
    return `
      <div class="product-card">
        <div>
          <a href="detail-produk.html?id=${p.id}">
            <div class="product-thumb">${thumbContent}</div>
            <div class="product-cat">${p.category}</div>
            <div class="product-name">${p.name}</div>
          </a>
          <div class="product-price">${formatRupiah(p.price)}</div>
        </div>
        <div style="display:flex; gap:8px;">
          <a href="detail-produk.html?id=${p.id}" class="btn-outline" style="flex:1; padding:8px; font-size:13px; text-align:center;">Detail</a>
          <button class="btn-primary" style="flex:1; padding:8px; font-size:13px;" onclick="addToCart(${p.id}); alert('Ditambahkan ke keranjang!')">+ Keranjang</button>
        </div>
      </div>
    `;
  }).join("");
}