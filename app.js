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
  { name: "Tampico Roll", price: 115, category: "Surimi", outside: "Alga", inside: "Tampico" },
  { name: "Tampico Especial", price: 115, category: "Surimi", outside: "Alga", inside: "Tampico, surimi y masago" },

  // Vegetales
  { name: "Pepino Roll", price: 115, category: "Vegetales", outside: "Pepino", inside: "Queso crema, aguacate, pepino y zanahoria" },
  { name: "Futo Maki", price: 115, category: "Vegetales", outside: "Alga, salsa de anguila y ajonjolí", inside: "Queso crema, pepino y zanahoria" },

  // Frutas
  { name: "Plátano Roll", price: 115, category: "Frutas", outside: "Plátano frito, salsa de anguila y ajonjolí", inside: "Queso crema, aguacate y zanahoria dulce" },
  { name: "Fresita Roll", price: 115, category: "Frutas", outside: "Fresa, queso crema y chile miguelito", inside: "Plátano, zanahoria dulce, aguacate y queso crema" },
  { name: "Kiwi Roll", price: 115, category: "Frutas", outside: "Kiwi y queso crema", inside: "Fresa, aguacate, zanahoria dulce y queso crema" },
  { name: "Mango Roll", price: 120, category: "Frutas", outside: "Mango", inside: "Aguacate, queso crema y zanahoria dulce (Por temporada)" },

  // Combinados
  { name: "Express Roll", price: 115, category: "Combinados", outside: "Surimi", inside: "Aguacate, camarón y queso crema" },
  { name: "Express Roll Especial", price: 125, category: "Combinados", outside: "Surimi", inside: "Aguacate, camarón, salmón ahumado y queso crema" },
  { name: "Miles Roll", price: 125, category: "Combinados", outside: "Queso crema", inside: "Surimi, camarón, aguacate y pepino" },
  { name: "Bomba Roll", price: 125, category: "Combinados", outside: "Queso crema y masago", inside: "Camarón, aguacate, pepino y salmón ahumado" },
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
  { name: "KFC", price: 125, category: "Empanizados", outside: "Empanizado y salsa chipotle", inside: "Pollo, queso manchego y aguacate" },
  { name: "Dulcecito Roll", price: 125, category: "Empanizados", outside: "Empanizado, salsa de anguila y coco", inside: "Zanahoria dulce, queso crema y aguacate" },
  { name: "Tuna Roll", price: 125, category: "Empanizados", outside: "Empanizado y tampico", inside: "Queso crema, atún empanizado y aguacate" },
  { name: "Surimi Roll", price: 125, category: "Empanizados", outside: "Empanizado y tampico", inside: "Queso crema, surimi empanizado y aguacate" },
  { name: "Mexican Chicken Roll", price: 125, category: "Empanizados", outside: "Empanizado y salsa chipotle", inside: "Pollo, queso manchego y aguacate" }
];

const ROLL_CATEGORIES = [
  "Todas", "Camarón", "Surimi", "Vegetales", "Frutas",
  "Combinados", "Res o Pollo", "Salmón o Atún", "Empanizados"
];

const COCA_FAMILY_FLAVORS = [
  "Coca Sin Azúcar (Zero)",
  "Coca Light",
  "Fanta",
  "Sprite",
  "Mundet",
  "Agua Ciel Mineralizada"
];

const FUZE_TEA_FLAVORS = [
  "Té durazno",
  "Té verde",
  "Té negro"
];

const MENU_CATEGORIES = [
  {
    id: "entradas",
    title: "Entradas",
    items: [
      { name: "Rollito primavera", price: 120, piecePrice: 30, desc: "4 piezas · $30.00 pza" },
      { name: "Kushiagues de Queso Gouda", price: 120, piecePrice: 30, desc: "Brochetas empanizadas de queso gouda · 4 piezas · $30.00 pza" },
      { name: "Kushiagues de camarón con queso crema", price: 152, piecePrice: 38, desc: "Brochetas empanizadas de camarón con queso crema · 4 piezas · $38.00 pza" },
      { name: "Kushiagues de plátano", price: 112, piecePrice: 30, desc: "Brochetas empanizadas de plátano · 4 piezas · $30.00 pza" },
      { name: "Kushiagues de plátano con queso gouda", price: 140, piecePrice: 35, desc: "Brochetas empanizadas de plátano con queso gouda · 4 piezas · $35.00 pza" },
      { name: "Kushiagues de Pollo", price: 140, piecePrice: 35, desc: "Brochetas empanizadas de pollo · 4 piezas · $35.00 pza" },
      { name: "Yakitori de Pollo", price: 50, piecePrice: 50, desc: "Brocheta asada de pollo al estilo japonés · por pieza" },
      { name: "Yakitori de Filete de res", price: 57, piecePrice: 57, desc: "Brocheta asada de filete de res al estilo japonés · por pieza" }
    ]
  },
  {
    id: "niguiris",
    title: "Niguiris",
    items: [
      { name: "Niguiris de cangrejo", price: 54, piecePrice: 54, desc: "Porción de arroz avinagrado coronado con cangrejo · por pieza" },
      { name: "Niguiris de camarón", price: 60, piecePrice: 60, desc: "Porción de arroz avinagrado coronado con camarón · por pieza" },
      { name: "Niguiris de Salmón Ahumado", price: 67, piecePrice: 67, desc: "Porción de arroz avinagrado coronado con salmón ahumado · por pieza" }
    ]
  },
  {
    id: "arroz",
    title: "Arroz",
    items: [
      { name: "Gohan", price: 70, desc: "Arroz al vapor" },
      { name: "Gohan Teriyaki", price: 120, desc: "Arroz al vapor acompañado de pollo bañado en salsa teriyaki y ajonjolí" },
      { name: "Yakimeshi de Verduras", price: 87, desc: "Arroz frito con verduras sazonado con soya" },
      { name: "Yakimeshi de Pollo", price: 104, desc: "Arroz frito con verduras y pollo sazonado con soya" },
      { name: "Yakimeshi de Res", price: 108, desc: "Arroz frito con verduras y res sazonado con soya" },
      { name: "Yakimeshi de Camarón", price: 114, desc: "Arroz frito con verduras y camarón sazonado con soya" },
      { name: "Yakimeshi de Mixto", price: 116, desc: "Arroz frito con verduras sazonado con soya · Pollo y filete" },
      { name: "Yakimeshi Especial", price: 115, desc: "Arroz frito con verduras sazonado con soya · Filete y camarón" },
      { name: "Yakimeshi Super", price: 120, desc: "Arroz frito con verduras sazonado con soya · Pollo, filete y camarón" }
    ]
  },
  {
    id: "teppanyaki",
    title: "Teppanyaki",
    items: [
      { name: "Teppanyaki de verduras", price: 125, desc: "Verduras salteadas al wok, con un toque de salsa de soya" },
      { name: "Teppanyaki de pollo", price: 160, desc: "Verduras y pollo salteados al wok con un toque de salsa de soya" },
      { name: "Teppanyaki de Filete", price: 175, desc: "Verduras y filete de res salteados al wok con un toque de salsa de soya" },
      { name: "Teppanyaki de Camarón", price: 195, desc: "Verduras y camarón salteados al wok con un toque de salsa de soya" },
      { name: "Teppanyaki Mixto", price: 175, desc: "Verduras salteadas al wok con salsa de soya · Pollo y filete" },
      { name: "Teppanyaki Especial", price: 200, desc: "Verduras salteadas al wok con salsa de soya · Pollo, filete y camarón" }
    ]
  },
  {
    id: "especialidades",
    title: "Especialidades",
    note: "Todas nuestras especialidades son preparadas al momento; el tiempo de espera puede variar de 20 a 30 min.",
    items: [
      { name: "Pechuga Express", price: 240, desc: "Rollo de pechuga de pollo empanizado relleno de queso manchego, salsa tampico y brócoli, guarnición de yakimeshi y ensalada express · 680g" },
      { name: "1/2 Pechuga Express", price: 150, desc: "Media porción de Pechuga Express (rollo de pechuga de pollo empanizado relleno de queso manchego, salsa tampico y brócoli, con guarnición) · 340g" },
      {
        name: "Camarones Empanizados (Orden completa · 10 pzs)",
        price: 180,
        desc: "Orden completa de 10 pzs de camarones empanizados con guarnición de yakimeshi y ensalada express"
      },
      {
        name: "1/2 orden de Camarones Empanizados (5 pzs)",
        price: 132,
        desc: "Media orden de 5 pzs de camarones empanizados con guarnición de yakimeshi y ensalada express"
      },
      { name: "Tay Kay", price: 190, desc: "Arroz salteado con verduras, con un toque de soya preparada, sazonada con jengibre, acompañado de filete de res, pollo y camarón · 780g" }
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
      { name: "Charola 3-A", price: 295, desc: "Yakimeshi, Media pechuga (con guarnicion de ensalada), Rollos clásicos de su elección" },
      { name: "Charola 3-B", price: 295, desc: "Yakimeshi, Media pechuga (con guarnicion de ensalada), Kushiagues de camarón (4 pzas.)" },
      { name: "Charola 4-A", price: 295, desc: "Kushiagues de queso (4 pzas.), Media orden de camarones empanizados (5 pzas. acompañados de arroz y ensalada), Rollos clásicos de su elección" },
      { name: "Charola 4-B", price: 295, desc: "Kushiagues de queso (4 pzas.), Media orden de camarones empanizados (5 pzas. acompañados de arroz y ensalada), Kushiagues de camarón (4 pzas.)" },
      { name: "Charola 5-A", price: 295, desc: "Apanadito Roll, Yakimeshi, Rollos clásicos de su elección" },
      { name: "Charola 5-B", price: 295, desc: "Apanadito Roll, Yakimeshi, Kushiagues de camarón (4 pzas.)" },
      { name: "Charola Fiestera", price: 425, desc: "California Especial, Filadelfia Roll, Chilly Roll, Express Roll, Plátano Roll" }
    ]
  },
  {
    id: "postres",
    title: "Postres",
    items: [
      { name: "Helado", price: 45, desc: "Cubierto de mermelada de fresa, chocolate, cajeta o leche condensada" }
    ]
  },
  {
    id: "bebidas",
    title: "Bebidas",
    note: "Todo en lata 355ml familia Coca-Cola, excepto Agua 600ml y Fuze Tea.",
    items: [
      {
        name: "Refresco Lata 355ml (Familia Coca-Cola)",
        price: 39,
        flavors: COCA_FAMILY_FLAVORS,
        flavorLabel: "Elige el sabor (355ml):",
        desc: "Lata 355ml familia Coca-Cola · Elige tu sabor"
      },
      {
        name: "Fuze Tea",
        price: 39,
        flavors: FUZE_TEA_FLAVORS,
        flavorLabel: "Elige el sabor:",
        desc: "Té listo para beber · Elige tu sabor"
      },
      {
        name: "Agua 600ml",
        price: 25,
        desc: "Botella de agua 600ml"
      },
      {
        name: "Café americano",
        price: 30,
        desc: "Café americano caliente recién preparado"
      }
    ]
  },
  {
    id: "extras",
    title: "Extras",
    items: [
      { name: "Kushiague", price: 20, piecePrice: 20, desc: "Extra · por pieza" },
      { name: "Soya", price: 20, piecePrice: 20, desc: "Extra · por pieza" },
      { name: "Anguila", price: 20, piecePrice: 20, desc: "Extra · por pieza" },
      { name: "Chipotle", price: 20, piecePrice: 20, desc: "Extra · por pieza" },
      { name: "Chiles toreados", price: 20, piecePrice: 20, desc: "Extra · por pieza" },
      { name: "Salsa Tampico", price: 20, piecePrice: 20, desc: "Extra · por pieza" },
      { name: "Jengibre", price: 20, piecePrice: 20, desc: "Extra · por pieza" },
      { name: "Wasabi", price: 20, piecePrice: 20, desc: "Extra · por pieza" }
    ]
  }
];

// ==========================================
// FUNCIÓN DE APLICACIÓN INTEGRADA PWA
// ==========================================
let deferredPwaPrompt = null;
let pwaRegistration = null;

function showPwaToast(msg) {
  const toast = document.getElementById("pwaToast");
  if (!toast) return;
  toast.textContent = msg;
  toast.style.display = "block";
  clearTimeout(showPwaToast._timer);
  showPwaToast._timer = setTimeout(() => {
    toast.style.display = "none";
  }, 3600);
}

function isRunningStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

function togglePwaPanel(forceState) {
  const panel = document.getElementById("pwaPanel");
  if (!panel) return;
  const nextOpen = typeof forceState === "boolean" ? forceState : panel.style.display === "none";
  panel.style.display = nextOpen ? "block" : "none";
  refreshPwaStatusUI();
}

function refreshPwaStatusUI() {
  const standalone = isRunningStandalone();
  const online = navigator.onLine;
  const modeEl = document.getElementById("pwaDisplayMode");
  const netEl = document.getElementById("pwaNetworkStatus");
  const swEl = document.getElementById("pwaSwStatus");
  const titleEl = document.getElementById("pwaStatusTitle");
  const descEl = document.getElementById("pwaStatusDesc");
  const dotEl = document.getElementById("pwaStatusDot");
  const installBtn = document.getElementById("installPwaBtn");
  const headerInstallBtn = document.getElementById("headerInstallBtn");
  const hintEl = document.getElementById("pwaInstallHint");

  if (modeEl) modeEl.textContent = standalone ? "App Instalada (Standalone)" : "Navegador Web";
  if (netEl) netEl.textContent = online ? "En línea" : "Sin conexión (Modo Offline)";
  if (swEl) {
    if (!("serviceWorker" in navigator)) {
      swEl.textContent = "No soportado";
    } else if (pwaRegistration && pwaRegistration.active) {
      swEl.textContent = "Activo y listo";
    } else {
      swEl.textContent = "Registrado";
    }
  }

  if (dotEl) {
    dotEl.classList.toggle("offline", !online);
  }

  if (titleEl && descEl) {
    if (standalone) {
      titleEl.textContent = "Groshi Express App Activa";
      descEl.textContent = online
        ? "Estás usando la aplicación integrada instalada en tu dispositivo."
        : "Modo sin conexión activo: puedes consultar el menú y preparar tu orden.";
    } else {
      titleEl.textContent = "Aplicación Integrada PWA";
      descEl.textContent = "Instala Groshi Express en tu pantalla de inicio para abrirla como app nativa.";
    }
  }

  const canPromptInstall = Boolean(deferredPwaPrompt) && !standalone;
  if (installBtn) {
    installBtn.style.display = standalone ? "none" : "inline-block";
    installBtn.textContent = deferredPwaPrompt ? "📲 Instalar Aplicación" : "📲 Cómo Instalar App";
  }
  if (headerInstallBtn) {
    headerInstallBtn.style.display = canPromptInstall ? "inline-block" : "none";
  }

  if (hintEl) {
    if (standalone) {
      hintEl.textContent = "✅ La aplicación ya está instalada en tu dispositivo.";
    } else if (deferredPwaPrompt) {
      hintEl.textContent = "Listo para instalar: presiona "Instalar Aplicación" para agregar Groshi Express a tu dispositivo.";
    } else if (isIosDevice()) {
      hintEl.textContent = "En iPhone/iPad: toca Compartir (⬆️) en Safari y elige "Agregar a inicio".";
    } else {
      hintEl.textContent = "Puedes instalar desde este botón o desde el menú de tu navegador ("Instalar aplicación" / "Agregar a pantalla principal").";
    }
  }
}

async function triggerPwaInstall() {
  if (isRunningStandalone()) {
    showPwaToast("✅ Groshi Express ya está instalada como aplicación.");
    refreshPwaStatusUI();
    return;
  }

  if (deferredPwaPrompt) {
    deferredPwaPrompt.prompt();
    const choiceResult = await deferredPwaPrompt.userChoice;
    if (choiceResult && choiceResult.outcome === "accepted") {
      showPwaToast("🎉 Instalando Groshi Express...");
    } else {
      showPwaToast("Instalación pospuesta.");
    }
    deferredPwaPrompt = null;
    refreshPwaStatusUI();
  } else {
    togglePwaPanel(true);
    if (isIosDevice()) {
      showPwaToast("En Safari: Compartir → Agregar a inicio.");
    } else {
      showPwaToast("Revisa el panel PWA o el menú del navegador para instalar.");
    }
  }
}

async function updatePwaApp() {
  if (!("serviceWorker" in navigator)) {
    showPwaToast("Este navegador no soporta Service Worker.");
    return;
  }
  try {
    const reg = pwaRegistration || await navigator.serviceWorker.getRegistration();
    if (reg) {
      await reg.update();
      showPwaToast("🔄 Buscando actualizaciones de la aplicación PWA...");
    } else {
      window.location.reload();
    }
  } catch (e) {
    window.location.reload();
  }
}

async function clearPwaCache() {
  if (!("caches" in window)) {
    showPwaToast("No hay caché de navegador disponible.");
    return;
  }
  try {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    showPwaToast("🧹 Caché PWA limpiada. Recargando...");
    setTimeout(() => window.location.reload(), 600);
  } catch (e) {
    showPwaToast("No se pudo limpiar la caché.");
  }
}

function initPwaApp() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPwaPrompt = e;
    refreshPwaStatusUI();
  });

  window.addEventListener("appinstalled", () => {
    deferredPwaPrompt = null;
    showPwaToast("🎉 ¡Groshi Express instalada en tu dispositivo!");
    refreshPwaStatusUI();
  });

  window.addEventListener("online", () => {
    refreshPwaStatusUI();
    showPwaToast("🌐 Conexión restablecida.");
  });

  window.addEventListener("offline", () => {
    refreshPwaStatusUI();
    showPwaToast("📴 Sin conexión: el menú sigue disponible en modo PWA.");
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js")
        .then((reg) => {
          pwaRegistration = reg;
          refreshPwaStatusUI();
        })
        .catch((err) => {
          console.error("Error al registrar Service Worker:", err);
          refreshPwaStatusUI();
        });
    });
  }

  refreshPwaStatusUI();
}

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
// options.allowBuy: true en Menú y Promociones; false en Buffet
// ==========================================
function setupRollsWidget(pillsContainerId, listContainerId, options = { allowBuy: true }) {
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

        const actionHTML = options.allowBuy
          ? `
            <div class="item-actions">
              <span class="item-price">$${roll.price}</span>
              <button type="button" class="btn-add" onclick="addToCart('${roll.name.replace(/'/g, "\'")}', ${roll.price}, 'Rollo · ${roll.category}', 1, 'ala-carta')">+ Agregar</button>
            </div>
          `
          : "";

        card.innerHTML = `
          <div class="item-info">
            <div class="item-title">${roll.name}</div>
            <div class="item-meta">
              <span class="roll-outside">Fuera:</span> ${roll.outside}<br/>
              <span class="roll-inside">Dentro:</span> ${roll.inside}
            </div>
          </div>
          ${actionHTML}
        `;
        listContainer.appendChild(card);
      });
    });
  }

  renderPills();
  renderRolls();
}

// ==========================================
// PEDIR POR PIEZA EN EL MENÚ
// ==========================================
const pieceSelections = {};

function getPieceControlId(catId, itemIdx) {
  return `${catId}__${itemIdx}`;
}

function adjustPieceQty(key, delta, piecePrice) {
  const current = pieceSelections[key] || 1;
  const next = Math.max(1, current + delta);
  pieceSelections[key] = next;

  const valEl = document.getElementById(`piece-val-${key}`);
  const subEl = document.getElementById(`piece-sub-${key}`);
  if (valEl) valEl.textContent = next;
  if (subEl && typeof piecePrice === "number") {
    subEl.textContent = `Subtotal: $${(next * piecePrice).toFixed(2)}`;
  }
}

function addPiecesToCart(key, name, piecePrice, categoryTitle) {
  const qty = pieceSelections[key] || 1;
  addToCart(name, piecePrice, `${categoryTitle} · Por pieza ($${piecePrice.toFixed(2)} c/u)`, qty, "ala-carta");
}

// ==========================================
// AGREGAR BEBIDA CON SABOR ELEGIDO
// ==========================================
function addDrinkWithFlavorToCart(selectId, baseName, price, categoryTitle) {
  const sel = document.getElementById(selectId);
  const flavor = sel ? sel.value : "";
  const fullName = flavor ? `${baseName} — ${flavor}` : baseName;
  addToCart(fullName, price, `${categoryTitle}${flavor ? ` · Sabor: ${flavor}` : ""}`, 1, "ala-carta");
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
      cat.items.forEach((item, idx) => {
        const safeName = item.name.replace(/'/g, "\'");
        const key = getPieceControlId(cat.id, idx);
        const hasPiecePrice = typeof item.piecePrice === "number";
        const initialPieces = pieceSelections[key] || 1;
        const hasFlavors = Array.isArray(item.flavors) && item.flavors.length > 0;
        const flavorSelectId = `flavor-select-${cat.id}-${idx}`;

        let flavorHTML = "";
        if (hasFlavors) {
          const optionsHTML = item.flavors
            .map(flv => `<option value="${flv.replace(/"/g, "&quot;")}">${flv}</option>`)
            .join("");
          flavorHTML = `
            <div class="drink-flavor-row">
              <label for="${flavorSelectId}">${item.flavorLabel || "Elige el sabor:"}</label>
              <select id="${flavorSelectId}" class="styled-select">${optionsHTML}</select>
            </div>
          `;
        }

        let pieceHTML = "";
        if (hasPiecePrice) {
          pieceHTML = `
            <div class="piece-controls">
              <span class="piece-label">Ordenar por pieza ($${item.piecePrice.toFixed(2)} c/u):</span>
              <div class="piece-qty-box">
                <button type="button" class="piece-btn" onclick="adjustPieceQty('${key}', -1, ${item.piecePrice})">-</button>
                <span class="piece-val" id="piece-val-${key}">${initialPieces}</span>
                <button type="button" class="piece-btn" onclick="adjustPieceQty('${key}', 1, ${item.piecePrice})">+</button>
              </div>
              <span class="piece-subtotal" id="piece-sub-${key}">Subtotal: $${(initialPieces * item.piecePrice).toFixed(2)}</span>
              <button type="button" class="btn-add" onclick="addPiecesToCart('${key}', '${safeName}', ${item.piecePrice}, '${cat.title}')">+ Agregar piezas</button>
            </div>
          `;
        }

        const addBtnHTML = hasFlavors
          ? `<button type="button" class="btn-add" onclick="addDrinkWithFlavorToCart('${flavorSelectId}', '${safeName}', ${item.price}, '${cat.title}')">+ Agregar</button>`
          : `<button type="button" class="btn-add" onclick="addToCart('${safeName}', ${item.price}, '${cat.title}', 1, 'ala-carta')">+ Agregar</button>`;

        bodyHTML += `
          <div class="item-card">
            <div class="item-info">
              <div class="item-title">${item.name}</div>
              ${item.desc ? `<div class="item-meta">${item.desc}</div>` : ""}
              ${flavorHTML}
              ${pieceHTML}
            </div>
            <div class="item-actions">
              <span class="item-price">$${item.price.toFixed(2)}</span>
              ${addBtnHTML}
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
      setupRollsWidget("menu-rolls-pills", "menu-rolls-list", { allowBuy: true });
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

function hasAlaCartaItems() {
  return cart.some(item => item.source === "ala-carta");
}

function syncAlaCartaNoteVisibility() {
  const noteBox = document.getElementById("alaCartaNoteBox");
  const noteInput = document.getElementById("orderNotes");
  if (!noteBox) return;
  const showNote = hasAlaCartaItems();
  noteBox.style.display = showNote ? "flex" : "none";
  if (!showNote && noteInput) {
    noteInput.value = "";
  }
}

function saveCart() {
  localStorage.setItem("groshi_cart", JSON.stringify(cart));
  syncAlaCartaNoteVisibility();
  renderCart();
}

function addToCart(name, price, detail = "", qtyToAdd = 1, source = "ala-carta") {
  const existing = cart.find(item => item.name === name && item.detail === detail && item.source === source);
  if (existing) {
    existing.qty += qtyToAdd;
  } else {
    cart.push({ name, price, detail, qty: qtyToAdd, source });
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
  clearCheckoutError();
  saveCart();
}

function toggleCart(open) {
  syncAlaCartaNoteVisibility();
  updateDeliveryReminder();
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("cartOverlay").classList.toggle("open", open);
}

function showCheckoutError(msg, focusEl) {
  const errBox = document.getElementById("checkoutError");
  if (errBox) {
    errBox.textContent = `⚠️ ${msg}`;
    errBox.style.display = "block";
  }
  if (focusEl) {
    focusEl.classList.add("input-error");
    focusEl.focus();
  }
}

function clearCheckoutError() {
  const errBox = document.getElementById("checkoutError");
  if (errBox) {
    errBox.style.display = "none";
    errBox.textContent = "";
  }
  const nameInput = document.getElementById("customerName");
  const addrInput = document.getElementById("customerAddress");
  if (nameInput) nameInput.classList.remove("input-error");
  if (addrInput) addrInput.classList.remove("input-error");
}

function updateDeliveryReminder() {
  const delivery = document.getElementById("deliveryType").value;
  const name = document.getElementById("customerName").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const reminderBox = document.getElementById("deliveryReminderBox");
  if (!reminderBox) return;

  const shouldShow = delivery === "Servicio a domicilio" && name.length > 0 && address.length > 0;
  reminderBox.style.display = shouldShow ? "block" : "none";
}

function toggleAddressField() {
  const type = document.getElementById("deliveryType").value;
  const addrInput = document.getElementById("customerAddress");
  addrInput.style.display = type === "Servicio a domicilio" ? "block" : "none";
  if (type !== "Servicio a domicilio") {
    addrInput.classList.remove("input-error");
  }
  clearCheckoutError();
  updateDeliveryReminder();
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
  clearCheckoutError();

  if (cart.length === 0) {
    showCheckoutError("Tu carrito está vacío. Agrega al menos un platillo antes de enviar tu orden.");
    return;
  }

  const nameInput = document.getElementById("customerName");
  const addrInput = document.getElementById("customerAddress");
  const name = nameInput.value.trim();
  const delivery = document.getElementById("deliveryType").value;
  const address = addrInput.value.trim();
  const allowNote = hasAlaCartaItems();
  const notes = allowNote ? document.getElementById("orderNotes").value.trim() : "";

  if (!name) {
    showCheckoutError("Error: Por favor escribe tu nombre para poder continuar con tu orden.", nameInput);
    return;
  }

  if (delivery === "Servicio a domicilio" && !address) {
    showCheckoutError("Error: Por favor completa tu dirección de entrega a domicilio para poder avanzar.", addrInput);
    return;
  }

  let total = 0;
  let message = `🍣 *NUEVO PEDIDO — GROSHI EXPRESS*
`;
  message += `👤 *Cliente:* ${name}
`;
  message += `🛵 *Entrega:* ${delivery}
`;
  if (delivery === "Servicio a domicilio") {
    message += `📍 *Dirección:* ${address}
`;
  }
  message += `
*Detalle del pedido:*
`;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    const unitLabel = item.detail && item.detail.includes("Por pieza") ? " pza(s)" : "x";
    const isPromo2x170 = item.name === "Promo Rollos 2×$170" && item.detail;
    const extraInfo = isPromo2x170 ? ` (${item.detail})` : "";
    message += unitLabel === "x"
      ? `• ${item.qty}x ${item.name}${extraInfo} ($${subtotal.toFixed(2)})
`
      : `• ${item.qty} pza(s) ${item.name}${extraInfo} ($${subtotal.toFixed(2)})
`;
  });

  message += `
💰 *Total estimado (sin envío):* $${total.toFixed(2)}`;
  if (notes) {
    message += `
📝 *Notas (a la carta):* ${notes}`;
  }
  if (delivery === "Servicio a domicilio") {
    message += `

📌 *Nota de envío:* Enseguida envío mi ubicación actual para calcular el kilometraje y costo de envío (sujeto a cargo extra en caso de lluvia).`;
  }

  const phone = "5214425833586";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ==========================================
// PROMOCIONES: PAQUETE MIX Y MODAL 2x170
// ==========================================
function populateMixPackageRolls() {
  const sel = document.getElementById("paqueteMixRoll");
  if (!sel) return;
  sel.innerHTML = ROLLS_DATA
    .map(r => `<option value="${r.name.replace(/"/g, "&quot;")}">${r.name} (${r.category})</option>`)
    .join("");
}

function addPaqueteMixToCart() {
  const sel = document.getElementById("paqueteMixRoll");
  const chosenRoll = sel ? sel.value : "Rollo a elegir";
  addToCart(
    `Paquete Mix (${chosenRoll})`,
    204,
    `Rollo: ${chosenRoll} (10 pzas.), 2 kushiagues queso, 2 plátano, 2 rollos primavera, yakimeshi, guiso y agua 500ml`,
    1,
    "promo"
  );
  toggleCart(true);
}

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
  addToCart("Promo Rollos 2×$170", 170, `${r1} + ${r2}`, 1, "promo");
  closePromoModal();
  toggleCart(true);
}

// ==========================================
// INICIALIZACIÓN
// ==========================================
initPwaApp();

document.addEventListener("DOMContentLoaded", () => {
  setupRollsWidget("buffet-pills", "buffet-rolls-container", { allowBuy: false });
  setupRollsWidget("promo-pills", "promo-rolls-container", { allowBuy: true });
  renderMenuAccordions();
  populateMixPackageRolls();
  syncAlaCartaNoteVisibility();
  updateDeliveryReminder();
  renderCart();
  refreshPwaStatusUI();
});
