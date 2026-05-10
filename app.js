const state = {
  category: "All",
  query: ""
};

const elements = {
  navToggle: document.querySelector("#navToggle"),
  navLinks: document.querySelector("#navLinks"),
  heroSpotlight: document.querySelector("#heroSpotlight"),
  heroFeatured: document.querySelector("#heroFeatured"),
  featuredProducts: document.querySelector("#featuredProducts"),
  categoryFilters: document.querySelector("#categoryFilters"),
  homeCategoryLinks: document.querySelector("#homeCategoryLinks"),
  catalogProducts: document.querySelector("#catalogProducts"),
  productSearch: document.querySelector("#productSearch"),
  productCount: document.querySelector("#productCount"),
  emptyState: document.querySelector("#emptyState"),
  clearFilters: document.querySelector("#clearFilters"),
  dialog: document.querySelector("#productDialog"),
  dialogClose: document.querySelector("#dialogClose"),
  productDetails: document.querySelector("#productDetails"),
  year: document.querySelector("#year")
};

const fallbackImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='675' viewBox='0 0 900 675'%3E%3Crect width='900' height='675' fill='%23f7f7f5'/%3E%3Crect x='114' y='105' width='672' height='465' rx='26' fill='%23ffffff' stroke='%23dfddd7'/%3E%3Ccircle cx='452' cy='287' r='105' fill='%23ffe7ee'/%3E%3Cpath d='M324 404c50-78 96-118 139-118 49 0 84 50 115 118H324z' fill='%23ff3f6c' opacity='.78'/%3E%3Ccircle cx='548' cy='239' r='45' fill='%230f1117' opacity='.82'/%3E%3Ctext x='450' y='598' text-anchor='middle' font-family='Arial,sans-serif' font-size='34' fill='%236b6f76'%3EProduct image%3C/text%3E%3C/svg%3E";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getFeaturedProducts() {
  return PRODUCTS.filter((product) => product.featured);
}

function getCategories() {
  return ["All", ...new Set(PRODUCTS.map((product) => product.category).filter(Boolean))];
}

function getFilteredProducts() {
  const query = state.query.trim().toLowerCase();

  return PRODUCTS.filter((product) => {
    const inCategory = state.category === "All" || product.category === state.category;
    const searchableText = [product.title, product.description, product.category, ...(product.tags || [])]
      .join(" ")
      .toLowerCase();
    return inCategory && (!query || searchableText.includes(query));
  });
}

function createTagMarkup(tags, limit = 3) {
  return (tags || [])
    .slice(0, limit)
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
    .join("");
}

function createProductCard(product, options = {}) {
  const featuredBadge = product.featured ? '<span class="card-badge">Featured</span>' : "";
  const leadClass = options.lead ? " product-card-lead" : "";

  return `
    <article class="product-card${leadClass}">
      <button class="product-media" type="button" data-product-id="${escapeHtml(product.id)}" aria-label="View ${escapeHtml(product.title)} details">
        <img src="${escapeHtml(product.image || fallbackImage)}" alt="${escapeHtml(product.title)} product image" loading="lazy" />
        <span class="product-category">${escapeHtml(product.category)}</span>
        ${featuredBadge}
      </button>
      <div class="product-body">
        <h3>${escapeHtml(product.title)}</h3>
        <p class="product-description">${escapeHtml(product.description)}</p>
        <div class="tag-row">${createTagMarkup(product.tags)}</div>
        <div class="product-bottom">
          <p class="price">${escapeHtml(product.price)}</p>
          <div class="card-actions">
            <button class="button secondary" type="button" data-product-id="${escapeHtml(product.id)}">See Details</button>
            <a class="button primary" href="${escapeHtml(product.buyUrl)}" target="_blank" rel="noopener noreferrer">Shop This Find</a>
          </div>
        </div>
      </div>
    </article>
  `;
}

function createMiniProduct(product) {
  return `
    <button class="mini-product" type="button" data-product-id="${escapeHtml(product.id)}">
      <img src="${escapeHtml(product.image || fallbackImage)}" alt="${escapeHtml(product.title)} product image" loading="lazy" />
      <span>
        <strong>${escapeHtml(product.title)}</strong>
        <small>${escapeHtml(product.category)}</small>
        <span class="price">${escapeHtml(product.price)}</span>
      </span>
    </button>
  `;
}

function renderHeroSpotlight() {
  const [spotlight] = getFeaturedProducts();
  if (!spotlight) return;

  elements.heroSpotlight.innerHTML = `
    <button class="spotlight-card" type="button" data-product-id="${escapeHtml(spotlight.id)}">
      <img src="${escapeHtml(spotlight.image || fallbackImage)}" alt="${escapeHtml(spotlight.title)} product image" />
      <span class="spotlight-copy">
        <span class="spotlight-label">Top desk pick</span>
        <strong>${escapeHtml(spotlight.title)}</strong>
        <span>${escapeHtml(spotlight.price)} · ${escapeHtml(spotlight.category)}</span>
      </span>
    </button>
  `;
}

function renderFeaturedProducts() {
  const featured = getFeaturedProducts();
  renderHeroSpotlight();
  elements.heroFeatured.innerHTML = featured.slice(1, 4).map(createMiniProduct).join("");
  elements.featuredProducts.innerHTML = featured
    .slice(0, 6)
    .map((product, index) => createProductCard(product, { lead: index === 0 }))
    .join("");
}

function renderCategoryEntries() {
  const categories = getCategories().filter((category) => category !== "All");

  elements.homeCategoryLinks.innerHTML = categories
    .map((category) => {
      const count = PRODUCTS.filter((product) => product.category === category).length;
      return `
        <button class="category-entry" type="button" data-category-jump="${escapeHtml(category)}">
          <span>
            <strong>${escapeHtml(category)}</strong>
            <span>${count} product${count > 1 ? "s" : ""}</span>
          </span>
          <span class="category-arrow" aria-hidden="true">Browse finds</span>
        </button>
      `;
    })
    .join("");
}

function renderCategoryFilters() {
  elements.categoryFilters.innerHTML = getCategories()
    .map((category) => {
      const isActive = category === state.category ? "active" : "";
      return `<button class="filter-button ${isActive}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`;
    })
    .join("");
}

function renderCatalog() {
  const filteredProducts = getFilteredProducts();
  const categoryText = state.category === "All" ? "all categories" : state.category;
  const queryText = state.query.trim() ? ` for "${state.query.trim()}"` : "";

  elements.catalogProducts.innerHTML = filteredProducts.map(createProductCard).join("");
  elements.productCount.textContent = `${filteredProducts.length} product${filteredProducts.length === 1 ? "" : "s"} shown in ${categoryText}${queryText}`;
  elements.emptyState.classList.toggle("hidden", filteredProducts.length > 0);
  renderCategoryFilters();
}

function openProductDetails(productId) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;

  const tags = createTagMarkup(product.tags, 6);
  const highlights = (product.highlights || [
    "Selected for quick browsing and short-video product discovery",
    "External platform listing handles checkout, payment, and fulfillment",
    "Easy to replace or update as new product tests perform better"
  ])
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  elements.productDetails.innerHTML = `
    <article class="dialog-grid">
      <div class="dialog-image">
        <img src="${escapeHtml(product.image || fallbackImage)}" alt="${escapeHtml(product.title)} product image" />
      </div>
      <div class="dialog-copy">
        <div class="dialog-kicker">
          <span>${escapeHtml(product.category)}</span>
          ${product.featured ? "<span>Featured pick</span>" : "<span>Catalog find</span>"}
        </div>
        <h2 id="dialogTitle">${escapeHtml(product.title)}</h2>
        <p class="dialog-description">${escapeHtml(product.description)}</p>
        <div class="dialog-price-row">
          <span class="price">${escapeHtml(product.price)}</span>
          <span>External platform checkout</span>
        </div>
        <div class="tag-row dialog-tags">${tags}</div>
        <div class="dialog-actions">
          <a class="button primary wide-button" href="${escapeHtml(product.buyUrl)}" target="_blank" rel="noopener noreferrer">Buy on Platform</a>
          <button class="button secondary" type="button" data-close-dialog>Keep Browsing</button>
        </div>
        <ul class="highlight-list">${highlights}</ul>
      </div>
    </article>
  `;

  if (typeof elements.dialog.showModal === "function") {
    elements.dialog.showModal();
  } else {
    elements.dialog.setAttribute("open", "");
  }
}

function closeProductDetails() {
  if (typeof elements.dialog.close === "function") {
    elements.dialog.close();
  } else {
    elements.dialog.removeAttribute("open");
  }
}

function jumpToCategory(category) {
  state.category = category;
  state.query = "";
  elements.productSearch.value = "";
  renderCatalog();
  document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
}

function bindEvents() {
  document.addEventListener(
    "error",
    (event) => {
      if (event.target.tagName === "IMG" && event.target.src !== fallbackImage) {
        event.target.src = fallbackImage;
      }
    },
    true
  );

  elements.navToggle.addEventListener("click", () => {
    const isOpen = elements.navLinks.classList.toggle("open");
    elements.navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  elements.navLinks.addEventListener("click", () => {
    elements.navLinks.classList.remove("open");
    elements.navToggle.setAttribute("aria-expanded", "false");
  });

  elements.productSearch.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderCatalog();
  });

  elements.clearFilters.addEventListener("click", () => {
    state.category = "All";
    state.query = "";
    elements.productSearch.value = "";
    renderCatalog();
  });

  document.addEventListener("click", (event) => {
    const detailButton = event.target.closest("[data-product-id]");
    if (detailButton) {
      openProductDetails(detailButton.dataset.productId);
      return;
    }

    const categoryButton = event.target.closest("[data-category]");
    if (categoryButton) {
      state.category = categoryButton.dataset.category;
      renderCatalog();
      return;
    }

    const categoryJump = event.target.closest("[data-category-jump]");
    if (categoryJump) {
      jumpToCategory(categoryJump.dataset.categoryJump);
      return;
    }

    if (event.target.matches("[data-close-dialog]")) {
      closeProductDetails();
    }
  });

  elements.dialogClose.addEventListener("click", closeProductDetails);

  elements.dialog.addEventListener("click", (event) => {
    if (event.target === elements.dialog) {
      closeProductDetails();
    }
  });
}

function init() {
  elements.year.textContent = new Date().getFullYear();
  renderFeaturedProducts();
  renderCategoryEntries();
  renderCatalog();
  bindEvents();
}

init();
