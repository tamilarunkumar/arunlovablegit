// FreshHarvest Supermarket — Storefront Application

const CATEGORIES = [
  { id: "all", label: "All Aisles" },
  { id: "produce", label: "Fresh Produce" },
  { id: "dairy", label: "Dairy & Eggs" },
  { id: "bakery", label: "Artisan Bakery" },
  { id: "meat", label: "Meat & Seafood" },
  { id: "pantry", label: "Pantry Staples" },
  { id: "beverages", label: "Beverages" },
  { id: "snacks", label: "Snacks & Sweets" },
  { id: "household", label: "Household" },
];

const PRODUCTS = [
  {
    id: "honeycrisp-apples",
    name: "Organic Honeycrisp Apples",
    category: "produce",
    unit: "2 lb bag",
    price: 4.99,
    oldPrice: 6.49,
    rating: 4.9,
    badge: "Organic",
    origin: "Washington Orchards",
    description: "Crisp, sweet-tart orchard apples hand-packed for snacking and baking.",
    art: { bg: "#fee2e2", primary: "#dc2626", accent: "#16a34a", shape: "apple" },
  },
  {
    id: "hass-avocados",
    name: "Ripe Hass Avocados",
    category: "produce",
    unit: "4 pack",
    price: 4.49,
    oldPrice: 5.99,
    rating: 4.8,
    badge: "Popular",
    origin: "California Groves",
    description: "Creamy, ready-to-slice avocados ideal for toast, salads, and guacamole.",
    art: { bg: "#ecfccb", primary: "#15803d", accent: "#78350f", shape: "avocado" },
  },
  {
    id: "baby-spinach",
    name: "Triple-Washed Baby Spinach",
    category: "produce",
    unit: "10 oz tub",
    price: 3.49,
    oldPrice: null,
    rating: 4.7,
    badge: "Organic",
    origin: "Salinas Valley",
    description: "Tender young spinach leaves washed three times and ready for salads or smoothies.",
    art: { bg: "#dcfce7", primary: "#16a34a", accent: "#14532d", shape: "leaf" },
  },
  {
    id: "heirloom-tomatoes",
    name: "Vine-Ripened Tomatoes",
    category: "produce",
    unit: "1.5 lb bunch",
    price: 3.79,
    oldPrice: 4.49,
    rating: 4.6,
    badge: "Local Farm",
    origin: "Greenhouse Grown",
    description: "Fragrant, juicy tomatoes picked on the vine for peak sweetness.",
    art: { bg: "#ffedd5", primary: "#ef4444", accent: "#15803d", shape: "tomato" },
  },
  {
    id: "pasture-eggs",
    name: "Pasture-Raised Brown Eggs",
    category: "dairy",
    unit: "12 large eggs",
    price: 5.29,
    oldPrice: null,
    rating: 4.9,
    badge: "Free Range",
    origin: "Meadow Creek Farms",
    description: "Rich golden yolks from hens roaming open green pastures.",
    art: { bg: "#fef3c7", primary: "#d97706", accent: "#fffbeb", shape: "eggs" },
  },
  {
    id: "greek-yogurt",
    name: "Strained Greek Yogurt",
    category: "dairy",
    unit: "32 oz tub",
    price: 5.49,
    oldPrice: 6.79,
    rating: 4.8,
    badge: "High Protein",
    origin: "Valley Creamery",
    description: "Thick, velvety plain Greek yogurt with 18g protein per serving.",
    art: { bg: "#e0f2fe", primary: "#0284c7", accent: "#bae6fd", shape: "cup" },
  },
  {
    id: "oat-milk",
    name: "Barista Oat Milk",
    category: "dairy",
    unit: "64 fl oz carton",
    price: 4.19,
    oldPrice: 4.99,
    rating: 4.8,
    badge: "Plant-Based",
    origin: "Nordic Oats",
    description: "Silky, unsweetened oat milk crafted to froth smoothly for coffee and cereal.",
    art: { bg: "#f3f4f6", primary: "#334155", accent: "#f59e0b", shape: "carton" },
  },
  {
    id: "aged-cheddar",
    name: "Sharp Farmhouse Cheddar",
    category: "dairy",
    unit: "8 oz block",
    price: 4.79,
    oldPrice: null,
    rating: 4.7,
    badge: "Aged 12 Mo",
    origin: "Vermont Dairy",
    description: "Savory, crumbly aged cheddar perfect for sandwiches and cheese boards.",
    art: { bg: "#fef9c3", primary: "#eab308", accent: "#a16207", shape: "cheese" },
  },
  {
    id: "country-sourdough",
    name: "Country Sourdough Boule",
    category: "bakery",
    unit: "24 oz loaf",
    price: 4.99,
    oldPrice: null,
    rating: 4.9,
    badge: "Baked Today",
    origin: "In-Store Hearth",
    description: "Slow-fermented 24-hour sourdough with a blistered crust and open crumb.",
    art: { bg: "#fef3c7", primary: "#b45309", accent: "#fde68a", shape: "bread" },
  },
  {
    id: "butter-croissants",
    name: "All-Butter Croissants",
    category: "bakery",
    unit: "4 count box",
    price: 5.49,
    oldPrice: 6.99,
    rating: 4.8,
    badge: "Fresh Batch",
    origin: "French Bakery Counter",
    description: "Flaky, golden laminated pastry made with European-style cultured butter.",
    art: { bg: "#ffedd5", primary: "#d97706", accent: "#fef3c7", shape: "croissant" },
  },
  {
    id: "atlantic-salmon",
    name: "Fresh Atlantic Salmon Fillet",
    category: "meat",
    unit: "1 lb fillet",
    price: 11.99,
    oldPrice: 14.99,
    rating: 4.9,
    badge: "Wild & Fresh",
    origin: "Cold Water Catch",
    description: "Sushi-grade center-cut salmon fillet rich in Omega-3s, never frozen.",
    art: { bg: "#ffe4e6", primary: "#fb7185", accent: "#fff1f2", shape: "fish" },
  },
  {
    id: "chicken-breast",
    name: "Air-Chilled Chicken Breast",
    category: "meat",
    unit: "1.5 lb tray",
    price: 7.49,
    oldPrice: 8.99,
    rating: 4.7,
    badge: "No Antibiotics",
    origin: "Heritage Poultry",
    description: "Tender, boneless skinless fillets raised without antibiotics or added water.",
    art: { bg: "#fce7f3", primary: "#e11d48", accent: "#fecdd3", shape: "meat" },
  },
  {
    id: "olive-oil",
    name: "Cold-Pressed Extra Virgin Olive Oil",
    category: "pantry",
    unit: "500 ml bottle",
    price: 10.99,
    oldPrice: 13.49,
    rating: 4.9,
    badge: "First Press",
    origin: "Mediterranean Grove",
    description: "Peppery, fruity extra virgin olive oil bottled in dark UV-protective glass.",
    art: { bg: "#ecfccb", primary: "#65a30d", accent: "#365314", shape: "bottle" },
  },
  {
    id: "jasmine-rice",
    name: "Fragrant Thai Jasmine Rice",
    category: "pantry",
    unit: "5 lb bag",
    price: 6.99,
    oldPrice: null,
    rating: 4.8,
    badge: "Pantry Staple",
    origin: "Single Origin",
    description: "Long-grain aromatic white rice that steams up fluffy and delicately floral.",
    art: { bg: "#f5f5f4", primary: "#78716c", accent: "#d6d3d1", shape: "bag" },
  },
  {
    id: "artisan-pasta",
    name: "Bronze-Die Rigatoni Pasta",
    category: "pantry",
    unit: "16 oz box",
    price: 2.79,
    oldPrice: 3.49,
    rating: 4.7,
    badge: "Imported",
    origin: "Gragnano, Italy",
    description: "Rough-textured durum semolina pasta crafted to hold rich sauces.",
    art: { bg: "#fef3c7", primary: "#ca8a04", accent: "#713f12", shape: "box" },
  },
  {
    id: "cold-brew",
    name: "Single-Origin Cold Brew Coffee",
    category: "beverages",
    unit: "48 fl oz bottle",
    price: 5.49,
    oldPrice: 6.49,
    rating: 4.8,
    badge: "Unsweetened",
    origin: "Colombian Roast",
    description: "Slow-steeped 18 hours for smooth chocolate notes and low acidity.",
    art: { bg: "#f5ebe0", primary: "#5c4033", accent: "#d4a373", shape: "bottle" },
  },
  {
    id: "valencia-oj",
    name: "Fresh-Squeezed Orange Juice",
    category: "beverages",
    unit: "52 fl oz carafe",
    price: 4.99,
    oldPrice: null,
    rating: 4.9,
    badge: "No Added Sugar",
    origin: "Florida Groves",
    description: "100% pure Valencia orange juice pressed fresh daily with light pulp.",
    art: { bg: "#ffedd5", primary: "#f97316", accent: "#16a34a", shape: "carton" },
  },
  {
    id: "sparkling-water",
    name: "Lime Sparkling Mineral Water",
    category: "beverages",
    unit: "12 × 12 oz cans",
    price: 5.99,
    oldPrice: 7.49,
    rating: 4.6,
    badge: "Zero Calorie",
    origin: "Spring Source",
    description: "Crisp effervescent spring water infused with natural key lime essence.",
    art: { bg: "#ccfbf1", primary: "#0d9488", accent: "#99f6e4", shape: "can" },
  },
  {
    id: "dark-chocolate",
    name: "72% Sea Salt Dark Chocolate",
    category: "snacks",
    unit: "3.5 oz bar",
    price: 3.49,
    oldPrice: 4.29,
    rating: 4.9,
    badge: "Fair Trade",
    origin: "Single Estate Cacao",
    description: "Rich dark chocolate balanced with flaky Mediterranean sea salt.",
    art: { bg: "#ede9fe", primary: "#4c1d95", accent: "#a78bfa", shape: "bar" },
  },
  {
    id: "roasted-almonds",
    name: "Tamari Roasted Almonds",
    category: "snacks",
    unit: "12 oz pouch",
    price: 6.49,
    oldPrice: null,
    rating: 4.7,
    badge: "Heart Healthy",
    origin: "Central Valley",
    description: "Crunchy dry-roasted California almonds kissed with savory tamari.",
    art: { bg: "#fef3c7", primary: "#92400e", accent: "#f59e0b", shape: "bag" },
  },
  {
    id: "dish-soap",
    name: "Botanical Lemon Dish Soap",
    category: "household",
    unit: "22 fl oz pump",
    price: 3.99,
    oldPrice: 4.79,
    rating: 4.7,
    badge: "Plant Derived",
    origin: "Eco Clean Lab",
    description: "Biodegradable grease-cutting dish soap scented with essential lemon oil.",
    art: { bg: "#ecfeff", primary: "#0891b2", accent: "#eab308", shape: "bottle" },
  },
  {
    id: "paper-towels",
    name: "100% Recycled Paper Towels",
    category: "household",
    unit: "6 mega rolls",
    price: 8.99,
    oldPrice: 10.99,
    rating: 4.6,
    badge: "Eco Choice",
    origin: "FSC Certified",
    description: "Strong, absorbent two-ply paper towels made from post-consumer fibers.",
    art: { bg: "#f1f5f9", primary: "#475569", accent: "#22c55e", shape: "box" },
  },
];

// State
const state = {
  category: "all",
  search: "",
  dealsOnly: false,
  sort: "featured",
  cart: loadCart(),
  promoCode: null,
  location: "Downtown • Today 30–45 min",
};

function loadCart() {
  try {
    const raw = localStorage.getItem("freshharvest_cart_v1");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem("freshharvest_cart_v1", JSON.stringify(state.cart));
  } catch {
    // ignore storage errors
  }
}

// DOM Elements
const categoryBar = document.getElementById("categoryBar");
const productGrid = document.getElementById("productGrid");
const catalogSubtitle = document.getElementById("catalogSubtitle");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const dealsOnlyToggle = document.getElementById("dealsOnlyToggle");
const sortSelect = document.getElementById("sortSelect");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const headerCartCount = document.getElementById("headerCartCount");
const headerCartTotal = document.getElementById("headerCartTotal");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const drawerItemCount = document.getElementById("drawerItemCount");
const freeDeliveryText = document.getElementById("freeDeliveryText");
const freeDeliveryBar = document.getElementById("freeDeliveryBar");
const summarySubtotal = document.getElementById("summarySubtotal");
const discountRow = document.getElementById("discountRow");
const summaryDiscount = document.getElementById("summaryDiscount");
const summaryDelivery = document.getElementById("summaryDelivery");
const summaryTotal = document.getElementById("summaryTotal");
const cartFooter = document.getElementById("cartFooter");

const promoForm = document.getElementById("promoForm");
const promoInput = document.getElementById("promoInput");
const promoFeedback = document.getElementById("promoFeedback");

const toastEl = document.getElementById("toast");

// SVG Illustration generator for crisp zero-dependency visuals
function renderArtSVG(art, size = 88) {
  const { primary, accent, shape } = art;
  const shapes = {
    apple: `<circle cx="44" cy="48" r="24" fill="${primary}"/><path d="M44 24c0-7 6-12 12-12-1 7-6 12-12 12Z" fill="${accent}"/><circle cx="36" cy="40" r="4" fill="#fff" opacity="0.35"/>`,
    avocado: `<ellipse cx="44" cy="46" rx="20" ry="26" fill="${primary}"/><ellipse cx="44" cy="47" rx="14" ry="19" fill="#d9f99d"/><circle cx="44" cy="53" r="8" fill="${accent}"/>`,
    leaf: `<path d="M22 64C20 34 42 18 68 20c-2 26-18 46-46 44Z" fill="${primary}"/><path d="M24 62 56 30" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`,
    tomato: `<circle cx="44" cy="48" r="23" fill="${primary}"/><path d="M36 25c5 4 11 4 16 0M44 20v7" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/><circle cx="36" cy="40" r="4" fill="#fff" opacity="0.35"/>`,
    eggs: `<rect x="16" y="34" width="56" height="30" rx="8" fill="${primary}" opacity="0.22"/><ellipse cx="30" cy="46" rx="9" ry="13" fill="${primary}"/><ellipse cx="44" cy="44" rx="9" ry="13" fill="#b45309"/><ellipse cx="58" cy="46" rx="9" ry="13" fill="${primary}"/>`,
    cup: `<path d="M24 30h40l-5 38H29l-5-38Z" fill="${primary}"/><rect x="21" y="24" width="46" height="8" rx="4" fill="${accent}"/><rect x="31" y="42" width="26" height="10" rx="4" fill="#fff" opacity="0.75"/>`,
    carton: `<path d="M28 28h32v40H28z" fill="${primary}"/><path d="M28 28l8-10h16l8 10" fill="${accent}"/><rect x="34" y="40" width="20" height="14" rx="3" fill="#fff" opacity="0.85"/>`,
    cheese: `<path d="M18 58V40l48-14v32H18Z" fill="${primary}"/><circle cx="34" cy="48" r="4" fill="${accent}" opacity="0.45"/><circle cx="52" cy="42" r="5" fill="${accent}" opacity="0.45"/><circle cx="46" cy="53" r="3" fill="${accent}" opacity="0.45"/>`,
    bread: `<rect x="16" y="32" width="56" height="34" rx="17" fill="${primary}"/><path d="M28 42l10-6m4 10l10-6m4 10l10-6" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`,
    croissant: `<path d="M18 52c8-20 44-20 52 0-12 8-40 8-52 0Z" fill="${primary}"/><path d="M32 38l4 18m16-18-4 18" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>`,
    fish: `<ellipse cx="40" cy="46" rx="22" ry="14" fill="${primary}"/><path d="M58 46l14-12v24L58 46Z" fill="${primary}"/><circle cx="28" cy="43" r="2.5" fill="#fff"/><path d="M36 38c3 5 3 11 0 16" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>`,
    meat: `<rect x="20" y="30" width="48" height="34" rx="12" fill="${primary}"/><path d="M28 44c8-6 22-4 30 4" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>`,
    bottle: `<rect x="37" y="16" width="14" height="10" rx="2" fill="${accent}"/><path d="M37 26l-8 10v32a4 4 0 0 0 4 4h22a4 4 0 0 0 4-4V36l-8-10H37Z" fill="${primary}"/><rect x="33" y="42" width="22" height="14" rx="3" fill="#fff" opacity="0.82"/>`,
    bag: `<rect x="24" y="24" width="40" height="44" rx="8" fill="${primary}"/><path d="M24 34h40" stroke="${accent}" stroke-width="4"/><rect x="31" y="42" width="26" height="14" rx="4" fill="#fff" opacity="0.8"/>`,
    box: `<rect x="24" y="22" width="40" height="46" rx="6" fill="${primary}"/><rect x="31" y="32" width="26" height="18" rx="4" fill="${accent}" opacity="0.85"/>`,
    can: `<rect x="28" y="22" width="32" height="46" rx="7" fill="${primary}"/><rect x="28" y="36" width="32" height="16" fill="${accent}" opacity="0.7"/>`,
    bar: `<rect x="24" y="20" width="40" height="50" rx="6" fill="${primary}"/><path d="M24 36h40M24 52h40M44 20v50" stroke="${accent}" stroke-width="2" opacity="0.65"/>`,
  };
  return `<svg viewBox="0 0 88 88" width="${size}" height="${size}" aria-hidden="true">${shapes[shape] || shapes.box}</svg>`;
}

function formatMoney(num) {
  return `$${num.toFixed(2)}`;
}

function getDiscountPercent(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

// Render Categories
function renderCategories() {
  categoryBar.innerHTML = CATEGORIES.map((cat) => {
    const active = state.category === cat.id ? "active" : "";
    return `<button type="button" class="cat-pill ${active}" data-category="${cat.id}" role="tab" aria-selected="${state.category === cat.id}">${cat.label}</button>`;
  }).join("");
}

// Filter & Sort Products
function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (state.category !== "all" && p.category !== state.category) return false;
    if (state.dealsOnly && !p.oldPrice) return false;
    if (q) {
      const hay = `${p.name} ${p.category} ${p.badge} ${p.description} ${p.origin}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  switch (state.sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list = [...list].sort((a, b) => b.rating - a.rating);
      break;
    case "discount":
      list = [...list].sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
      break;
    default:
      break;
  }
  return list;
}

// Render Products
function renderProducts() {
  const list = getFilteredProducts();
  const activeCat = CATEGORIES.find((c) => c.id === state.category)?.label || "All Aisles";
  catalogSubtitle.textContent = `${list.length} ${list.length === 1 ? "item" : "items"} in ${activeCat}${state.dealsOnly ? " (Weekly Deals)" : ""}`;

  if (list.length === 0) {
    productGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  productGrid.innerHTML = list
    .map((p) => {
      const qty = state.cart[p.id] || 0;
      const disc = getDiscountPercent(p);
      return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-thumb" style="background: ${p.art.bg}" data-view="${p.id}">
            <div class="badge-row">
              <span class="tag-badge">${p.badge}</span>
              ${disc > 0 ? `<span class="discount-badge">-${disc}%</span>` : ""}
            </div>
            ${renderArtSVG(p.art, 96)}
          </div>
          <div class="product-meta">
            <span>${p.origin}</span>
            <span>★ ${p.rating.toFixed(1)}</span>
          </div>
          <h3 class="product-title" data-view="${p.id}">${p.name}</h3>
          <div class="product-unit">${p.unit}</div>
          <div class="product-footer">
            <div class="price-block">
              <span class="price-now">${formatMoney(p.price)}</span>
              ${p.oldPrice ? `<span class="price-was">${formatMoney(p.oldPrice)}</span>` : ""}
            </div>
            ${
              qty > 0
                ? `<div class="qty-stepper">
                    <button type="button" data-dec="${p.id}" aria-label="Decrease quantity">−</button>
                    <span>${qty}</span>
                    <button type="button" data-inc="${p.id}" aria-label="Increase quantity">+</button>
                  </div>`
                : `<button type="button" class="btn btn-sm btn-primary" data-add="${p.id}">+ Add</button>`
            }
          </div>
        </article>
      `;
    })
    .join("");
}

// Cart Calculations & Rendering
function computeTotals() {
  let count = 0;
  let subtotal = 0;
  for (const [id, qty] of Object.entries(state.cart)) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (product && qty > 0) {
      count += qty;
      subtotal += product.price * qty;
    }
  }

  let discount = 0;
  if (state.promoCode === "FRESH10") {
    discount = subtotal * 0.1;
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const freeThreshold = 35;
  const freeDelivery = subtotal === 0 || afterDiscount >= freeThreshold || state.promoCode === "FREEDEL";
  const delivery = subtotal === 0 ? 0 : freeDelivery ? 0 : 4.99;
  const total = afterDiscount + delivery;

  return { count, subtotal, discount, afterDiscount, freeThreshold, freeDelivery, delivery, total };
}

function renderCart() {
  const { count, subtotal, discount, afterDiscount, freeThreshold, freeDelivery, delivery, total } = computeTotals();

  headerCartCount.textContent = count;
  headerCartTotal.textContent = formatMoney(total);
  drawerItemCount.textContent = `${count} ${count === 1 ? "item" : "items"}`;

  // Free delivery progress
  if (subtotal === 0) {
    freeDeliveryText.innerHTML = `Add <strong>$35.00</strong> for <strong>FREE express delivery</strong>`;
    freeDeliveryBar.style.width = "0%";
  } else if (freeDelivery) {
    freeDeliveryText.innerHTML = `🎉 You unlocked <strong>FREE express delivery!</strong>`;
    freeDeliveryBar.style.width = "100%";
  } else {
    const remaining = Math.max(0, freeThreshold - afterDiscount);
    const pct = Math.min(100, Math.round((afterDiscount / freeThreshold) * 100));
    freeDeliveryText.innerHTML = `Add <strong>${formatMoney(remaining)}</strong> more for <strong>FREE express delivery</strong>`;
    freeDeliveryBar.style.width = `${pct}%`;
  }

  const entries = Object.entries(state.cart).filter(([, qty]) => qty > 0);
  if (entries.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <h4>Your basket is empty</h4>
        <p>Add fresh produce, bakery items, or pantry favorites to get started.</p>
      </div>
    `;
    cartFooter.hidden = true;
  } else {
    cartFooter.hidden = false;
    cartItemsContainer.innerHTML = entries
      .map(([id, qty]) => {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return "";
        return `
          <div class="cart-item">
            <div class="cart-item-thumb" style="background: ${p.art.bg}">
              ${renderArtSVG(p.art, 42)}
            </div>
            <div class="cart-item-info">
              <h4>${p.name}</h4>
              <span>${p.unit} • ${formatMoney(p.price)} each</span>
            </div>
            <div class="cart-item-actions">
              <div class="qty-stepper">
                <button type="button" data-dec="${p.id}" aria-label="Decrease">−</button>
                <span>${qty}</span>
                <button type="button" data-inc="${p.id}" aria-label="Increase">+</button>
              </div>
              <button type="button" class="remove-link" data-remove="${p.id}">Remove</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  summarySubtotal.textContent = formatMoney(subtotal);
  if (discount > 0) {
    discountRow.hidden = false;
    summaryDiscount.textContent = `-${formatMoney(discount)}`;
  } else {
    discountRow.hidden = true;
  }
  summaryDelivery.textContent = delivery === 0 ? "FREE" : formatMoney(delivery);
  summaryTotal.textContent = formatMoney(total);
}

// Cart Mutations
function updateCart(productId, delta) {
  const next = (state.cart[productId] || 0) + delta;
  if (next <= 0) {
    delete state.cart[productId];
  } else {
    state.cart[productId] = next;
  }
  saveCart();
  renderProducts();
  renderCart();
}

function setCartQty(productId, qty) {
  if (qty <= 0) {
    delete state.cart[productId];
  } else {
    state.cart[productId] = qty;
  }
  saveCart();
  renderProducts();
  renderCart();
}

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

// Drawer open/close
function openCart() {
  cartBackdrop.hidden = false;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartBackdrop.hidden = true;
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

// Product Grid & Cart Event Delegation
document.addEventListener("click", (e) => {
  const addId = e.target.closest("[data-add]")?.dataset.add;
  if (addId) {
    updateCart(addId, 1);
    const p = PRODUCTS.find((item) => item.id === addId);
    if (p) showToast(`Added ${p.name} to basket`);
    return;
  }

  const incId = e.target.closest("[data-inc]")?.dataset.inc;
  if (incId) {
    updateCart(incId, 1);
    return;
  }

  const decId = e.target.closest("[data-dec]")?.dataset.dec;
  if (decId) {
    updateCart(decId, -1);
    return;
  }

  const removeId = e.target.closest("[data-remove]")?.dataset.remove;
  if (removeId) {
    setCartQty(removeId, 0);
    return;
  }

  const viewId = e.target.closest("[data-view]")?.dataset.view;
  if (viewId) {
    openProductModal(viewId);
    return;
  }

  const catBtn = e.target.closest("[data-category]");
  if (catBtn) {
    state.category = catBtn.dataset.category;
    renderCategories();
    renderProducts();
    return;
  }

  const footerCat = e.target.closest("[data-footer-cat]");
  if (footerCat) {
    state.category = footerCat.dataset.footerCat;
    renderCategories();
    renderProducts();
  }
});

// Search, Deals Toggle, Sort
searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  clearSearchBtn.hidden = state.search.length === 0;
  renderProducts();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  state.search = "";
  clearSearchBtn.hidden = true;
  renderProducts();
});

dealsOnlyToggle.addEventListener("change", () => {
  state.dealsOnly = dealsOnlyToggle.checked;
  renderProducts();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderProducts();
});

resetFiltersBtn.addEventListener("click", () => {
  state.category = "all";
  state.search = "";
  state.dealsOnly = false;
  state.sort = "featured";
  searchInput.value = "";
  clearSearchBtn.hidden = true;
  dealsOnlyToggle.checked = false;
  sortSelect.value = "featured";
  renderCategories();
  renderProducts();
});

document.getElementById("heroDealsBtn").addEventListener("click", () => {
  state.category = "all";
  state.dealsOnly = true;
  dealsOnlyToggle.checked = true;
  renderCategories();
  renderProducts();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
});

// Weekend Fresh Bundle button
document.getElementById("addBundleBtn").addEventListener("click", () => {
  ["hass-avocados", "heirloom-tomatoes", "country-sourdough", "baby-spinach"].forEach((id) => {
    state.cart[id] = (state.cart[id] || 0) + 1;
  });
  saveCart();
  renderProducts();
  renderCart();
  showToast("Added Weekend Fresh Bundle (4 items) to basket");
  openCart();
});

// Promo Code
promoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const code = promoInput.value.trim().toUpperCase();
  if (code === "FRESH10") {
    state.promoCode = "FRESH10";
    promoFeedback.textContent = "FRESH10 applied: 10% off your groceries!";
    promoFeedback.className = "promo-feedback text-green";
  } else if (code === "FREEDEL") {
    state.promoCode = "FREEDEL";
    promoFeedback.textContent = "FREEDEL applied: Free express delivery!";
    promoFeedback.className = "promo-feedback text-green";
  } else if (!code) {
    state.promoCode = null;
    promoFeedback.textContent = "";
  } else {
    promoFeedback.textContent = "Try code FRESH10 or FREEDEL";
    promoFeedback.className = "promo-feedback";
  }
  renderCart();
});

// Product Quick-View Modal
const productModalBackdrop = document.getElementById("productModalBackdrop");
const productModalBody = document.getElementById("productModalBody");

function openProductModal(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;
  productModalBody.innerHTML = `
    <div class="modal-product-grid">
      <div class="modal-product-art" style="background: ${p.art.bg}">
        ${renderArtSVG(p.art, 130)}
      </div>
      <div>
        <span class="eyebrow">${p.badge} • ${p.origin}</span>
        <h3 id="modalProductTitle" style="margin: 0 0 0.25rem">${p.name}</h3>
        <div class="muted" style="margin-bottom: 0.75rem">${p.unit} • ★ ${p.rating.toFixed(1)} rating</div>
        <p style="margin: 0 0 1rem; color: var(--ink-600)">${p.description}</p>
        <div class="price-block" style="margin-bottom: 1rem">
          <span class="price-now">${formatMoney(p.price)}</span>
          ${p.oldPrice ? `<span class="price-was">${formatMoney(p.oldPrice)}</span>` : ""}
        </div>
        <button type="button" class="btn btn-primary" id="modalAddBtn">+ Add to Basket</button>
      </div>
    </div>
  `;
  productModalBackdrop.hidden = false;
  document.getElementById("modalAddBtn").onclick = () => {
    updateCart(p.id, 1);
    productModalBackdrop.hidden = true;
    showToast(`Added ${p.name} to basket`);
  };
}

document.getElementById("closeProductModal").addEventListener("click", () => {
  productModalBackdrop.hidden = true;
});
productModalBackdrop.addEventListener("click", (e) => {
  if (e.target === productModalBackdrop) productModalBackdrop.hidden = true;
});

// Location / Delivery Slot Modal
const locationModalBackdrop = document.getElementById("locationModalBackdrop");
const selectedLocation = document.getElementById("selectedLocation");

document.getElementById("locationBtn").addEventListener("click", () => {
  locationModalBackdrop.hidden = false;
});
document.getElementById("closeLocationModal").addEventListener("click", () => {
  locationModalBackdrop.hidden = true;
});
locationModalBackdrop.addEventListener("click", (e) => {
  if (e.target === locationModalBackdrop) locationModalBackdrop.hidden = true;
});

document.getElementById("slotOptions").addEventListener("click", (e) => {
  const btn = e.target.closest(".slot-option");
  if (!btn) return;
  document.querySelectorAll(".slot-option").forEach((el) => el.classList.remove("active"));
  btn.classList.add("active");
  state.location = btn.dataset.slot;
  selectedLocation.textContent = state.location;
  locationModalBackdrop.hidden = true;
  showToast(`Delivery set to ${state.location}`);
});

// Checkout Modal
const checkoutModalBackdrop = document.getElementById("checkoutModalBackdrop");
const checkoutFormWrap = document.getElementById("checkoutFormWrap");
const orderSuccessWrap = document.getElementById("orderSuccessWrap");
const checkoutTotalDisplay = document.getElementById("checkoutTotalDisplay");

document.getElementById("checkoutBtn").addEventListener("click", () => {
  const { count, total } = computeTotals();
  if (count === 0) return;
  closeCart();
  checkoutFormWrap.hidden = false;
  orderSuccessWrap.hidden = true;
  checkoutTotalDisplay.textContent = formatMoney(total);
  checkoutModalBackdrop.hidden = false;
});

document.getElementById("closeCheckoutModal").addEventListener("click", () => {
  checkoutModalBackdrop.hidden = true;
});
checkoutModalBackdrop.addEventListener("click", (e) => {
  if (e.target === checkoutModalBackdrop) checkoutModalBackdrop.hidden = true;
});

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const slot = document.getElementById("custSlot").value;
  const orderNum = `#FH-${Math.floor(1000 + Math.random() * 9000)}`;

  document.getElementById("confirmedOrderId").textContent = orderNum;
  document.getElementById("confirmedOrderDetails").textContent =
    `Delivering to ${name} at ${address} (${slot}).`;

  state.cart = {};
  state.promoCode = null;
  saveCart();
  renderProducts();
  renderCart();

  checkoutFormWrap.hidden = true;
  orderSuccessWrap.hidden = false;
});

document.getElementById("continueShoppingBtn").addEventListener("click", () => {
  checkoutModalBackdrop.hidden = true;
});

// Newsletter
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const emailInput = document.getElementById("newsletterEmail");
  document.getElementById("newsletterMsg").textContent = `Subscribed ${emailInput.value}! Check Thursday for fresh deals.`;
  emailInput.value = "";
});

// Live Countdown Timer for Flash Deal
let dealSeconds = 4 * 3600 + 28 * 60 + 15;
const dealTimerEl = document.getElementById("dealTimer");
setInterval(() => {
  dealSeconds = dealSeconds > 0 ? dealSeconds - 1 : 4 * 3600;
  const hrs = String(Math.floor(dealSeconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((dealSeconds % 3600) / 60)).padStart(2, "0");
  const secs = String(dealSeconds % 60).padStart(2, "0");
  dealTimerEl.textContent = `${hrs}:${mins}:${secs}`;
}, 1000);

// Initial Render
renderCategories();
renderProducts();
renderCart();
