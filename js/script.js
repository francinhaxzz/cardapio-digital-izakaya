// variáveis que guardam o estado atual da tela
let activeCategory = "todos"; // categoria selecionada no momento
let searchQuery = ""; // texto digitado na barra de busca
let selectedDishId = null; // id do prato aberto no modal
let toastTimer = null; // temporizador do aviso na tela

// recupera os itens salvos da comanda no navegador
let cart = loadCartFromStorage();

// elementos principais do HTML
const categoryNav = document.getElementById("category-nav");
const menuGrid = document.getElementById("menu-grid");
const emptyState = document.getElementById("empty-state");
const emptyResetBtn = document.getElementById("empty-reset-btn");

// elementos da busca e do botão de tema
const searchInput = document.getElementById("search-input");
const searchClearBtn = document.getElementById("search-clear");
const themeToggleBtn = document.getElementById("theme-toggle");

// elementos do modal de detalhes do prato
const dishModal = document.getElementById("dish-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalImg = document.getElementById("modal-img");
const modalCategory = document.getElementById("modal-category");
const modalRating = document.getElementById("modal-rating");
const modalTitle = document.getElementById("modal-title");
const modalPortion = document.getElementById("modal-portion");
const modalDescription = document.getElementById("modal-description");
const modalIngredients = document.getElementById("modal-ingredients");
const modalPrice = document.getElementById("modal-price");
const modalAddBtn = document.getElementById("modal-add-btn");

// elementos da gaveta lateral da comanda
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

// botão do banner de almoço e elemento de aviso rápido
const promoAddBtn = document.getElementById("promo-add-btn");
const toastEl = document.getElementById("toast");

// formata um número para moeda brasileira (ex.: 38.5 vira R$ 38,50)
function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// devolve o ícone SVG correspondente ao nome de cada categoria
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

// mostra uma mensagem rápida na parte de baixo da tela e esconde depois de 2,6s
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

// aplica o tema salvo no navegador assim que a página abre
function initTheme() {
  const savedTheme = localStorage.getItem("izakaya_theme") || "light"; // usa claro se não houver tema salvo
  document.documentElement.setAttribute("data-theme", savedTheme); // aplica o atributo no <html>
}

// troca entre modo claro e escuro e salva a preferência
function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme"); // lê o tema atual
  const next = current === "dark" ? "light" : "dark"; // inverte para o outro tema
  document.documentElement.setAttribute("data-theme", next); // atualiza o atributo no <html>
  localStorage.setItem("izakaya_theme", next); // salva no navegador para lembrar depois
  showToast(next === "dark" ? "Modo escuro ativado" : "Modo claro ativado");
}

// cria os botões de categoria na tela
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

// filtra os pratos pela categoria selecionada e pelo texto digitado na busca
function getFilteredMenu() {
  const normalizedQuery = searchQuery.trim().toLowerCase(); // remove espaços extras e deixa tudo em minúsculas

  return MENU_ITEMS.filter((item) => {
    // verifica se o prato pertence à categoria ativa ou se "todos" está marcado
    const matchesCategory =
      activeCategory === "todos" || item.categoria === activeCategory;

    // se a busca estiver vazia, retorna apenas o resultado da categoria
    if (!normalizedQuery) return matchesCategory;

    // junta nome, descrição, categoria e ingredientes para facilitar a busca
    const searchableText = [
      item.nome,
      item.descricaoCurta,
      item.categoriaLabel,
      ...item.ingredientes
    ]
      .join(" ")
      .toLowerCase();

    // só mantém o prato se passar na categoria e contiver o termo buscado
    return matchesCategory && searchableText.includes(normalizedQuery);
  });
}

// monta os cards dos pratos filtrados dentro da grade
function renderMenu() {
  const items = getFilteredMenu();

  // se nenhum prato bater com o filtro, mostra a mensagem de estado vazio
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
          <div class="dish-desc-block">
            <p class="dish-desc">${item.descricaoCurta}</p>
            <span class="dish-portion">${item.porcao}</span>
          </div>

          <div class="dish-footer">
            <strong class="dish-price">${formatCurrency(item.preco)}</strong>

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

// limpa a busca e volta para a categoria "Todos"
function resetFilters() {
  activeCategory = "todos";
  searchQuery = "";
  searchInput.value = "";
  searchClearBtn.hidden = true;
  renderCategories();
  renderMenu();
}

// preenche e abre o modal com os detalhes completos do prato clicado
function openDishModal(dishId) {
  const dish = MENU_ITEMS.find((item) => item.id === dishId);
  if (!dish) return;

  selectedDishId = dish.id;
  modalImg.src = dish.imagem;
  modalImg.alt = dish.nome;
  modalCategory.textContent = dish.categoriaLabel;
  modalRating.innerHTML = `<span class="star" aria-hidden="true">&#9733;</span> ${dish.avaliacao.toFixed(1)} <span class="count">(${dish.avaliacoesCount} avaliações)</span>`;
  modalTitle.textContent = dish.nome;
  modalPortion.textContent = `Porção: ${dish.porcao}`;
  modalDescription.textContent = dish.descricaoCompleta;
  modalPrice.textContent = formatCurrency(dish.preco);

  // cria um item de lista para cada ingrediente do prato
  modalIngredients.innerHTML = dish.ingredientes
    .map((ing) => `<li>${ing}</li>`)
    .join("");

  dishModal.hidden = false;
  document.body.style.overflow = "hidden"; // trava a rolagem da página enquanto o modal está aberto
}

// fecha o modal e libera a rolagem da página
function closeDishModal() {
  dishModal.hidden = true;
  selectedDishId = null;
  document.body.style.overflow = "";
}

// lê a comanda salva no localStorage (se der erro ou não existir, retorna lista vazia)
function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem("izakaya_cart"); // busca o texto JSON salvo no navegador
    return saved ? JSON.parse(saved) : []; // converte de texto JSON para array de objetos
  } catch {
    return [];
  }
}

// salva a comanda atual no localStorage
function saveCartToStorage() {
  localStorage.setItem("izakaya_cart", JSON.stringify(cart)); // transforma o array em texto JSON
}

// adiciona um prato na comanda ou soma +1 se ele já estiver lá
function addToCart(dishId) {
  const dish = MENU_ITEMS.find((item) => item.id === dishId); // procura o prato pelo id
  if (!dish) return;

  const existing = cart.find((entry) => entry.id === dishId); // verifica se já está na comanda
  if (existing) {
    existing.qty += 1; // aumenta a quantidade em 1
  } else {
    cart.push({ id: dishId, qty: 1 }); // adiciona o novo prato com quantidade inicial 1
  }

  saveCartToStorage();
  renderCart();
  showToast(`${dish.nome} adicionado à comanda!`);
}

// aumenta ou diminui a quantidade de um item na comanda (remove se chegar a 0)
function updateCartQty(dishId, delta) {
  const index = cart.findIndex((entry) => entry.id === dishId); // encontra a posição do item na lista
  if (index === -1) return;

  cart[index].qty += delta; // soma +1 ou -1 na quantidade
  if (cart[index].qty <= 0) {
    cart.splice(index, 1); // remove o item da lista quando chega a zero
  }

  saveCartToStorage();
  renderCart();
}

// remove um item inteiro da comanda
function removeFromCart(dishId) {
  cart = cart.filter((entry) => entry.id !== dishId);
  saveCartToStorage();
  renderCart();
}

// atualiza o contador da comanda, a lista de itens e o valor total
function renderCart() {
  const totalQty = cart.reduce((acc, entry) => acc + entry.qty, 0);
  cartBadge.textContent = totalQty;
  drawerSubtitle.textContent =
    totalQty === 1 ? "1 item selecionado" : `${totalQty} itens selecionados`;

  // se a comanda estiver vazia, mostra o aviso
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

  // monta cada item da comanda e soma o subtotal no total geral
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

// abre a gaveta lateral da comanda
function openCartDrawer() {
  cartBackdrop.hidden = false;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// fecha a gaveta lateral da comanda
function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
  document.body.style.overflow = "";
}

// eventos de clique e teclado da página

// clique no botão de tema claro/escuro
themeToggleBtn.addEventListener("click", toggleTheme);

// clique nos botões de categoria para filtrar os pratos
categoryNav.addEventListener("click", (event) => {
  const button = event.target.closest(".category-btn");
  if (!button) return;

  activeCategory = button.dataset.category;
  renderCategories();
  renderMenu();
});

// filtra os pratos enquanto o usuário digita na busca
searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  searchClearBtn.hidden = searchQuery.length === 0;
  renderMenu();
});

// botão X que limpa o campo de busca
searchClearBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  searchClearBtn.hidden = true;
  searchInput.focus();
  renderMenu();
});

// botão que aparece quando a busca não encontra nenhum prato
emptyResetBtn.addEventListener("click", resetFilters);

// clique nos cards: o botão '+' adiciona à comanda e o restante do card abre o modal
menuGrid.addEventListener("click", (event) => {
  const addBtn = event.target.closest("[data-add-id]");
  if (addBtn) {
    event.stopPropagation(); // evita abrir o modal ao clicar só no '+'
    addToCart(Number(addBtn.dataset.addId));
    return;
  }

  const card = event.target.closest(".dish-card");
  if (card) {
    openDishModal(Number(card.dataset.dishId));
  }
});

// permite abrir o modal usando Enter ou Espaço quando o card estiver selecionado no teclado
menuGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".dish-card");
  if (card && !event.target.closest("button")) {
    event.preventDefault();
    openDishModal(Number(card.dataset.dishId));
  }
});

// fecha o modal no botão X, clicando fora dele, ou adiciona o prato na comanda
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

// botão do banner promocional adiciona o Combinado Izakaya (id 4)
promoAddBtn.addEventListener("click", () => addToCart(4));

// botão "Sugestão do Chef" na primeira tela abre os detalhes do Combinado Izakaya
const heroChefBtn = document.getElementById("hero-chef-btn");
if (heroChefBtn) {
  heroChefBtn.addEventListener("click", () => openDishModal(4));
}

// links do menu no cabeçalho já filtram a categoria correspondente ao clicar
document.querySelectorAll("[data-nav-category]").forEach((link) => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.navCategory;
    renderCategories();
    renderMenu();
  });
});

// abre e fecha a gaveta da comanda
cartOpenBtn.addEventListener("click", openCartDrawer);
cartCloseBtn.addEventListener("click", closeCartDrawer);
cartBackdrop.addEventListener("click", closeCartDrawer);

// controla os botões de +, - e remover dentro da comanda
cartItemsContainer.addEventListener("click", (event) => {
  const incBtn = event.target.closest("[data-inc-id]");
  if (incBtn) return updateCartQty(Number(incBtn.dataset.incId), 1);

  const decBtn = event.target.closest("[data-dec-id]");
  if (decBtn) return updateCartQty(Number(decBtn.dataset.decId), -1);

  const removeBtn = event.target.closest("[data-remove-id]");
  if (removeBtn) return removeFromCart(Number(removeBtn.dataset.removeId));
});

// limpa todos os itens da comanda
cartClearBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  cart = [];
  saveCartToStorage();
  renderCart();
  showToast("Comanda limpa.");
});

// simula o envio do pedido e zera a comanda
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

// fecha o modal ou a comanda ao apertar a tecla Escape
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!dishModal.hidden) closeDishModal();
  if (cartDrawer.classList.contains("open")) closeCartDrawer();
});

// inicializa tema, categorias, pratos e comanda ao abrir a página
initTheme();
renderCategories();
renderMenu();
renderCart();
