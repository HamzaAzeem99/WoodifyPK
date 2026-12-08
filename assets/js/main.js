const WOODIFY_CATALOG = [
  {
    id: "ivory-bolster-loveseat",
    name: "Aurelia Ivory Bolster Loveseat",
    category: "loveseats",
    categoryLabel: "2-Seater Loveseat",
    price: 98500,
    tag: "Bestseller",
    image: "assets/images/sofa-ivory-loveseat.jpg",
    dimensions: "66\" W × 34\" D × 32\" H",
    frame: "Seasoned Solid Sheesham & Ashwood",
    upholstery: "Stain-Resistant Belgian Linen Weave",
    description: "Clean architectural lines paired with cylindrical bolster cushions and warm walnut-stained solid wood legs. Ideal for modern apartments and formal drawing rooms."
  },
  {
    id: "sage-corduroy-sectional",
    name: "CloudLine Corduroy L-Sectional",
    category: "sectionals",
    categoryLabel: "L-Shape Sectional",
    price: 215000,
    tag: "Signature Piece",
    image: "assets/images/sofa-sage-sectional.jpg",
    dimensions: "112\" W × 68\" D × 33\" H",
    frame: "Kiln-Dried Kikar & Heavy-Duty Webbing",
    upholstery: "Plush Wide-Wale Sage Chenille Corduroy",
    description: "Deep tufted lounge seating with a modular chaise ottoman. Engineered with high-resilience 40-density master foam for sink-in comfort that retains its silhouette."
  },
  {
    id: "cream-minimal-3seater",
    name: "Nordic Sand 3-Seater Sofa",
    category: "3-seaters",
    categoryLabel: "3-Seater Sofa",
    price: 132000,
    tag: "New Arrival",
    image: "assets/images/sofa-cream-3seater.jpg",
    dimensions: "84\" W × 35\" D × 31\" H",
    frame: "Solid Ashwood Frame & Matte Steel Legs",
    upholstery: "Textured Oatmeal Bouclé Blend",
    description: "Balanced proportions with angled side pillows and sleek matte-black steel legs. Built for sunlit living rooms across Lahore, Karachi, and Islamabad."
  },
  {
    id: "navy-leather-3seater",
    name: "Regent Midnight Leather 3-Seater",
    category: "3-seaters",
    categoryLabel: "Executive Leather",
    price: 168000,
    tag: "Executive",
    image: "assets/images/sofa-navy-leather.jpg",
    dimensions: "86\" W × 36\" D × 33\" H",
    frame: "Solid Teak Base with Brushed Brass Feet",
    upholstery: "Full-Grain Top-Coat Midnight Navy Leatherette",
    description: "Tailored executive sofa finished in deep midnight navy upholstery with brushed champagne-brass legs. Effortless to maintain and built for high-traffic lounges."
  },
  {
    id: "charcoal-tufted-plush",
    name: "Obsidian Deep-Tufted 3-Seater",
    category: "3-seaters",
    categoryLabel: "3-Seater Sofa",
    price: 142000,
    tag: "Most Requested",
    image: "assets/images/sofa-charcoal-plush.jpg",
    dimensions: "88\" W × 37\" D × 32\" H",
    frame: "Reinforced Solid Hardwood",
    upholstery: "Matte Charcoal Suede-Touch Velvet",
    description: "Monolithic comfort in rich charcoal matte fabric with subtle single-button back tufting and extra-deep seat cushions."
  },
  {
    id: "espresso-modern-2seater",
    name: "Walnut Espresso Studio Sofa",
    category: "loveseats",
    categoryLabel: "2-Seater Sofa",
    price: 94000,
    tag: "Compact Luxury",
    image: "assets/images/sofa-espresso-modern.jpg",
    dimensions: "64\" W × 33\" D × 32\" H",
    frame: "Solid Sheesham Core",
    upholstery: "Espresso Micro-Weave Performance Fabric",
    description: "Crisp track arms and supportive dual-seat cushions in warm cocoa espresso, tailored for modern TV lounges, bedrooms, and executive offices."
  },
  {
    id: "blush-scallop-arch",
    name: "Bellagio Scalloped Arch Sofa",
    category: "statement",
    categoryLabel: "Statement Piece",
    price: 154000,
    tag: "Artisan Edition",
    image: "assets/images/sofa-blush-arch.jpg",
    dimensions: "78\" W × 34\" D × 35\" H",
    frame: "Hand-Carved Steam-Bent Hardwood",
    upholstery: "Dusty Rose Turkish Chenille",
    description: "Inspired by Art Deco curves, featuring concentric hand-channeled backrest arches that serve as the sculptural centerpiece of any drawing room."
  },
  {
    id: "sand-classic-2seater",
    name: "Dune Warm Beige Studio Sofa",
    category: "loveseats",
    categoryLabel: "2-Seater Sofa",
    price: 96000,
    tag: "In Stock",
    image: "assets/images/sofa-sand-classic.jpg",
    dimensions: "65\" W × 33\" D × 32\" H",
    frame: "Seasoned Solid Kikar",
    upholstery: "Warm Champagne Linen",
    description: "Timeless neutral upholstery with clean square-arm geometry that pairs effortlessly with wooden coffee tables and brass accents."
  }
];

const formatPKR = (amount) => "PKR " + amount.toLocaleString("en-PK");

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".mobile-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
    });
  }
  renderCatalogGrid();
  initProductDetailPage();
  initBespokeEstimator();
  updateCartUI();
});

function renderCatalogGrid() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;
  const limit = Number(grid.dataset.limit || 0);
  const filterBtns = document.querySelectorAll(".filter-btn");

  const draw = (category = "all") => {
    let items = category === "all" ? WOODIFY_CATALOG : WOODIFY_CATALOG.filter((p) => p.category === category);
    if (limit > 0) items = items.slice(0, limit);
    grid.innerHTML = items.map((item) => `
      <article class="product-card" data-category="${item.category}">
        <a href="product.html?id=${item.id}" class="product-img-wrap">
          <span class="product-tag">${item.tag}</span>
          <img src="${item.image}" alt="${item.name} - Woodify PK Custom Furniture" loading="lazy">
        </a>
        <div class="product-body">
          <span class="product-cat">${item.categoryLabel}</span>
          <h3 class="product-title"><a href="product.html?id=${item.id}">${item.name}</a></h3>
          <p class="product-meta">${item.dimensions}</p>
          <div class="product-footer">
            <span class="price">${formatPKR(item.price)}</span>
            <button class="btn btn-outline" style="padding:0.45rem 0.85rem;font-size:0.75rem;" onclick="addToCart('${item.id}')">Add +</button>
          </div>
        </div>
      </article>
    `).join("");
  };

  draw("all");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      draw(btn.dataset.filter);
    });
  });
}

function initProductDetailPage() {
  const container = document.getElementById("product-detail-root");
  if (!container) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || WOODIFY_CATALOG[0].id;
  const product = WOODIFY_CATALOG.find((p) => p.id === id) || WOODIFY_CATALOG[0];

  document.title = `${product.name} | Woodify PK — Luxury Custom Furniture Pakistan`;
  document.getElementById("pd-breadcrumb").textContent = product.name;
  document.getElementById("pd-img").src = product.image;
  document.getElementById("pd-img").alt = product.name;
  document.getElementById("pd-cat").textContent = product.categoryLabel;
  document.getElementById("pd-title").textContent = product.name;
  document.getElementById("pd-price").textContent = formatPKR(product.price);
  document.getElementById("pd-desc").textContent = product.description;
  document.getElementById("pd-dim").textContent = product.dimensions;
  document.getElementById("pd-frame").textContent = product.frame;
  document.getElementById("pd-fabric").textContent = product.upholstery;

  let selectedFabric = "As Shown (Signature)";
  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      document.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");
      selectedFabric = sw.dataset.color;
      document.getElementById("selected-swatch-label").textContent = selectedFabric;
    });
  });

  document.getElementById("pd-add-btn").addEventListener("click", () => {
    addToCart(product.id, selectedFabric);
  });
}

function initBespokeEstimator() {
  const form = document.getElementById("bespoke-form");
  if (!form) return;
  const sizeEl = document.getElementById("b-size");
  const woodEl = document.getElementById("b-wood");
  const fabricEl = document.getElementById("b-fabric");
  const estimateEl = document.getElementById("b-estimate");

  const recalc = () => {
    estimateEl.textContent = formatPKR(Number(sizeEl.value || 125000) + Number(woodEl.value || 0) + Number(fabricEl.value || 0));
  };
  [sizeEl, woodEl, fabricEl].forEach((el) => el.addEventListener("change", recalc));
  recalc();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("b-name").value;
    const city = document.getElementById("b-city").value;
    const notes = document.getElementById("b-notes").value;
    const msg = encodeURIComponent(
      `Assalam-o-Alaikum Woodify PK! Bespoke Sofa Quote:\n• Name: ${name}\n• City: ${city}\n` +
      `• Config: ${sizeEl.options[sizeEl.selectedIndex].text}\n• Frame: ${woodEl.options[woodEl.selectedIndex].text}\n` +
      `• Fabric: ${fabricEl.options[fabricEl.selectedIndex].text}\n• Est. Budget: ${estimateEl.textContent}\n• Notes: ${notes}`
    );
    window.open(`https://wa.me/923348595465?text=${msg}`, "_blank");
  });
}

function getCart() { return JSON.parse(localStorage.getItem("woodify_cart") || "[]"); }
function saveCart(cart) { localStorage.setItem("woodify_cart", JSON.stringify(cart)); updateCartUI(); }

function addToCart(productId, variant = "Standard Finish") {
  const item = WOODIFY_CATALOG.find((p) => p.id === productId);
  if (!item) return;
  const cart = getCart();
  const existing = cart.find((c) => c.id === productId && c.variant === variant);
  if (existing) existing.qty += 1;
  else cart.push({ id: item.id, name: item.name, price: item.price, image: item.image, variant, qty: 1 });
  saveCart(cart);
  toggleCart(true);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function toggleCart(forceOpen) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  if (!drawer || !backdrop) return;
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !drawer.classList.contains("open");
  drawer.classList.toggle("open", shouldOpen);
  backdrop.classList.toggle("open", shouldOpen);
}

function updateCartUI() {
  const cart = getCart();
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.querySelectorAll(".cart-badge").forEach((el) => (el.textContent = count));
  const listEl = document.getElementById("cart-items-list");
  const totalEl = document.getElementById("cart-total-price");
  if (!listEl || !totalEl) return;
  totalEl.textContent = formatPKR(total);
  if (cart.length === 0) {
    listEl.innerHTML = `<p style="color:var(--text-muted);margin-top:2rem;">Your inquiry bag is currently empty. Explore our handcrafted sofas to add pieces.</p>`;
    return;
  }
  listEl.innerHTML = cart.map((c, idx) => `
    <div style="display:flex;gap:0.85rem;align-items:center;padding-block:0.85rem;border-bottom:1px solid var(--border-glass);">
      <img src="${c.image}" alt="${c.name}" style="width:60px;height:60px;object-fit:cover;border-radius:6px;">
      <div style="flex:1;">
        <div style="font-weight:600;font-size:0.9rem;">${c.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${c.variant} × ${c.qty}</div>
        <div style="color:var(--copper-light);font-size:0.85rem;font-weight:600;">${formatPKR(c.price * c.qty)}</div>
      </div>
      <button onclick="removeFromCart(${idx})" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1.1rem;" aria-label="Remove item">✕</button>
    </div>
  `).join("");
}

function checkoutViaWhatsApp() {
  const cart = getCart();
  if (!cart.length) return;
  const lines = cart.map((c, i) => `${i + 1}. ${c.name} (${c.variant}) × ${c.qty} — ${formatPKR(c.price * c.qty)}`);
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const msg = encodeURIComponent(`Assalam-o-Alaikum Woodify PK! I want to order:\n\n${lines.join("\n")}\n\nTotal Estimate: ${formatPKR(total)}`);
  window.open(`https://wa.me/923348595465?text=${msg}`, "_blank");
}
