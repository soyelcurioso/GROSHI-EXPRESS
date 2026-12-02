// ==========================================
// DATOS COMPLETOS DEL MENÚ GROSHI EXPRESS
// ==========================================
const ROLLS_DATA = [
  // Camarón
  { name: "California Roll", price: 105, category: "Camarón", outside: "Ajonjolí", inside: "Aguacate, pepino y camarón" },
  { name: "Leyenda Roll", price: 125, category: "Camarón", outside: "Plátano frito", inside: "Aguacate, camarón y queso crema" },
  { name: "Chilly Roll", price: 125, category: "Camarón", outside: "Aguacate", inside: "Queso manchego, chiles toreados y camarón" },
  { name: "California Especial", price: 115, category: "Camarón", outside: "Masago y ajonjolí", inside: "Aguacate, pepino y camarón" },
  { name: "Pinta Roll", price: 120, category: "Camarón", outside: "Queso crema y tampico", inside: "Aguacate y camarón empanizado" },

  // Surimi
  { name: "Crunchy Roll", price: 120, category: "Surimi", outside: "Ajonjolí y aguacate", inside: "Surimi, queso crema, pepino y zanahoria" },
  { name: "Tampico Especial", price: 115, category: "Surimi", outside: "Alga", inside: "Tampico, surimi y masago" },

  // Vegetales
  { name: "Pepino Roll", price: 115, category: "Vegetales", outside: "Pepino", inside: "Queso crema, aguacate, pepino y zanahoria" },
  { name: "Futo Maki", price: 115, category: "Vegetales", outside: "Alga, salsa anguila y ajonjolí", inside: "Queso crema, pepino y zanahoria" },

  // Frutas
  { name: "Plátano Roll", price: 115, category: "Frutas", outside: "Plátano frito, salsa anguila y ajonjolí", inside: "Queso crema, aguacate y zanahoria dulce" },
  { name: "Fresita Roll", price: 115, category: "Frutas", outside: "Fresa, queso crema y chile miguelito", inside: "Zanahoria dulce, aguacate y queso crema" },
  { name: "Kiwi Roll", price: 115, category: "Frutas", outside: "Kiwi y queso crema", inside: "Fresa, aguacate, zanahoria dulce y queso crema" },
  { name: "Mango Roll", price: 120, category: "Frutas", outside: "Mango", inside: "Aguacate, queso crema y zanahoria dulce (temporada)" },

  // Combinados
  { name: "Express Roll", price: 115, category: "Combinados", outside: "Surimi", inside: "Aguacate, camarón y queso crema" },
  { name: "Miles Roll", price: 125, category: "Combinados", outside: "Queso crema", inside: "Surimi, camarón, aguacate y pepino" },
  { name: "Bomba Roll", price: 125, category: "Combinados", outside: "Queso crema y masago", inside: "Camarón, queso crema, pepino y atún ahumado" },
  { name: "Yeye Roll", price: 135, category: "Combinados", outside: "Aguacate, surimi, ajonjolí y tampico", inside: "Camarón, queso crema y salmón ahumado" },

  // Res o Pollo
  { name: "Pepito Roll", price: 120, category: "Res o Pollo", outside: "Alga", inside: "Filete de res y aguacate" },
  { name: "Kid Roll", price: 120, category: "Res o Pollo", outside: "Queso crema", inside: "Filete marinado y aguacate" },

  // Salmón o Atún
  { name: "Filadelfia Roll", price: 100, category: "Salmón o Atún", outside: "Ajonjolí", inside: "Queso crema y salmón ahumado" },
  { name: "Filadelfia Especial", price: 120, category: "Salmón o Atún", outside: "Masago y ajonjolí", inside: "Queso crema y salmón ahumado" },
  { name: "Paitilla Roll", price: 120, category: "Salmón o Atún", outside: "Ajonjolí y tampico", inside: "Queso crema y salmón ahumado" },

  // Empanizados
  { name: "Mexican Roll", price: 125, category: "Empanizados", outside: "Empanizado y salsa chipotle", inside: "Queso manchego y aguacate" },
  { name: "Apanadito Roll", price: 125, category: "Empanizados", outside: "Empanizado y tampico", inside: "Queso crema, camarón empanizado y aguacate" },
  { name: "Dulcecito Roll", price: 125, category: "Empanizados", outside: "Empanizado, salsa anguila y coco", inside: "Zanahoria dulce, queso crema y aguacate" },
  { name: "Tuna Roll", price: 125, category: "Empanizados", outside: "Empanizado y tampico", inside: "Queso crema, atún empanizado y aguacate" },
  { name: "Surimi Roll", price: 125, category: "Empanizados", outside: "Empanizado y tampico", inside: "Queso crema, surimi y aguacate" },
  { name: "Mexican Chicken Roll", price: 125, category: "Empanizados", outside: "Empanizado y salsa chipotle", inside: "Pollo, queso manchego y aguacate" }
];

const ROLL_CATEGORIES = [
  "Todas", "Camarón", "Surimi", "Vegetales", "Frutas",
  "Combinados", "Res o Pollo", "Salmón o Atún", "Empanizados"
];

const MENU_CATEGORIES = [
  {
    id: "entradas",
    title: "Entradas",
    items: [
      { name: "Rollito primavera", price: 120, desc: "4 piezas · $30.00 pza" },
      { name: "Kushiagues de Queso Gouda", price: 120, desc: "4 piezas · $30.00 pza" },
      { name: "Kushiagues de camarón con queso crema", price: 152, desc: "4 piezas · $38.00 pza" },
      { name: "Kushiagues de plátano", price: 112, desc: "4 piezas · $30.00 pza" },
      { name: "Kushiagues de plátano con queso gouda", price: 140, desc: "4 piezas · $35.00 pza" },
      { name: "Kushiagues de Pollo", price: 140, desc: "4 piezas · $35.00 pza" },
      { name: "Yakitori de Pollo", price: 50, desc: "pza" },
      { name: "Yakitori de Filete de res", price: 57, desc: "pza" }
    ]
  },
  {
    id: "niguiris",
    title: "Niguiris",
    items: [
      { name: "Niguiris de cangrejo", price: 54, desc: "pza" },
      { name: "Niguiris de camarón", price: 60, desc: "pza" },
      { name: "Niguiris de Salmón Ahumado", price: 67, desc: "pza" }
    ]
  },
  {
    id: "arroz",
    title: "Arroz",
    items: [
      { name: "Gohan", price: 70, desc: "Arroz al vapor" },
      { name: "Gohan Teriyaki", price: 120, desc: "Arroz al vapor acompañado de pollo bañado en salsa teriyaki y ajonjolí" },
      { name: "Yakimeshi de Verduras", price: 87, desc: "Arroz frito con verduras sazonado con soya" },
      { name: "Yakimeshi de Pollo", price: 104, desc: "" },
      { name: "Yakimeshi de Res", price: 108, desc: "" },
      { name: "Yakimeshi de Camarón", price: 114, desc: "" },
      { name: "Yakimeshi de Mixto", price: 116, desc: "Pollo y filete" },
      { name: "Yakimeshi Especial", price: 115, desc: "Filete y camarón" },
      { name: "Yakimeshi Super", price: 120, desc: "Pollo, filete y camarón" }
    ]
  },
  {
    id: "teppanyaki",
    title: "Teppanyaki",
    items: [
      { name: "Teppanyaki de verduras", price: 125, desc: "Verduras salteadas al wok, con un toque de salsa de soya" },
      { name: "Teppanyaki de pollo", price: 160, desc: "" },
      { name: "Teppanyaki de Filete", price: 175, desc: "" },
      { name: "Teppanyaki de Camarón", price: 195, desc: "" },
      { name: "Teppanyaki Mixto", price: 175, desc: "Pollo y filete" },
      { name: "Teppanyaki Especial", price: 200, desc: "Pollo, filete y camarón" }
    ]
  },
  {
    id: "especialidades",
    title: "Especialidades",
    note: "Todas nuestras especialidades son preparadas al momento; el tiempo de espera puede variar de 20 a 30 min.",
    items: [
      { name: "Pechuga Express", price: 240, desc: "Rollo de pechuga de pollo empanizado relleno de queso manchego, salsa tampico y brócoli, guarnición de yakimeshi y ensalada express · 680g" },
      { name: "1/2 Pechuga Express", price: 150, desc: "340g" },
      { name: "Camarones Empanizados", price: 180, desc: "10 pzs · Guarnición de yakimeshi y ensalada express" },
      { name: "1/2 orden de Camarones Empanizados", price: 132, desc: "" },
      { name: "Tay Kay", price: 190, desc: "Arroz salteado con verduras, soya y jengibre, acompañado de filete de res, pollo y camarón · 780g" }
    ]
  },
  {
    id: "rollos",
    title: "Rollos",
    isRollsCategory: true
  },
  {
    id: "paquetes-charolas",
    title: "Paquetes Charolas",
    note: "Charolas para tus eventos",
    items: [
      { name: "Paquete 1", price: 3300, desc: "Aprox. 20–25 personas · 200 piezas de sushi (20 rollos, hasta 10 variedades a elegir), 10 órdenes de yakimeshi de verduras y pollo, 20 piezas kushiague de queso" },
      { name: "Paquete 2", price: 1600, desc: "100 piezas de sushi (10 rollos, hasta 5 variedades a elegir), 5 órdenes de yakimeshi de verduras y pollo, 10 piezas kushiague de queso" }
    ]
  },
  {
    id: "charolas",
    title: "Charolas",
    note: "Combos para compartir · precios por charola",
    items: [
      { name: "Charola 1-A", price: 265, desc: "Kushiagues de queso (4 pzas.), Yakimeshi, Rollos clásicos de su elección" },
      { name: "Charola 1-B", price: 265, desc: "Kushiagues de queso (4 pzas.), Yakimeshi, Kushiagues de camarón (4 pzas.)" },
      { name: "Charola 2-A", price: 275, desc: "California Roll, Filadelfia Especial, Rollos clásicos de su elección" },
      { name: "Charola 2-B", price: 275, desc: "California Roll, Filadelfia Especial, Kushiagues de camarón (4 pzas.)" },
      { name: "Charola 3-A", price: 295, desc: "Yakimeshi, Media pechuga (con guarnición de ensalada), Rollos clásicos de su elección" },
      { name: "Charola 3-B", price: 295, desc: "Yakimeshi, Media pechuga (con guarnición de ensalada), Kushiagues de camarón (4 pzas.)" },
      { name: "Charola 4-A", price: 295, desc: "Kushiagues de queso (4 pzas.), Media orden de camarones empanizados (5 pzas. con arroz y ensalada), Rollos clásicos de su elección" },
      { name: "Charola 4-B", price: 295, desc: "Kushiagues de queso (4 pzas.), Media orden de camarones empanizados (5 pzas. con arroz y ensalada), Kushiagues de camarón (4 pzas.)" },
      { name: "Charola 5-A", price: 295, desc: "Apanadito Roll, Yakimeshi, Rollos clásicos de su elección" },
      { name: "Charola 5-B", price: 295, desc: "Apanadito Roll, Yakimeshi, Kushiagues de camarón (4 pzas.)" },
      { name: "Charola Fiestera", price: 425, desc: "California Especial, Filadelfia Roll, Chilly Roll, Express Roll, Plátano Roll" }
    ]
  },
  {
    id: "extras",
    title: "Extras",
    items: [
      { name: "Kushiague", price: 20, desc: "Extra" },
      { name: "Soya", price: 20, desc: "Extra" },
      { name: "Anguila", price: 20, desc: "Extra" },
      { name: "Chipotle", price: 20, desc: "Extra" },
      { name: "Chiles toreados", price: 20, desc: "Extra" },
      { name: "Salsa Tampico", price: 20, desc: "Extra" },
      { name: "Jengibre", price: 20, desc: "Extra" },
      { name: "Wasabi", price: 20, desc: "Extra" }
    ]
  }
];

// ==========================================
// NAVEGACIÓN ENTRE SECCIONES
// ==========================================
function switchSection(sectionId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${sectionId}`).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === sectionId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// RENDERIZADO DE ROLLOS CON FILTRO POR CATEGORÍA
// (La categoría elegida se muestra primero)
// ==========================================
function setupRollsWidget(pillsContainerId, listContainerId) {
  const pillsContainer = document.getElementById(pillsContainerId);
  const listContainer = document.getElementById(listContainerId);
  let selectedCat = "Todas";

  function renderPills() {
    pillsContainer.innerHTML = "";
    ROLL_CATEGORIES.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = `pill ${selectedCat === cat ? "active" : ""}`;
      btn.textContent = cat;
      btn.onclick = () => {
        selectedCat = cat;
        renderPills();
        renderRolls();
      };
      pillsContainer.appendChild(btn);
    });
  }

  function renderRolls() {
    listContainer.innerHTML = "";
    const categoriesOnly = ROLL_CATEGORIES.filter(c => c !== "Todas");
    const orderedCategories = selectedCat === "Todas"
      ? categoriesOnly
      : [selectedCat, ...categoriesOnly.filter(c => c !== selectedCat)];

    orderedCategories.forEach(cat => {
      const badge = document.createElement("div");
      badge.className = "category-badge";
      badge.textContent = cat;
      listContainer.appendChild(badge);

      const rollsInCat = ROLLS_DATA.filter(r => r.category === cat);
      rollsInCat.forEach(roll => {
        const card = document.createElement("div");
        card.className = "item-card";
        card.innerHTML = `
          <div class="item-info">
            <div class="item-title">${roll.name}</div>
            <div class="item-meta">
              <span class="roll-outside">Fuera:</span> ${roll.outside}<br/>
              <span class="roll-inside">Dentro:</span> ${roll.inside}
            </div>
          </div>
          <div class="item-actions">
            <span class="item-price">$${roll.price}</span>
            <button class="btn-add" onclick="addToCart('${roll.name}', ${roll.price}, 'Rollo · ${roll.category}')">+ Agregar</button>
          </div>
        `;
        listContainer.appendChild(card);
      });
    });
  }

  renderPills();
  renderRolls();
}

// ==========================================
// RENDERIZADO DE ACORDEONES DEL MENÚ
// ==========================================
function renderMenuAccordions() {
  const container = document.getElementById("menu-accordions");
  container.innerHTML = "";

  MENU_CATEGORIES.forEach(cat => {
    const acc = document.createElement("div");
    acc.className = "accordion-item";
    acc.id = `acc-${cat.id}`;

    let bodyHTML = "";
    if (cat.isRollsCategory) {
      bodyHTML = `
        <div class="category-filter-header">
          <span class="filter-label">CATEGORÍA</span>
          <span class="filter-hint">(la elegida se muestra primero)</span>
        </div>
        <div class="filter-pills" id="menu-rolls-pills"></div>
        <div id="menu-rolls-list"></div>
      `;
    } else {
      if (cat.note) {
        bodyHTML += `<p class="category-note">${cat.note}</p>`;
      }
      cat.items.forEach(item => {
        bodyHTML += `
          <div class="item-card">
            <div class="item-info">
              <div class="item-title">${item.name}</div>
              ${item.desc ? `<div class="item-meta">${item.desc}</div>` : ""}
            </div>
            <div class="item-actions">
              <span class="item-price">$${item.price.toFixed(2)}</span>
              <button class="btn-add" onclick="addToCart('${item.name.replace(/'/g, "\'")}', ${item.price}, '${cat.title}')">+ Agregar</button>
            </div>
          </div>
        `;
      });
    }

    acc.innerHTML = `
      <button class="accordion-header" onclick="toggleAccordion('acc-${cat.id}')">
        <span>${cat.title}</span>
        <span class="arrow">▼</span>
      </button>
      <div class="accordion-body">${bodyHTML}</div>
    `;
    container.appendChild(acc);

    if (cat.isRollsCategory) {
      setupRollsWidget("menu-rolls-pills", "menu-rolls-list");
    }
  });
}

function toggleAccordion(id) {
  const el = document.getElementById(id);
  const isOpen = el.classList.toggle("open");
  const arrow = el.querySelector(".arrow");
  if (arrow) arrow.textContent = isOpen ? "▲" : "▼";
}

// ==========================================
// CARRITO DE COMPRAS FUNCIONAL
// ==========================================
let cart = JSON.parse(localStorage.getItem("groshi_cart") || "[]");

function saveCart() {
  localStorage.setItem("groshi_cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(name, price, detail = "") {
  const existing = cart.find(item => item.name === name && item.detail === detail);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, detail, qty: 1 });
  }
  saveCart();

  const fab = document.getElementById("cartFab");
  fab.style.transform = "scale(1.08)";
  setTimeout(() => (fab.style.transform = "scale(1)"), 180);
}

function updateQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

function toggleCart(open) {
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("cartOverlay").classList.toggle("open", open);
}

function toggleAddressField() {
  const type = document.getElementById("deliveryType").value;
  document.getElementById("customerAddress").style.display =
    type === "Servicio a domicilio" ? "block" : "none";
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  countEl.textContent = totalItems;
  totalEl.textContent = `$${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-cart">Tu carrito está vacío. Agrega rollos, entradas o paquetes del menú.</p>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-sub">${item.detail} · $${item.price.toFixed(2)} c/u</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function sendOrderWhatsApp() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío. Agrega al menos un platillo.");
    return;
  }

  const name = document.getElementById("customerName").value.trim() || "Cliente";
  const delivery = document.getElementById("deliveryType").value;
  const address = document.getElementById("customerAddress").value.trim();
  const notes = document.getElementById("orderNotes").value.trim();

  if (delivery === "Servicio a domicilio" && !address) {
    alert("Por favor escribe tu dirección para el envío a domicilio.");
    return;
  }

  let total = 0;
  let message = `🍣 *NUEVO PEDIDO — GROSHI EXPRESS*\n`;
  message += `👤 *Cliente:* ${name}\n`;
  message += `🛵 *Entrega:* ${delivery}\n`;
  if (delivery === "Servicio a domicilio") {
    message += `📍 *Dirección:* ${address}\n`;
  }
  message += `\n*Detalle del pedido:*\n`;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    message += `• ${item.qty}x ${item.name} ($${subtotal.toFixed(2)})\n`;
  });

  message += `\n💰 *Total estimado:* $${total.toFixed(2)}`;
  if (notes) {
    message += `\n📝 *Notas:* ${notes}`;
  }

  const phone = "5214425833586";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ==========================================
// MODAL PROMOCIÓN ROLLOS 2x$170
// ==========================================
function openPromo2x170Modal() {
  const sel1 = document.getElementById("promoRoll1");
  const sel2 = document.getElementById("promoRoll2");
  const options = ROLLS_DATA.map(r => `<option value="${r.name}">${r.name} (${r.category})</option>`).join("");
  sel1.innerHTML = options;
  sel2.innerHTML = options;
  document.getElementById("promoModal").classList.add("open");
}

function closePromoModal() {
  document.getElementById("promoModal").classList.remove("open");
}

function confirmPromo2x170() {
  const r1 = document.getElementById("promoRoll1").value;
  const r2 = document.getElementById("promoRoll2").value;
  addToCart("Promo Rollos 2×$170", 170, `${r1} + ${r2}`);
  closePromoModal();
  toggleCart(true);
}

// ==========================================
// INICIALIZACIÓN Y REGISTRO PWA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  setupRollsWidget("buffet-pills", "buffet-rolls-container");
  setupRollsWidget("promo-pills", "promo-rolls-container");
  renderMenuAccordions();
  renderCart();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(() => console.log("PWA Groshi Express lista"))
      .catch((err) => console.error("Error al registrar Service Worker:", err));
  });
}
