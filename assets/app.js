/* Ky Duyen House — Luxury Flagship Interactivity */
(function () {
  var PRODUCTS = window.KDH_PRODUCTS || [];
  var FREE_SHIP_THRESHOLD = 150;
  var CART_KEY = "kdh_demo_bag_v2";

  var I18N = {
    en: {
      announce: "Complimentary U.S. shipping on qualifying orders $150+ · Fountain Valley Flagship",
      navShop: "Shop",
      navCollections: "Lookbook",
      navBundles: "Value Sets",
      navVideos: "Videos",
      navBoutique: "Boutique",
      eyebrow: "Fountain Valley Luxury Boutique · Est. 2006",
      heroTitle: "Radiance &amp; Longevity,<br><em>Curated Since 2006.</em>",
      heroLead: "Discover authentic Japanese longevity supplements, marine collagen, Grade AAA Golden Nest bird’s nest, clinical skincare, and CANMAKE Tokyo beauty — curated for luminous living.",
      heroCta1: "Shop Best Sellers",
      heroCta2: "Explore Lookbook",
      stat1Num: "Since 2006",
      stat1Lbl: "Fountain Valley, CA",
      stat2Num: "$150+",
      stat2Lbl: "Free U.S. Shipping",
      stat3Num: "30-Day",
      stat3Lbl: "Unopened Returns",
      bag: "Bag",
      colKicker: "Editorial Lookbook",
      colTitle: "Curated Beauty &amp; Wellness Rituals",
      colSub: "Four signature worlds of Ky Duyen House — click any ritual to explore its full collection.",
      shopKicker: "The Flagship Collection",
      shopTitle: "Best Sellers &amp; Featured Essentials",
      shopSub: "Authentic products, real Fountain Valley boutique pricing, and exclusive multi-bottle savings.",
      searchPh: "Search NMN, Fucoidan, Collagen, Golden Nest, CANMAKE…",
      addBag: "+ Add to Bag",
      added: "Added to your bag",
      emptyBag: "Your shopping bag is currently empty. Add a wellness or beauty favorite to begin.",
      checkoutBtn: "Continue to Demo Checkout",
      checkoutDone: "Demo order summary saved! To place a live order, call (714) 585-3695 or visit kyduyenhouse.com."
    },
    vi: {
      announce: "Miễn phí giao hàng tại Hoa Kỳ cho đơn từ $150 (sản phẩm áp dụng) · Fountain Valley, CA",
      navShop: "Sản Phẩm",
      navCollections: "Bộ Sưu Tập",
      navBundles: "Ưu Đãi Combo",
      navVideos: "Video",
      navBoutique: "Cửa Hàng",
      eyebrow: "Cửa Hàng Fountain Valley · Từ Năm 2006",
      heroTitle: "Sức Khỏe &amp; Sắc Đẹp,<br><em>Tuyển Chọn Thượng Hạng.</em>",
      heroLead: "Khám phá thực phẩm chức năng Nhật Bản, Collagen biển, Yến Sào Golden Nest hạng AAA, mỹ phẩm dưỡng da chuyên sâu và trang điểm CANMAKE Tokyo chính hãng từ năm 2006.",
      heroCta1: "Xem Sản Phẩm Bán Chạy",
      heroCta2: "Khám Phá Bộ Sưu Tập",
      stat1Num: "Từ 2006",
      stat1Lbl: "Fountain Valley, CA",
      stat2Num: "$150+",
      stat2Lbl: "Miễn Phí Giao Hàng",
      stat3Num: "30 Ngày",
      stat3Lbl: "Đổi Trả Nguyên Seal",
      bag: "Giỏ Hàng",
      colKicker: "Bộ Sưu Tập Nổi Bật",
      colTitle: "Bí Quyết Dưỡng Nhan &amp; Sức Khỏe",
      colSub: "Bốn danh mục tinh hoa tại Ky Duyen House — chọn danh mục để xem trọn bộ sản phẩm.",
      shopKicker: "Cửa Hàng Trực Tuyến",
      shopTitle: "Sản Phẩm Bán Chạy &amp; Nổi Bật",
      shopSub: "Đầy đủ sản phẩm thật, giá chính thức và các gói mua tặng đặc biệt.",
      searchPh: "Tìm NMN, Fucoidan, Collagen, Yến Sào, CANMAKE…",
      addBag: "+ Thêm Vào Giỏ",
      added: "Đã thêm vào giỏ hàng",
      emptyBag: "Giỏ hàng của bạn đang trống. Hãy chọn sản phẩm yêu thích để bắt đầu.",
      checkoutBtn: "Xem Tóm Tắt Đơn Hàng (Demo)",
      checkoutDone: "Đã lưu đơn hàng mẫu! Để đặt hàng thực tế, vui lòng gọi (714) 585-3695 hoặc truy cập kyduyenhouse.com."
    }
  };

  var lang = "en";
  var activeCat = "all";
  var searchQuery = "";
  var sortBy = "featured";
  var bag = loadBag();
  var qvQty = 1;

  function loadBag() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }
  function saveBag() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(bag)); } catch (e) {}
  }
  function fmt(n) {
    return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2400);
  }

  function applyLang(nextLang) {
    lang = nextLang;
    var t = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k]) el.innerHTML = t[k];
    });
    var searchEl = document.getElementById("catalogSearch");
    if (searchEl) searchEl.placeholder = t.searchPh;
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === lang);
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    renderCatalog();
    renderBag();
  }

  function filteredProducts() {
    var list = PRODUCTS.slice();
    if (activeCat === "bestsellers") {
      list = list.filter(function (p) { return p.tag === "Best Seller"; });
    } else if (activeCat !== "all") {
      list = list.filter(function (p) { return p.cat === activeCat; });
    }
    if (searchQuery.trim()) {
      var q = searchQuery.trim().toLowerCase();
      list = list.filter(function (p) {
        return p.title.toLowerCase().indexOf(q) >= 0 || p.group.toLowerCase().indexOf(q) >= 0 || p.desc.toLowerCase().indexOf(q) >= 0;
      });
    }
    if (sortBy === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
    else if (sortBy === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
    else if (sortBy === "savings") {
      list.sort(function (a, b) { return ((b.regularPrice || b.price) - b.price) - ((a.regularPrice || a.price) - a.price); });
    }
    return list;
  }

  function renderCatalog() {
    var grid = document.getElementById("productGrid");
    var countEl = document.getElementById("resultCount");
    if (!grid) return;
    var list = filteredProducts();
    if (countEl) countEl.textContent = list.length + " item" + (list.length === 1 ? "" : "s");
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state">No products match "' + esc(searchQuery) + '". Try clearing your search or switching collections.</div>';
      return;
    }
    var addLabel = I18N[lang].addBag;
    grid.innerHTML = list.map(function (p) {
      var saveAmt = p.regularPrice ? Math.round(p.regularPrice - p.price) : 0;
      var badgeHtml = saveAmt > 0
        ? '<span class="p-badge sale">Save $' + saveAmt + '</span>'
        : '<span class="p-badge">' + esc(p.tag) + '</span>';
      return '<article class="p-card" data-pid="' + esc(p.id) + '">' +
        '<div class="p-thumb" data-qv="' + esc(p.id) + '" role="button" tabindex="0" aria-label="Quick view ' + esc(p.title) + '">' +
          '<div class="p-badges">' + badgeHtml + '</div>' +
          '<img src="' + esc(p.image) + '?v=20261221v3" alt="' + esc(p.title) + '" />' +
          '<span class="p-qv-pill">Quick View</span>' +
        '</div>' +
        '<div class="p-meta">' +
          '<span class="p-group">' + esc(p.group) + '</span>' +
          '<h3 class="p-title" data-qv="' + esc(p.id) + '">' + esc(p.title) + '</h3>' +
          (p.bundle ? '<span class="p-bundle">' + esc(p.bundle) + '</span>' : "") +
          '<div class="p-price-row">' +
            '<span class="p-price">' + fmt(p.price) + '</span>' +
            (p.regularPrice ? '<span class="p-reg">' + fmt(p.regularPrice) + '</span>' : "") +
          '</div>' +
        '</div>' +
        '<div class="p-actions">' +
          '<button type="button" class="p-add" data-add="' + esc(p.id) + '">' + esc(addLabel) + '</button>' +
          '<button type="button" class="p-view" data-qv="' + esc(p.id) + '" aria-label="Quick view ' + esc(p.title) + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>' +
          '</button>' +
        '</div>' +
      '</article>';
    }).join("");
  }

  function addToBag(id, qty) {
    qty = qty || 1;
    var prod = PRODUCTS.find(function (p) { return p.id === id; });
    if (!prod) return;
    var existing = bag.find(function (item) { return item.id === id; });
    if (existing) existing.qty += qty;
    else bag.push({ id: id, qty: qty });
    saveBag();
    renderBag();
    showToast(I18N[lang].added + ": " + prod.title.slice(0, 36) + (prod.title.length > 36 ? "…" : ""));
  }

  function updateQty(id, delta) {
    var item = bag.find(function (i) { return i.id === id; });
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) bag = bag.filter(function (i) { return i.id !== id; });
    saveBag();
    renderBag();
  }

  function renderBag() {
    var count = bag.reduce(function (s, i) { return s + i.qty; }, 0);
    var badge = document.getElementById("bagCount");
    if (badge) badge.textContent = String(count);
    var body = document.getElementById("bagBody");
    var subtotalEl = document.getElementById("bagSubtotal");
    var shipText = document.getElementById("shipText");
    var shipFill = document.getElementById("shipFill");
    var checkoutBtn = document.getElementById("checkoutBtn");
    if (!body) return;
    var subtotal = 0;
    var rows = bag.map(function (entry) {
      var p = PRODUCTS.find(function (x) { return x.id === entry.id; });
      if (!p) return "";
      subtotal += p.price * entry.qty;
      return '<div class="bag-item">' +
        '<img src="' + esc(p.image) + '?v=20261221v3" alt="' + esc(p.title) + '" />' +
        '<div><h4>' + esc(p.title) + '</h4>' +
          '<div class="p-price-row" style="padding-top:0"><span class="p-price" style="font-size:0.9rem">' + fmt(p.price) + '</span>' +
          (p.regularPrice ? '<span class="p-reg">' + fmt(p.regularPrice) + '</span>' : "") + '</div>' +
          '<div class="bag-item-foot">' +
            '<div class="qty-box">' +
              '<button type="button" data-qty-id="' + esc(p.id) + '" data-qty-delta="-1" aria-label="Decrease quantity">−</button>' +
              '<span>' + entry.qty + '</span>' +
              '<button type="button" data-qty-id="' + esc(p.id) + '" data-qty-delta="1" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<strong style="font-size:0.86rem">' + fmt(p.price * entry.qty) + '</strong>' +
          '</div>' +
        '</div></div>';
    }).join("");
    body.innerHTML = rows || '<div class="empty-state" style="padding:36px 16px">' + esc(I18N[lang].emptyBag) + '</div>';
    if (subtotalEl) subtotalEl.textContent = fmt(subtotal);
    if (checkoutBtn) {
      checkoutBtn.disabled = bag.length === 0;
      checkoutBtn.textContent = I18N[lang].checkoutBtn;
    }
    var pct = Math.min(100, Math.round((subtotal / FREE_SHIP_THRESHOLD) * 100));
    if (shipFill) shipFill.style.width = pct + "%";
    if (shipText) {
      if (subtotal >= FREE_SHIP_THRESHOLD) {
        shipText.innerHTML = "<strong>Unlocked:</strong> Complimentary U.S. Shipping on qualifying items!";
      } else {
        shipText.innerHTML = "Add <strong>" + fmt(FREE_SHIP_THRESHOLD - subtotal) + "</strong> more for Complimentary U.S. Shipping ($150+).";
      }
    }
  }

  function openQuickView(id) {
    var p = PRODUCTS.find(function (x) { return x.id === id; });
    if (!p) return;
    qvQty = 1;
    var modal = document.getElementById("qvModal");
    var box = document.getElementById("qvContent");
    if (!modal || !box) return;
    var saveAmt = p.regularPrice ? Math.round(p.regularPrice - p.price) : 0;
    box.innerHTML = '<div class="qv-grid">' +
      '<div class="qv-media"><img src="' + esc(p.image) + '?v=20261221v3" alt="' + esc(p.title) + '" /></div>' +
      '<div><span class="glass-tag gold">' + esc(p.group) + '</span>' +
        '<h3 class="qv-title">' + esc(p.title) + '</h3>' +
        '<div class="p-price-row" style="margin-bottom:12px"><span class="p-price" style="font-size:1.38rem">' + fmt(p.price) + '</span>' +
        (p.regularPrice ? '<span class="p-reg" style="font-size:0.95rem">' + fmt(p.regularPrice) + '</span>' : "") +
        (saveAmt > 0 ? '<span class="p-badge sale">Save $' + saveAmt + '</span>' : "") + '</div>' +
        (p.bundle ? '<div class="p-bundle" style="margin-bottom:12px">' + esc(p.bundle) + '</div>' : "") +
        '<p class="qv-desc">' + esc(p.desc) + '</p>' +
        '<div class="qty-row">' +
          '<div class="qty-box"><button type="button" id="qvDec" aria-label="Decrease">−</button><span id="qvQtyVal">1</span><button type="button" id="qvInc" aria-label="Increase">+</button></div>' +
          '<button type="button" class="btn btn-primary" id="qvAddBtn" style="flex:1">' + esc(I18N[lang].addBag) + '</button>' +
        '</div>' +
        '<a href="' + esc(p.url) + '" target="_blank" rel="noopener" style="font-size:0.82rem;color:var(--rose);font-weight:600">View original listing on kyduyenhouse.com ↗</a>' +
      '</div></div>';
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("qvDec").onclick = function () {
      qvQty = Math.max(1, qvQty - 1);
      document.getElementById("qvQtyVal").textContent = String(qvQty);
    };
    document.getElementById("qvInc").onclick = function () {
      qvQty += 1;
      document.getElementById("qvQtyVal").textContent = String(qvQty);
    };
    document.getElementById("qvAddBtn").onclick = function () {
      addToBag(p.id, qvQty);
      closeQuickView();
      openBag();
    };
  }

  function closeQuickView() {
    var modal = document.getElementById("qvModal");
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
  }
  function openBag() {
    var d = document.getElementById("bagDrawer");
    if (d) d.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeBag() {
    var d = document.getElementById("bagDrawer");
    if (d) d.hidden = true;
    document.body.style.overflow = "";
  }
  function openVideo(ytId, title) {
    var modal = document.getElementById("videoModal");
    var box = document.getElementById("videoContent");
    if (!modal || !box) return;
    box.innerHTML = '<h3 style="margin:0 36px 14px 0;font-family:var(--font-serif);font-size:1.55rem">' + esc(title) + '</h3>' +
      '<iframe class="video-frame" src="https://www.youtube.com/embed/' + esc(ytId) + '?autoplay=1" title="' + esc(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeVideo() {
    var modal = document.getElementById("videoModal");
    var box = document.getElementById("videoContent");
    if (box) box.innerHTML = "";
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
  }

  function setCategory(cat, scrollToShop) {
    activeCat = cat;
    document.querySelectorAll(".pill[data-cat]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.cat === cat);
    });
    renderCatalog();
    if (scrollToShop) {
      var el = document.getElementById("shop");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  document.addEventListener("click", function (e) {
    var addBtn = e.target.closest("[data-add]");
    if (addBtn) { addToBag(addBtn.dataset.add, 1); return; }
    var qvBtn = e.target.closest("[data-qv]");
    if (qvBtn) { openQuickView(qvBtn.dataset.qv); return; }
    var catBtn = e.target.closest("[data-cat]");
    if (catBtn) { setCategory(catBtn.dataset.cat, catBtn.hasAttribute("data-scroll-shop")); return; }
    var qtyBtn = e.target.closest("[data-qty-id]");
    if (qtyBtn) { updateQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta)); return; }
    var vidBtn = e.target.closest("[data-yt]");
    if (vidBtn) { openVideo(vidBtn.dataset.yt, vidBtn.dataset.ytTitle || "Featured Video"); return; }
    if (e.target.closest("[data-close-qv]") || e.target.id === "qvModal") closeQuickView();
    if (e.target.closest("[data-close-bag]") || e.target.id === "bagDrawer") closeBag();
    if (e.target.closest("[data-close-video]") || e.target.id === "videoModal") closeVideo();
    if (e.target.closest("[data-close-mnav]") || e.target.id === "mobileNav") {
      document.getElementById("mobileNav").hidden = true;
      document.body.style.overflow = "";
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeQuickView(); closeBag(); closeVideo();
      var mn = document.getElementById("mobileNav");
      if (mn && !mn.hidden) { mn.hidden = true; document.body.style.overflow = ""; }
    }
  });

  var openBagBtn = document.getElementById("openBagBtn");
  if (openBagBtn) openBagBtn.addEventListener("click", openBag);
  var openMenuBtn = document.getElementById("openMenuBtn");
  if (openMenuBtn) openMenuBtn.addEventListener("click", function () {
    document.getElementById("mobileNav").hidden = false;
    document.body.style.overflow = "hidden";
  });
  document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.dataset.lang); });
  });
  var searchInput = document.getElementById("catalogSearch");
  if (searchInput) searchInput.addEventListener("input", function (e) { searchQuery = e.target.value; renderCatalog(); });
  var sortSelect = document.getElementById("catalogSort");
  if (sortSelect) sortSelect.addEventListener("change", function (e) { sortBy = e.target.value; renderCatalog(); });
  var checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) checkoutBtn.addEventListener("click", function () { showToast(I18N[lang].checkoutDone); });

  renderCatalog();
  renderBag();
})();
