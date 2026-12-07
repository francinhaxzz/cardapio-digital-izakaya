/**
 * ============================================================================
 * LÓGICA INTERATIVA DO CARDÁPIO DIGITAL — IZAKAYA
 * ============================================================================
 * Recursos implementados:
 * 1. Renderização dinâmica das categorias (com ícones SVG) e cards dos pratos
 * 2. Filtro por categoria + busca em tempo real (nome, descrição e ingredientes)
 * 3. Modal acessível com detalhes completos do prato
 * 4. Comanda / Carrinho lateral com soma automática e persistência (localStorage)
 * 5. Alternância Light / Dark Mode com preferência salva no navegador
 */

// ----------------------------------------------------------------------------
// 1. ESTADO DA APLICAÇÃO
// ----------------------------------------------------------------------------
let activeCategory = "todos";
let searchQuery = "";
let selectedDishId = null;
let toastTimer = null;

// Carrega a comanda salva no localStorage (ou inicia vazia)
let cart = loadCartFromStorage();

// ----------------------------------------------------------------------------
// 2. REFERÊNCIAS AOS ELEMENTOS DO DOM
// ----------------------------------------------------------------------------
const categoryNav = document.getElementById("category-nav");
const menuGrid = document.getElementById("menu-grid");
const resultsCount = document.getElementById("results-count");
const emptyState = document.getElementById("empty-state");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const emptyResetBtn = document.getElementById("empty-reset-btn");

const searchInput = document.getElementById("search-input");
const searchClearBtn = document.getElementById("search-clear");
const themeToggleBtn = document.getElementById("theme-toggle");

// Modal de detalhes
const dishModal = document.getElementById("dish-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalImg = document.getElementById("modal-img");
const modalBadge = document.getElementById("modal-badge");
const modalCategory = document.getElementById("modal-category");
const modalRating = document.getElementById("modal-rating");
const modalTitle = document.getElementById("modal-title");
const modalPortion = document.getElementById("modal-portion");
const modalDescription = document.getElementById("modal-description");
const modalIngredients = document.getElementById("modal-ingredients");
const modalPrice = document.getElementById("modal-price");
const modalAddBtn = document.getElementById("modal-add-btn");

// Comanda lateral (Drawer)
const cartOpenBtn = document.getElementById("cart-open-btn");
const cartCloseBtn = document.getElementById("cart-close-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsContainer = document.getElementById("cart-items");
const cartBadge = document.getElementById("cart-badge");
const drawerSubtitle = document.getElementById("drawer-subtitle");
const cartTotalEl = document.getElementById("cart-total");
const cartClearBtn = document.getElementById("cart-clear-btn");
const cartCheckoutBtn = document.getElementById("cart-checkout-btn");

// Banner promocional e Toast
const promoAddBtn = document.getElementById("promo-add-btn");
const toastEl = document.getElementById("toast");

// ----------------------------------------------------------------------------
// 3. UTILITÁRIOS (FORMATAÇÃO, ÍCONES E TOAST)
// ----------------------------------------------------------------------------

/** Formata um número para moeda brasileira (ex.: 38.5 -> "R$ 38,50") */
function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

/** Retorna o SVG minimalista correspondente a cada categoria */
function getCategoryIcon(iconName) {
  const icons = {
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    dumpling: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 15c0-4.4 3.6-8 8-8s8 3.6 8 8c0 2.2-1.8 3-4 3H8c-2.2 0-4-.8-4-3Z"/><path d="M8 9c1 1.5 2.5 2 4 2s3-.5 4-2"/></svg>`,
    sushi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="9" rx="7" ry="4"/><path d="M5 9v6c0 2.2 3.1 4 7 4s7-1.8 7-4V9"/><circle cx="12" cy="9" r="2"/></svg>`,
    ramen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M9 19h6"/><path d="M10 8l7-4"/><path d="M12 10l6-3"/></svg>`,
    drink: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 7h10l-1.2 13a2 2 0 0 1-2 1.8h-3.6a2 2 0 0 1-2-1.8L7 7Z"/><path d="M12 7V3l3-1"/></svg>`,
    dessert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 14a6 6 0 0 1 12 0"/><rect x="4" y="14" width="16" height="4" rx="2"/><circle cx="12" cy="6" r="2"/></svg>`
  };
  return icons[iconName] || icons.grid;
}

/** Exibe uma mensagem rápida na parte inferior da tela */
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

// ----------------------------------------------------------------------------
// 4. TEMA CLARO / ESCURO (LIGHT & DARK MODE)
// ----------------------------------------------------------------------------

/** Aplica o tema salvo no navegador ao carregar a página */
function initTheme() {
  const savedTheme = localStorage.getItem("izakaya_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
}

/** Alterna entre tema claro e escuro e salva a escolha */
function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("izakaya_theme", next);
  showToast(next === "dark" ? "Modo escuro ativado" : "Modo claro ativado");
}

// ----------------------------------------------------------------------------
// 5. RENDERIZAÇÃO DAS CATEGORIAS E DOS PRATOS
// ----------------------------------------------------------------------------

/** Cria os botões circulares de categoria no DOM */
function renderCategories() {
  categoryNav.innerHTML = CATEGORIES.map((cat) => {
    const isActive = cat.id === activeCategory;
    return `
      <button
        type="button"
        class="category-btn ${isActive ? "active" : ""}"
        data-category="${cat.id}"
        aria-pressed="${isActive}"
      >
        <span class="category-icon-circle" aria-hidden="true">
          ${getCategoryIcon(cat.icon)}
        </span>
        <span class="category-label">${cat.label}</span>
      </button>
    `;
  }).join("");
}

/** Filtra os pratos considerando categoria ativa + texto da barra de busca */
function getFilteredMenu() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return MENU_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "todos" || item.categoria === activeCategory;

    if (!normalizedQuery) return matchesCategory;

    const searchableText = [
      item.nome,
      item.descricaoCurta,
      item.categoriaLabel,
      ...item.ingredientes
    ]
      .join(" ")
      .toLowerCase();

    return matchesCategory && searchableText.includes(normalizedQuery);
  });
}

/** Renderiza os cards filtrados na grade principal */
function renderMenu() {
  const items = getFilteredMenu();
  const isFiltered = activeCategory !== "todos" || searchQuery.trim() !== "";

  // Atualiza contador de resultados e botão de limpar filtros
  resultsCount.textContent =
    items.length === 1
      ? "Mostrando 1 prato"
      : `Mostrando ${items.length} pratos`;
  resetFiltersBtn.hidden = !isFiltered;

  // Caso não encontre resultados, exibe mensagem amigável
  if (items.length === 0) {
    menuGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  menuGrid.innerHTML = items
    .map(
      (item) => `
      <article class="dish-card" data-dish-id="${item.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${item.nome}">
        <div class="dish-media">
          <img src="${item.imagem}" alt="${item.nome}" loading="lazy" />
          <span class="dish-badge ${item.badgeTipo}">${item.badge}</span>
        </div>

        <div class="dish-body">
          <div class="dish-top-meta">
            <span class="dish-category-tag">${item.categoriaLabel}</span>
            <span class="dish-rating" aria-label="Avaliação ${item.avaliacao} de 5">
              <span class="star" aria-hidden="true">&#9733;</span>
              ${item.avaliacao.toFixed(1)}
              <span class="count">(${item.avaliacoesCount})</span>
            </span>
          </div>

          <h3 class="dish-title">${item.nome}</h3>
          <p class="dish-desc">${item.descricaoCurta}</p>

          <div class="dish-footer">
            <div class="dish-price-group">
              <span class="dish-portion">${item.porcao}</span>
              <strong class="dish-price">${formatCurrency(item.preco)}</strong>
            </div>

            <button
              type="button"
              class="add-quick-btn"
              data-add-id="${item.id}"
              aria-label="Adicionar ${item.nome} à comanda"
              title="Adicionar à comanda"
            >
              +
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

/** Reseta categoria e texto de busca para o estado inicial */
function resetFilters() {
  activeCategory = "todos";
  searchQuery = "";
  searchInput.value = "";
  searchClearBtn.hidden = true;
  renderCategories();
  renderMenu();
}

// ----------------------------------------------------------------------------
// 6. MODAL DE DETALHES DO PRATO
// ----------------------------------------------------------------------------

function openDishModal(dishId) {
  const dish = MENU_ITEMS.find((item) => item.id === dishId);
  if (!dish) return;

  selectedDishId = dish.id;
  modalImg.src = dish.imagem;
  modalImg.alt = dish.nome;
  modalBadge.textContent = dish.badge;
  modalBadge.className = `dish-badge ${dish.badgeTipo}`;
  modalCategory.textContent = dish.categoriaLabel;
  modalRating.innerHTML = `<span class="star" aria-hidden="true">&#9733;</span> ${dish.avaliacao.toFixed(1)} <span class="count">(${dish.avaliacoesCount} avaliações)</span>`;
  modalTitle.textContent = dish.nome;
  modalPortion.textContent = `Porção: ${dish.porcao}`;
  modalDescription.textContent = dish.descricaoCompleta;
  modalPrice.textContent = formatCurrency(dish.preco);

  // Preenche a lista de ingredientes
  modalIngredients.innerHTML = dish.ingredientes
    .map((ing) => `<li>${ing}</li>`)
    .join("");

  dishModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDishModal() {
  dishModal.hidden = true;
  selectedDishId = null;
  document.body.style.overflow = "";
}

// ----------------------------------------------------------------------------
// 7. COMANDA / CARRINHO DE PEDIDOS (COM LOCALSTORAGE)
// ----------------------------------------------------------------------------

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem("izakaya_cart");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCartToStorage() {
  localStorage.setItem("izakaya_cart", JSON.stringify(cart));
}

/** Adiciona um prato à comanda (ou incrementa sua quantidade) */
function addToCart(dishId) {
  const dish = MENU_ITEMS.find((item) => item.id === dishId);
  if (!dish) return;

  const existing = cart.find((entry) => entry.id === dishId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: dishId, qty: 1 });
  }

  saveCartToStorage();
  renderCart();
  showToast(`${dish.nome} adicionado à comanda!`);
}

/** Altera a quantidade (+1 ou -1) ou remove o item caso chegue a zero */
function updateCartQty(dishId, delta) {
  const index = cart.findIndex((entry) => entry.id === dishId);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCartToStorage();
  renderCart();
}

/** Remove completamente um prato da comanda */
function removeFromCart(dishId) {
  cart = cart.filter((entry) => entry.id !== dishId);
  saveCartToStorage();
  renderCart();
}

/** Atualiza visualmente o badge do header, a lista de itens e o valor total */
function renderCart() {
  const totalQty = cart.reduce((acc, entry) => acc + entry.qty, 0);
  cartBadge.textContent = totalQty;
  drawerSubtitle.textContent =
    totalQty === 1 ? "1 item selecionado" : `${totalQty} itens selecionados`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <strong>Sua comanda está vazia</strong>
        <p>Explore o cardápio e toque no botão "+" para adicionar seus pratos favoritos.</p>
      </div>
    `;
    cartTotalEl.textContent = formatCurrency(0);
    return;
  }

  let totalPrice = 0;

  cartItemsContainer.innerHTML = cart
    .map((entry) => {
      const dish = MENU_ITEMS.find((item) => item.id === entry.id);
      if (!dish) return "";

      const subtotal = dish.preco * entry.qty;
      totalPrice += subtotal;

      return `
        <div class="cart-item">
          <img src="${dish.imagem}" alt="${dish.nome}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <span class="cart-item-name">${dish.nome}</span>
              <button type="button" class="cart-remove-btn" data-remove-id="${dish.id}">
                Remover
              </button>
            </div>
            <div class="cart-item-bottom">
              <span class="cart-item-price">${formatCurrency(subtotal)}</span>
              <div class="qty-control">
                <button type="button" class="qty-btn" data-dec-id="${dish.id}" aria-label="Diminuir quantidade">-</button>
                <span class="qty-value">${entry.qty}</span>
                <button type="button" class="qty-btn" data-inc-id="${dish.id}" aria-label="Aumentar quantidade">+</button>
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  cartTotalEl.textContent = formatCurrency(totalPrice);
}

function openCartDrawer() {
  cartBackdrop.hidden = false;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
  document.body.style.overflow = "";
}

// ----------------------------------------------------------------------------
// 8. EVENT LISTENERS (INTERAÇÕES DO USUÁRIO)
// ----------------------------------------------------------------------------

// Troca de tema claro/escuro
themeToggleBtn.addEventListener("click", toggleTheme);

// Seleção de categoria via delegação de eventos
categoryNav.addEventListener("click", (event) => {
  const button = event.target.closest(".category-btn");
  if (!button) return;

  activeCategory = button.dataset.category;
  renderCategories();
  renderMenu();
});

// Busca em tempo real
searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  searchClearBtn.hidden = searchQuery.length === 0;
  renderMenu();
});

searchClearBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  searchClearBtn.hidden = true;
  searchInput.focus();
  renderMenu();
});

// Reset de filtros
resetFiltersBtn.addEventListener("click", resetFilters);
emptyResetBtn.addEventListener("click", resetFilters);

// Clique nos cards (abre modal) ou no botão '+' (adiciona direto à comanda)
menuGrid.addEventListener("click", (event) => {
  const addBtn = event.target.closest("[data-add-id]");
  if (addBtn) {
    event.stopPropagation();
    addToCart(Number(addBtn.dataset.addId));
    return;
  }

  const card = event.target.closest(".dish-card");
  if (card) {
    openDishModal(Number(card.dataset.dishId));
  }
});

// Acessibilidade: abrir modal com Enter ou Espaço quando o card estiver focado
menuGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".dish-card");
  if (card && !event.target.closest("button")) {
    event.preventDefault();
    openDishModal(Number(card.dataset.dishId));
  }
});

// Ações do Modal de Detalhes
modalCloseBtn.addEventListener("click", closeDishModal);
dishModal.addEventListener("click", (event) => {
  if (event.target === dishModal) closeDishModal();
});
modalAddBtn.addEventListener("click", () => {
  if (selectedDishId !== null) {
    addToCart(selectedDishId);
    closeDishModal();
  }
});

// Botão do banner promocional (adiciona o Combinado Izakaya - id 4)
promoAddBtn.addEventListener("click", () => addToCart(4));

// Botão "Sugestão do Chef" no hero abre o modal do Combinado Izakaya (id 4)
const heroChefBtn = document.getElementById("hero-chef-btn");
if (heroChefBtn) {
  heroChefBtn.addEventListener("click", () => openDishModal(4));
}

// Links de navegação no cabeçalho filtram a categoria ao rolar para o cardápio
document.querySelectorAll("[data-nav-category]").forEach((link) => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.navCategory;
    renderCategories();
    renderMenu();
  });
});

// Ações da Comanda Lateral
cartOpenBtn.addEventListener("click", openCartDrawer);
cartCloseBtn.addEventListener("click", closeCartDrawer);
cartBackdrop.addEventListener("click", closeCartDrawer);

cartItemsContainer.addEventListener("click", (event) => {
  const incBtn = event.target.closest("[data-inc-id]");
  if (incBtn) return updateCartQty(Number(incBtn.dataset.incId), 1);

  const decBtn = event.target.closest("[data-dec-id]");
  if (decBtn) return updateCartQty(Number(decBtn.dataset.decId), -1);

  const removeBtn = event.target.closest("[data-remove-id]");
  if (removeBtn) return removeFromCart(Number(removeBtn.dataset.removeId));
});

cartClearBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  cart = [];
  saveCartToStorage();
  renderCart();
  showToast("Comanda limpa.");
});

cartCheckoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Adicione pelo menos um prato antes de finalizar.");
    return;
  }

  const totalFormatted = cartTotalEl.textContent;
  cart = [];
  saveCartToStorage();
  renderCart();
  closeCartDrawer();
  showToast(`Pedido enviado à cozinha! Total: ${totalFormatted}`);
});

// Fecha modal ou comanda ao pressionar a tecla Escape
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!dishModal.hidden) closeDishModal();
  if (cartDrawer.classList.contains("open")) closeCartDrawer();
});

// ----------------------------------------------------------------------------
// 9. INICIALIZAÇÃO
// ----------------------------------------------------------------------------
initTheme();
renderCategories();
renderMenu();
renderCart();
