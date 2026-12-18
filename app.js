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
  "Todas", "ROLLO DEL MES", "Camarón", "Surimi", "Vegetales", "Frutas",
  "Combinados", "Res o Pollo", "Salmón o Atún", "Empanizados"
];

// Configura aquí el Rollo del Mes para el Buffet (cámbialo cada mes fácilmente)
const BUFFET_ROLL_OF_THE_MONTH = [
  {
    name: "Christmas Roll",
    price: 125,
    category: "ROLLO DEL MES",
    outside: "Zanahoria, Mango, Salsa Kushiague y Ajonjoli",
    inside: "Atún Ahumados, Aguacate, Pepino y Q. Crema"
  }
];

const COCA_FAMILY_FLAVORS = [
  "Coca Sin Azúcar (Zero)",
  "Coca Light",
  "Fanta",
  "Sprite",
  "Mundet",
  "Delaware Punch"
];

const FUZE_TEA_FLAVORS = [
  "Té durazno",
  "Té verde",
  "Té negro"
];

const EXTRAS_ITEMS = [
  { name: "Aguacate", price: 30 },
  { name: "Camarón", price: 40 },
  { name: "Chiles Toreados", price: 20 },
  { name: "Jengibre", price: 20 },
  { name: "Wasabi", price: 20 },
  { name: "Salsa Kushiague", price: 20 },
  { name: "Pollo", price: 40 },
  { name: "Queso Crema", price: 35 },
  { name: "Queso Gouda", price: 35 },
  { name: "Res", price: 30 },
  { name: "Salmón Ahumado", price: 45 },
  { name: "Salsa Anguila", price: 20 },
  { name: "Salsa Chipotle", price: 20 },
  { name: "Salsa Tampico", price: 20 }
];

const MENU_CATEGORIES = [
  {
    id: "entradas",
    title: "Entradas",
    items: [
      { name: "Rollito primavera", price: 120, piecePrice: 30, packQty: 4, desc: "4 piezas · $30.00 pza" },
      { name: "Kushiagues de Queso Gouda", price: 120, piecePrice: 30, packQty: 4, desc: "Brochetas empanizadas de queso gouda · 4 piezas · $30.00 pza" },
      { name: "Kushiagues de camarón con queso crema", price: 152, piecePrice: 38, packQty: 4, desc: "Brochetas empanizadas de camarón con queso crema · 4 piezas · $38.00 pza" },
      { name: "Kushiagues de plátano", price: 112, piecePrice: 30, packQty: 4, desc: "Brochetas empanizadas de plátano · 4 piezas · $30.00 pza" },
      { name: "Kushiagues de plátano con queso gouda", price: 140, piecePrice: 35, packQty: 4, desc: "Brochetas empanizadas de plátano con queso gouda · 4 piezas · $35.00 pza" },
      { name: "Kushiagues de Pollo", price: 140, piecePrice: 35, packQty: 4, desc: "Brochetas empanizadas de pollo · 4 piezas · $35.00 pza" },
      { name: "Yakitori de Pollo", price: 50, piecePrice: 50, packQty: 1, desc: "Brocheta asada de pollo al estilo japonés · por pieza" },
      { name: "Yakitori de Filete de res", price: 57, piecePrice: 57, packQty: 1, desc: "Brocheta asada de filete de res al estilo japonés · por pieza" }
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
    note: "Charolas para tus eventos · Elige tus variedades y se envían con su complemento exacto por WhatsApp",
    isPaquetesCharolasCategory: true,
    items: [
      {
        name: "Paquete 1",
        price: 3300,
        varietiesCount: 5,
        rollsPerVariety: 2,
        totalRolls: 10,
        selectorLabel: "Elige 5 rollos (se entienden 2× de cada uno = 10 rollos / 100 pzs):",
        complementText: "10 órdenes de yakimeshi de verduras y pollo, 20 piezas kushiague de queso",
        desc: "Aprox. 20–25 personas · 200 piezas de sushi (20 rollos: 2 de cada una de las 10 variedades a elegir), 10 órdenes de yakimeshi de verduras y pollo, 20 piezas kushiague de queso"
      },
      {
        name: "Paquete 2",
        price: 1600,
        varietiesCount: 5,
        rollsPerVariety: 2,
        totalRolls: 10,
        selectorLabel: "Elige 5 rollos (se entienden 2× de cada uno = 10 rollos / 100 pzs):",
        complementText: "5 órdenes de yakimeshi de verduras y pollo, 10 piezas kushiague de queso",
        desc: "100 piezas de sushi (10 rollos: 2 de cada una de las 5 variedades a elegir), 5 órdenes de yakimeshi de verduras y pollo, 10 piezas kushiague de queso"
      }
    ]
  },
  {
    id: "charolas",
    title: "Charolas",
    note: "Combos para compartir · todos los rollos de la carta están incluidos para elegir",
    isCharolasCategory: true,
    items: [
      {
        name: "Charola Fiestera",
        price: 425,
        featured: true,
        badgeText: "⭐ Destacada · Principal",
        desc: "California Especial, Filadelfia Roll, Chilly Roll, Express Roll, Plátano Roll"
      },
      {
        name: "Charola Especial",
        price: 510,
        featured: true,
        badgeText: "🔥 Especial · 6 rollos a elegir",
        choiceCount: 6,
        choiceLabel: "Elige tus 6 rollos (todos los de la carta incluidos):",
        desc: "6 rollos de sushi a tu elección de toda nuestra carta"
      },
      {
        name: "Charola 1-A",
        price: 265,
        choiceCount: 1,
        choiceLabel: "Elige tu rollo (todos los de la carta incluidos):",
        desc: "Kushiagues de queso (4 pzas.), Yakimeshi, Rollos a su elección"
      },
      {
        name: "Charola 1-B",
        price: 265,
        desc: "Kushiagues de queso (4 pzas.), Yakimeshi, Kushiagues de camarón (4 pzas.)"
      },
      {
        name: "Charola 2-A",
        price: 275,
        choiceCount: 1,
        choiceLabel: "Elige tu rollo (todos los de la carta incluidos):",
        desc: "California Roll, Filadelfia Especial, Rollos a su elección"
      },
      {
        name: "Charola 2-B",
        price: 275,
        desc: "California Roll, Filadelfia Especial, Kushiagues de camarón (4 pzas.)"
      },
      {
        name: "Charola 3-A",
        price: 295,
        choiceCount: 1,
        choiceLabel: "Elige tu rollo (todos los de la carta incluidos):",
        desc: "Yakimeshi, Media pechuga (con guarnicion de ensalada), Rollos a su elección"
      },
      {
        name: "Charola 3-B",
        price: 295,
        desc: "Yakimeshi, Media pechuga (con guarnicion de ensalada), Kushiagues de camarón (4 pzas.)"
      },
      {
        name: "Charola 4-A",
        price: 295,
        choiceCount: 1,
        choiceLabel: "Elige tu rollo (todos los de la carta incluidos):",
        desc: "Kushiagues de queso (4 pzas.), Media orden de camarones empanizados (5 pzas. acompañados de arroz y ensalada), Rollos a su elección"
      },
      {
        name: "Charola 4-B",
        price: 295,
        desc: "Kushiagues de queso (4 pzas.), Media orden de camarones empanizados (5 pzas. acompañados de arroz y ensalada), Kushiagues de camarón (4 pzas.)"
      },
      {
        name: "Charola 5-A",
        price: 295,
        choiceCount: 1,
        choiceLabel: "Elige tu rollo (todos los de la carta incluidos):",
        desc: "Apanadito Roll, Yakimeshi, Rollos a su elección"
      },
      {
        name: "Charola 5-B",
        price: 295,
        desc: "Apanadito Roll, Yakimeshi, Kushiagues de camarón (4 pzas.)"
      }
    ]
  },
  {
    id: "postres",
    title: "Postres",
    note: "Los postres son únicamente para consumo en restaurante (no disponibles para agregar al carrito).",
    items: []
  },
  {
    id: "bebidas",
    title: "Bebidas",
    note: "Refrescos en lata 355ml familia Coca-Cola, además de Fuze Tea, Ciel Mineralizada y Agua 600ml.",
    items: [
      {
        name: "Refresco Lata 355ml (Familia Coca-Cola)",
        price: 39,
        flavors: COCA_FAMILY_FLAVORS,
        flavorLabel: "Elige el sabor (355ml):",
        desc: "Lata 355ml familia Coca-Cola · Elige tu sabor"
      },
      {
        name: "Ciel Mineralizada",
        price: 39,
        desc: "Agua mineralizada · 355ml"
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
      }
    ]
  }
];

// ==========================================
// NAVEGACIÓN ENTRE SECCIONES
// ==========================================

// ==========================================
// NAVEGACIÓN CON HISTORIAL INTERNO (BOTÓN ATRÁS)
// ==========================================
let sectionHistoryStack = ["home"];
let isHandlingPopState = false;
let currentModalOverlayId = null;
let isCartOverlayOpen = false;

function getCurrentSectionId() {
  const activeView = document.querySelector(".view.active");
  if (!activeView || !activeView.id) return "home";
  return activeView.id.replace("view-", "");
}

function getTopOpenModalId() {
  const modalIds = ["extrasUpsellModal", "rollCustomModal", "promoModal", "guideModal"];
  for (const id of modalIds) {
    const el = document.getElementById(id);
    if (el && el.classList.contains("open")) {
      return id;
    }
  }
  return null;
}

function pushNavState(payload) {
  if (isHandlingPopState) return;
  try {
    const urlHash = payload.type === "section" ? `#${payload.section}` : window.location.hash;
    history.pushState(payload, "", urlHash || undefined);
  } catch (_) {
    // Ignorar si el entorno restringe pushState
  }
}

function closeTopOverlayLocally(skipHistoryPop = false) {
  const openModal = getTopOpenModalId();
  if (openModal) {
    document.getElementById(openModal).classList.remove("open");
    currentModalOverlayId = getTopOpenModalId();
    if (!skipHistoryPop && history.state && history.state.type === "modal") {
      history.back();
    }
    return true;
  }

  const drawer = document.getElementById("cartDrawer");
  if (drawer && drawer.classList.contains("open")) {
    drawer.classList.remove("open");
    document.getElementById("cartOverlay").classList.remove("open");
    isCartOverlayOpen = false;
    if (!skipHistoryPop && history.state && history.state.type === "cart") {
      history.back();
    }
    return true;
  }

  return false;
}

function handleBackAction() {
  if (closeTopOverlayLocally(false)) {
    return;
  }
  if (sectionHistoryStack.length > 1) {
    sectionHistoryStack.pop();
    const prevSection = sectionHistoryStack[sectionHistoryStack.length - 1] || "home";
    applySectionView(prevSection, true);
    if (history.state && history.state.type === "section") {
      history.back();
    }
    return;
  }
  const currentSec = getCurrentSectionId();
  if (currentSec !== "home") {
    applySectionView("home", true);
  }
}

window.addEventListener("popstate", (event) => {
  isHandlingPopState = true;
  try {
    // Si había un modal o carrito abierto y el usuario presionó Atrás
    if (getTopOpenModalId() || document.getElementById("cartDrawer")?.classList.contains("open")) {
      closeTopOverlayLocally(true);
      isHandlingPopState = false;
      return;
    }

    const state = event.state;
    if (state && state.type === "section" && state.section) {
      if (sectionHistoryStack.length > 1 && sectionHistoryStack[sectionHistoryStack.length - 1] === getCurrentSectionId()) {
        sectionHistoryStack.pop();
      }
      applySectionView(state.section, true);
    } else if (sectionHistoryStack.length > 1) {
      sectionHistoryStack.pop();
      const targetSec = sectionHistoryStack[sectionHistoryStack.length - 1] || "home";
      applySectionView(targetSec, true);
    } else if (getCurrentSectionId() !== "home") {
      applySectionView("home", true);
    }
  } finally {
    setTimeout(() => {
      isHandlingPopState = false;
    }, 30);
  }
});

function applySectionView(sectionId, fromHistory = false) {
  const targetView = document.getElementById(`view-${sectionId}`);
  if (!targetView) return;

  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  targetView.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === sectionId);
  });

  if (!fromHistory) {
    const lastSec = sectionHistoryStack[sectionHistoryStack.length - 1];
    if (lastSec !== sectionId) {
      sectionHistoryStack.push(sectionId);
      pushNavState({ type: "section", section: sectionId });
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchSection(sectionId) {
  applySectionView(sectionId, false);
}

// ==========================================
// RENDERIZADO DE ROLLOS CON FILTRO POR CATEGORÍA
// options.allowBuy: true en Menú y Promociones; false en Buffet
// ==========================================
function getRollChoiceOptions(category) {
  if (category === "Salmón o Atún") {
    return { label: "Elige proteína:", choices: ["Salmón", "Atún"] };
  }
  if (category === "Res o Pollo") {
    return { label: "Elige proteína:", choices: ["Pollo", "Res"] };
  }
  return null;
}

function addRollFromWidget(widgetPrefix, rollIndex, price, category, source = "ala-carta") {
  const roll = typeof rollIndex === "string" && rollIndex.startsWith("month_")
    ? BUFFET_ROLL_OF_THE_MONTH[Number(rollIndex.replace("month_", ""))]
    : ROLLS_DATA[rollIndex];
  if (!roll) return;
  const optConfig = getRollChoiceOptions(category);
  let preselectedProtein = "";
  if (optConfig) {
    const sel = document.getElementById(`roll-choice-${widgetPrefix}-${rollIndex}`);
    preselectedProtein = sel ? sel.value : optConfig.choices[0];
  }
  if (source === "promo") {
    const displayName = preselectedProtein ? `${roll.name} (${preselectedProtein})` : roll.name;
    const isBreaded = category === "Empanizados";
    const toppingNote = isBreaded ? " · Incluye topping aparte sin costo" : "";
    addToCart(displayName, price, `Rollo en promoción · ${category}${toppingNote}`, 1, "promo");
    return;
  }
  openRollCustomModal(rollIndex, preselectedProtein, source);
}

function setupRollsWidget(pillsContainerId, listContainerId, options = { allowBuy: true, source: "ala-carta" }) {
  const widgetSource = options.source || "ala-carta";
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

      const rollsInCat = cat === "ROLLO DEL MES"
        ? BUFFET_ROLL_OF_THE_MONTH.map((r, idx) => ({
            roll: r,
            globalIdx: `month_${idx}`
          }))
        : ROLLS_DATA
            .map((r, globalIdx) => ({ roll: r, globalIdx }))
            .filter(({ roll }) => roll.category === cat);

      const optConfig = options.allowBuy ? getRollChoiceOptions(cat) : null;

      rollsInCat.forEach(({ roll, globalIdx }) => {
        const card = document.createElement("div");
        card.className = "item-card";

        let choiceHTML = "";
        if (optConfig) {
          const selectId = `roll-choice-${listContainerId}-${globalIdx}`;
          const optsHTML = optConfig.choices
            .map(c => `<option value="${c}">${c}</option>`)
            .join("");
          choiceHTML = `
            <div class="roll-option-row">
              <label for="${selectId}">${optConfig.label}</label>
              <select id="${selectId}" class="styled-select roll-option-select">${optsHTML}</select>
            </div>
          `;
        }

        const actionHTML = options.allowBuy
          ? `
            <div class="item-actions">
              <span class="item-price">$${roll.price}</span>
              <button type="button" class="btn-add" onclick="addRollFromWidget('${listContainerId}', ${globalIdx}, ${roll.price}, '${roll.category.replace(/'/g, "\'")}', '${widgetSource}')">+ Agregar</button>
            </div>
          `
          : "";

        card.innerHTML = `
          <div class="item-info">
            <div class="item-title-row"><span class="item-title">${roll.name}</span><span class="in-cart-pill" data-cart-product="${roll.name.replace(/"/g, "&quot;")}" style="display:none;"></span></div>
            <div class="item-meta">
              <span class="roll-outside">Fuera:</span> ${roll.outside}<br/>
              <span class="roll-inside">Dentro:</span> ${roll.inside}
            </div>
            ${choiceHTML}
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

function addExactPiecesToCart(qtyToAdd, name, piecePrice, categoryTitle) {
  const qty = Math.max(1, Number(qtyToAdd) || 1);
  addToCart(name, piecePrice, `${categoryTitle} · Por pieza ($${piecePrice.toFixed(2)} c/u)`, qty, "ala-carta");
}

function addPiecesToCart(key, name, piecePrice, categoryTitle) {
  const qty = pieceSelections[key] || 1;
  addExactPiecesToCart(qty, name, piecePrice, categoryTitle);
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

function getCharolasCategoryItems() {
  const cat = MENU_CATEGORIES.find(c => c.id === "charolas");
  return cat && Array.isArray(cat.items) ? cat.items : [];
}

function syncCharolaSlotProtein(itemIdx, slotIdx) {
  const rollSel = document.getElementById(`charola-roll-${itemIdx}-${slotIdx}`);
  const protBox = document.getElementById(`charola-prot-box-${itemIdx}-${slotIdx}`);
  const protLbl = document.getElementById(`charola-prot-lbl-${itemIdx}-${slotIdx}`);
  const protSel = document.getElementById(`charola-prot-sel-${itemIdx}-${slotIdx}`);
  if (!rollSel || !protBox || !protLbl || !protSel) return;

  const rollObj = findRollByName(rollSel.value);
  const optConfig = rollObj ? getRollChoiceOptions(rollObj.category) : null;
  if (optConfig) {
    protLbl.textContent = `${optConfig.label}`;
    protSel.innerHTML = optConfig.choices.map(c => `<option value="${c}">${c}</option>`).join("");
    protBox.style.display = "flex";
  } else {
    protSel.innerHTML = "";
    protBox.style.display = "none";
  }
}

function initAllCharolaSlots() {
  const charolas = getCharolasCategoryItems();
  charolas.forEach((item, itemIdx) => {
    if (typeof item.choiceCount === "number" && item.choiceCount > 0) {
      for (let s = 0; s < item.choiceCount; s++) {
        syncCharolaSlotProtein(itemIdx, s);
      }
    }
  });
}


function syncPaqueteSlotProtein(itemIdx, slotIdx) {
  const rollSel = document.getElementById(`paquete-roll-${itemIdx}-${slotIdx}`);
  const protBox = document.getElementById(`paquete-prot-box-${itemIdx}-${slotIdx}`);
  const protLbl = document.getElementById(`paquete-prot-lbl-${itemIdx}-${slotIdx}`);
  const protSel = document.getElementById(`paquete-prot-sel-${itemIdx}-${slotIdx}`);
  if (!rollSel || !protBox || !protLbl || !protSel) return;

  const rollObj = findRollByName(rollSel.value);
  const optConfig = rollObj ? getRollChoiceOptions(rollObj.category) : null;
  if (optConfig) {
    protLbl.textContent = `${optConfig.label}`;
    protSel.innerHTML = optConfig.choices.map(c => `<option value="${c}">${c}</option>`).join("");
    protBox.style.display = "flex";
  } else {
    protSel.innerHTML = "";
    protBox.style.display = "none";
  }
}

function initAllPaqueteSlots() {
  const cat = MENU_CATEGORIES.find(c => c.id === "paquetes-charolas");
  const items = cat && Array.isArray(cat.items) ? cat.items : [];
  items.forEach((item, itemIdx) => {
    const count = item.varietiesCount || 0;
    for (let v = 0; v < count; v++) {
      syncPaqueteSlotProtein(itemIdx, v);
    }
    updatePaqueteProteinSummary(itemIdx);
  });
}

function addPaqueteCharolaToCart(itemIdx) {
  const cat = MENU_CATEGORIES.find(c => c.id === "paquetes-charolas");
  const item = cat && cat.items ? cat.items[itemIdx] : null;
  if (!item) return;
  const picked = [];
  for (let v = 0; v < item.varietiesCount; v++) {
    const sel = document.getElementById(`paquete-roll-${itemIdx}-${v}`);
    const protBox = document.getElementById(`paquete-prot-box-${itemIdx}-${v}`);
    const protSel = document.getElementById(`paquete-prot-sel-${itemIdx}-${v}`);
    const rName = sel ? sel.value : "";
    const hasProt = protBox && protBox.style.display !== "none" && protSel && protSel.value;
    const fullName = hasProt ? `${rName} (${protSel.value})` : rName;
    if (fullName) picked.push(`${item.rollsPerVariety}x ${fullName}`);
  }
  const detail = `Paquetes Charolas · Rollos (${item.rollsPerVariety} de cada variedad elegida): ${picked.join(", ")} · Complemento: ${item.complementText}`;
  addToCart(item.name, item.price, detail, 1, "ala-carta");
}

function addCharolaToCart(itemIdx) {
  const charolas = getCharolasCategoryItems();
  const item = charolas[itemIdx];
  if (!item) return;

  const pickedRolls = [];
  const count = item.choiceCount || 0;
  for (let s = 0; s < count; s++) {
    const rollSel = document.getElementById(`charola-roll-${itemIdx}-${s}`);
    const protSel = document.getElementById(`charola-prot-sel-${itemIdx}-${s}`);
    const protBox = document.getElementById(`charola-prot-box-${itemIdx}-${s}`);
    const rName = rollSel ? rollSel.value : "";
    const hasProt = protBox && protBox.style.display !== "none" && protSel && protSel.value;
    pickedRolls.push(hasProt ? `${rName} (${protSel.value})` : rName);
  }

  const detail = pickedRolls.length > 0
    ? `Charolas · Rollos elegidos: ${pickedRolls.join(", ")}`
    : "Charolas";

  addToCart(item.name, item.price, detail, 1, "ala-carta");
}

function renderMenuAccordions() {
  const container = document.getElementById("menu-accordions");
  container.innerHTML = "";

  MENU_CATEGORIES.forEach(cat => {
    const isFirstCat = cat.id === "entradas";
    const acc = document.createElement("div");
    acc.className = isFirstCat ? "accordion-item open" : "accordion-item";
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
          const packQty = typeof item.packQty === "number" && item.packQty > 1 ? item.packQty : 1;
          const packTotal = packQty > 1 ? (typeof item.price === "number" ? item.price : packQty * item.piecePrice) : item.piecePrice;
          const quickButtonsHTML = packQty > 1
            ? `
              <div class="quick-pack-row">
                <span class="piece-label">Atajo rápido:</span>
                <button type="button" class="btn-quick-pack primary-pack" onclick="addExactPiecesToCart(${packQty}, '${safeName}', ${item.piecePrice}, '${cat.title}')">+ Orden (${packQty} pzs) · $${packTotal.toFixed(2)}</button>
                <button type="button" class="btn-quick-pack" onclick="addExactPiecesToCart(1, '${safeName}', ${item.piecePrice}, '${cat.title}')">+ 1 pza · $${item.piecePrice.toFixed(2)}</button>
              </div>
            `
            : `
              <div class="quick-pack-row">
                <span class="piece-label">Atajo rápido:</span>
                <button type="button" class="btn-quick-pack primary-pack" onclick="addExactPiecesToCart(1, '${safeName}', ${item.piecePrice}, '${cat.title}')">+ 1 pza · $${item.piecePrice.toFixed(2)}</button>
              </div>
            `;

          pieceHTML = `
            ${quickButtonsHTML}
            <div class="piece-controls">
              <span class="piece-label">Por pieza ($${item.piecePrice.toFixed(2)} c/u):</span>
              <div class="piece-qty-box">
                <button type="button" class="piece-btn" onclick="adjustPieceQty('${key}', -1, ${item.piecePrice})">-</button>
                <span class="piece-val" id="piece-val-${key}">${initialPieces}</span>
                <button type="button" class="piece-btn" onclick="adjustPieceQty('${key}', 1, ${item.piecePrice})">+</button>
              </div>
              <div class="quick-multi-btns">
                <button type="button" class="btn-multi-qty" onclick="addExactPiecesToCart(2, '${safeName}', ${item.piecePrice}, '${cat.title}')">+2 pzs</button>
                <button type="button" class="btn-multi-qty" onclick="addExactPiecesToCart(3, '${safeName}', ${item.piecePrice}, '${cat.title}')">+3 pzs</button>
              </div>
              <span class="piece-subtotal" id="piece-sub-${key}">Subtotal: $${(initialPieces * item.piecePrice).toFixed(2)}</span>
              <button type="button" class="btn-add" onclick="addPiecesToCart('${key}', '${safeName}', ${item.piecePrice}, '${cat.title}')">+ Agregar piezas</button>
            </div>
          `;
        }

        const hasRollChoices = typeof item.choiceCount === "number" && item.choiceCount > 0;
        const isPaqueteCharola = Boolean(cat.isPaquetesCharolasCategory && item.varietiesCount);
        let charolaChoicesHTML = "";
        if (isPaqueteCharola) {
          const allRollOpts = ROLLS_DATA
            .map(r => `<option value="${r.name.replace(/"/g, "&quot;")}">${r.name} (${r.category})</option>`)
            .join("");
          let pSlots = "";
          for (let v = 0; v < item.varietiesCount; v++) {
            const pSelId = `paquete-roll-${idx}-${v}`;
            const pProtBoxId = `paquete-prot-box-${idx}-${v}`;
            const pProtSelId = `paquete-prot-sel-${idx}-${v}`;
            pSlots += `
              <div class="charola-roll-slot">
                <label for="${pSelId}">Rollo ${v + 1} (2×):</label>
                <select id="${pSelId}" class="styled-select full-select" onchange="syncPaqueteSlotProtein(${idx}, ${v})">${allRollOpts}</select>
                <div id="${pProtBoxId}" class="charola-slot-protein" style="display:none;">
                  <label id="paquete-prot-lbl-${idx}-${v}" for="${pProtSelId}">Proteína:</label>
                  <select id="${pProtSelId}" class="styled-select roll-option-select"></select>
                </div>
              </div>
            `;
          }
          charolaChoicesHTML = `
            <div class="charola-choices-box">
              <div class="charola-choices-title">${item.selectorLabel || `Elige ${item.varietiesCount} rollos (2× de cada uno):`}</div>
              <div class="charola-slots-grid">${pSlots}</div>
            </div>
          `;
        } else if (hasRollChoices) {
          const allRollOpts = ROLLS_DATA
            .map(r => `<option value="${r.name.replace(/"/g, "&quot;")}">${r.name} (${r.category})</option>`)
            .join("");
          let slotsHTML = "";
          for (let s = 0; s < item.choiceCount; s++) {
            const slotSelId = `charola-roll-${idx}-${s}`;
            const slotProtBoxId = `charola-prot-box-${idx}-${s}`;
            const slotProtSelId = `charola-prot-sel-${idx}-${s}`;
            const slotNumLabel = item.choiceCount > 1 ? `Rollo ${s + 1}:` : "Elige el rollo:";
            slotsHTML += `
              <div class="charola-roll-slot">
                <label for="${slotSelId}">${slotNumLabel}</label>
                <select id="${slotSelId}" class="styled-select full-select" onchange="syncCharolaSlotProtein(${idx}, ${s})">${allRollOpts}</select>
                <div id="${slotProtBoxId}" class="charola-slot-protein" style="display:none;">
                  <label id="charola-prot-lbl-${idx}-${s}" for="${slotProtSelId}">Proteína:</label>
                  <select id="${slotProtSelId}" class="styled-select roll-option-select"></select>
                </div>
              </div>
            `;
          }
          charolaChoicesHTML = `
            <div class="charola-choices-box">
              <div class="charola-choices-title">${item.choiceLabel || "Elige tus rollos (todos incluidos):"}</div>
              <div class="charola-slots-grid">${slotsHTML}</div>
            </div>
          `;
        }

        const addBtnHTML = isPaqueteCharola
          ? `<button type="button" class="btn-add" onclick="addPaqueteCharolaToCart(${idx})">+ Agregar</button>`
          : (hasRollChoices
            ? `<button type="button" class="btn-add" onclick="addCharolaToCart(${idx})">+ Agregar</button>`
            : (hasFlavors
              ? `<button type="button" class="btn-add" onclick="addDrinkWithFlavorToCart('${flavorSelectId}', '${safeName}', ${item.price}, '${cat.title}')">+ Agregar</button>`
              : `<button type="button" class="btn-add" onclick="addToCart('${safeName}', ${item.price}, '${cat.title}', 1, 'ala-carta')">+ Agregar</button>`));

        const featuredClass = item.featured ? " item-card-featured" : "";
        const featuredBadgeHTML = item.badgeText
          ? `<span class="charola-featured-badge">${item.badgeText}</span>`
          : "";

        bodyHTML += `
          <div class="item-card${featuredClass}">
            <div class="item-info">
              <div class="item-title-row">
                <span class="item-title">${item.name}</span>
                ${featuredBadgeHTML}
                <span class="in-cart-pill" data-cart-product="${item.name.replace(/"/g, "&quot;")}" style="display:none;"></span>
              </div>
              ${item.desc ? `<div class="item-meta">${item.desc}</div>` : ""}
              ${charolaChoicesHTML}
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
        <span class="arrow">${isFirstCat ? "▲" : "▼"}</span>
      </button>
      <div class="accordion-body">${bodyHTML}</div>
    `;
    container.appendChild(acc);

    if (cat.isRollsCategory) {
      setupRollsWidget("menu-rolls-pills", "menu-rolls-list", { allowBuy: true });
    }
  });
}


function getProductQtyInCart(productName) {
  if (!Array.isArray(cart) || !productName) return 0;
  const target = productName.trim().toLowerCase();
  return cart.reduce((sum, item) => {
    const itemName = (item.name || "").trim().toLowerCase();
    if (
      itemName === target ||
      itemName.startsWith(target + " (") ||
      itemName.startsWith(target + " —")
    ) {
      return sum + (Number(item.qty) || 0);
    }
    return sum;
  }, 0);
}

function updateMenuInCartBadges() {
  document.querySelectorAll("[data-cart-product]").forEach(el => {
    const prodName = el.getAttribute("data-cart-product");
    const qty = getProductQtyInCart(prodName);
    if (qty > 0) {
      el.textContent = `✓ En carrito: ${qty}`;
      el.style.display = "inline-flex";
    } else {
      el.textContent = "";
      el.style.display = "none";
    }
  });
}

function collapseAllAccordions(containerId) {
  const root = document.getElementById(containerId);
  if (!root) return;
  root.querySelectorAll(".accordion-item").forEach(item => {
    item.classList.remove("open");
    const arrow = item.querySelector(".arrow");
    if (arrow) arrow.textContent = "▼";
  });
}

function toggleAccordion(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const willOpen = !el.classList.contains("open");
  const parentList = el.parentElement;
  if (parentList) {
    parentList.querySelectorAll(".accordion-item").forEach(item => {
      if (item !== el) {
        item.classList.remove("open");
        const otherArrow = item.querySelector(".arrow");
        if (otherArrow) otherArrow.textContent = "▼";
      }
    });
  }
  el.classList.toggle("open", willOpen);
  const arrow = el.querySelector(".arrow");
  if (arrow) arrow.textContent = willOpen ? "▲" : "▼";

  if (willOpen) {
    setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 90);
  }
}

function markActionAdded(btn) {
  if (!btn) return;
  if (!btn.dataset.origHtml) {
    btn.dataset.origHtml = btn.innerHTML;
  }
  btn.classList.add("btn-added-check");
  btn.innerHTML = "✓ Agregado";
  if (btn._addedTimer) clearTimeout(btn._addedTimer);
  btn._addedTimer = setTimeout(() => {
    btn.classList.remove("btn-added-check");
    if (btn.dataset.origHtml) {
      btn.innerHTML = btn.dataset.origHtml;
    }
  }, 1600);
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
  toggleAddressField();
  toggleCashChangeField();
  syncAlaCartaNoteVisibility();
  renderCart();
  restoreOrderTrackerIfActive();
  updateEstimatedTimeUI();
}

function addToCart(name, price, detail = "", qtyToAdd = 1, source = "ala-carta", skipUpsellToast = false) {
  const existing = cart.find(item => item.name === name && item.detail === detail && item.source === source);
  if (existing) {
    existing.qty += qtyToAdd;
  } else {
    cart.push({ name, price, detail, qty: qtyToAdd, source });
  }
  saveCart();

  const fab = document.getElementById("cartFab");
  if (fab) {
    fab.style.transform = "scale(1.08)";
    setTimeout(() => (fab.style.transform = "scale(1)"), 180);
  }

  try {
    const evtBtn = (typeof event !== "undefined" && event && event.currentTarget && event.currentTarget.closest)
      ? event.currentTarget.closest("button")
      : ((typeof event !== "undefined" && event && event.target && event.target.closest) ? event.target.closest("button") : null);
    if (evtBtn) markActionAdded(evtBtn);
  } catch (_) {}

  if (!skipUpsellToast && source !== "extra") {
    showUpsellToast(name);
  }
}

function updateQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
}

function promptClearCart() {
  if (cart.length === 0) return;
  const initBtn = document.getElementById("btnClearCartInit");
  const confirmBar = document.getElementById("clearConfirmBar");
  if (initBtn) initBtn.style.display = "none";
  if (confirmBar) confirmBar.style.display = "flex";
}

function cancelClearCart() {
  const initBtn = document.getElementById("btnClearCartInit");
  const confirmBar = document.getElementById("clearConfirmBar");
  if (initBtn) initBtn.style.display = "inline-block";
  if (confirmBar) confirmBar.style.display = "none";
}

function confirmClearCart() {
  cart = [];
  cancelClearCart();
  saveCart();
}

function clearCart() {
  promptClearCart();
}

function toggleCart(open) {
  syncAlaCartaNoteVisibility();
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  const wasOpen = drawer.classList.contains("open");
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("open", open);
  document.body.classList.toggle("cart-drawer-open", Boolean(open));
  if (open && !wasOpen) {
    isCartOverlayOpen = true;
    pushNavState({ type: "cart" });
  } else if (!open && wasOpen) {
    isCartOverlayOpen = false;
  }
}

let pickupTimingMode = "asap"; // "asap" | "scheduled"

function setPickupTimingMode(mode) {
  pickupTimingMode = mode === "scheduled" ? "scheduled" : "asap";
  const btnAsap = document.getElementById("btnTimingAsap");
  const btnSched = document.getElementById("btnTimingScheduled");
  const timeBox = document.getElementById("pickupSpecificTimeBox");
  const timeInp = document.getElementById("pickupSpecificTime");

  if (btnAsap) btnAsap.classList.toggle("active", pickupTimingMode === "asap");
  if (btnSched) btnSched.classList.toggle("active", pickupTimingMode === "scheduled");
  if (timeBox) timeBox.style.display = pickupTimingMode === "scheduled" ? "flex" : "none";
  if (pickupTimingMode === "asap" && timeInp) timeInp.value = "";
  clearOrderValidationError();
  updateEstimatedTimeUI();
}

function hasSpecialtyItemsInCart() {
  const specKeywords = ["pechuga express", "camarones empanizados", "tay kay"];
  return cart.some(item => {
    const n = (item.name || "").toLowerCase();
    const d = (item.detail || "").toLowerCase();
    return d.includes("especialidades") || specKeywords.some(k => n.includes(k));
  });
}

function getEstimatedTimeInfo() {
  const deliveryEl = document.getElementById("deliveryType");
  const isDelivery = deliveryEl && deliveryEl.value === "Servicio a domicilio";
  const hasSpec = hasSpecialtyItemsInCart();

  if (isDelivery) {
    return {
      shortLabel: "⏱️ Entrega estimada: 20–40 min (desde sucursal)",
      msgLine: "20–40 min aprox. (desde sucursal)"
    };
  }
  if (pickupTimingMode === "scheduled") {
    const tVal = document.getElementById("pickupSpecificTime")?.value || "";
    return {
      shortLabel: tVal ? `⏱️ Recoger a las ${tVal} (preparación al momento)` : "⏱️ Recoger a hora específica (preparación al momento)",
      msgLine: tVal ? `Recoger a las ${tVal}` : "Hora específica (por confirmar)"
    };
  }
  if (hasSpec) {
    return {
      shortLabel: "⏱️ Prep. estimada: 20–30 min (especialidades al momento)",
      msgLine: "20–30 min aprox. (especialidades al momento)"
    };
  }
  return {
    shortLabel: "⏱️ Prep. estimada: 15–25 min (al momento)",
    msgLine: "15–25 min aprox. (al momento)"
  };
}

function updateEstimatedTimeUI() {
  const etaBadge = document.getElementById("etaEstimateBadge");
  if (!etaBadge) return;
  const info = getEstimatedTimeInfo();
  etaBadge.textContent = info.shortLabel;
}

function syncPaymentMethodForDelivery() {
  const delEl = document.getElementById("deliveryType");
  const pmEl = document.getElementById("paymentMethod");
  const hintEl = document.getElementById("deliveryPaymentHint");
  if (!delEl || !pmEl) return;

  const isDelivery = delEl.value === "Servicio a domicilio";
  const cardOpt = Array.from(pmEl.options).find(opt => opt.value === "Tarjeta");

  if (isDelivery) {
    if (cardOpt) {
      cardOpt.disabled = true;
      cardOpt.hidden = true;
    }
    if (pmEl.value === "Tarjeta") {
      pmEl.value = "Efectivo";
    }
    if (hintEl) hintEl.style.display = "block";
  } else {
    if (cardOpt) {
      cardOpt.disabled = false;
      cardOpt.hidden = false;
    }
    if (hintEl) hintEl.style.display = "none";
  }
}

function toggleAddressField() {
  const type = document.getElementById("deliveryType").value;
  const isDelivery = type === "Servicio a domicilio";
  const addrInput = document.getElementById("customerAddress");
  const refInput = document.getElementById("customerReference");
  const pickupBar = document.getElementById("pickupTimingBar");

  if (addrInput) addrInput.style.display = isDelivery ? "block" : "none";
  if (refInput) refInput.style.display = isDelivery ? "block" : "none";
  if (pickupBar) pickupBar.style.display = isDelivery ? "none" : "flex";

  syncPaymentMethodForDelivery();
  toggleCashChangeField();
  updateEstimatedTimeUI();
}

function toggleCashChangeField() {
  syncPaymentMethodForDelivery();
  const pmEl = document.getElementById("paymentMethod");
  const cashBox = document.getElementById("cashChangeBox");
  const cashInp = document.getElementById("cashWithAmount");
  if (!pmEl || !cashBox) return;
  const isCash = pmEl.value === "Efectivo";
  cashBox.style.display = isCash ? "block" : "none";
  if (!isCash && cashInp) cashInp.value = "";
}

function showOrderValidationError(msg, focusEl) {
  const el = document.getElementById("orderValidationMsg");
  if (el) {
    el.textContent = msg;
    el.style.display = "block";
  }
  if (focusEl && typeof focusEl.focus === "function") {
    focusEl.focus();
  }
}

function clearOrderValidationError() {
  const el = document.getElementById("orderValidationMsg");
  if (el) {
    el.textContent = "";
    el.style.display = "none";
  }
}

function getCartTotalsBreakdown() {
  let mainSubtotal = 0;
  let extrasSubtotal = 0;
  cart.forEach(item => {
    const line = item.price * item.qty;
    if (item.source === "extra") {
      extrasSubtotal += line;
    } else {
      mainSubtotal += line;
    }
  });
  return {
    mainSubtotal,
    extrasSubtotal,
    grandTotal: mainSubtotal + extrasSubtotal
  };
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");
  const subItemsEl = document.getElementById("cartSubtotalItems");
  const subExtrasEl = document.getElementById("cartSubtotalExtras");

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalLines = cart.length;
  const { mainSubtotal, extrasSubtotal, grandTotal } = getCartTotalsBreakdown();
  const conceptsEl = document.getElementById("cartConceptsSummary");

  countEl.textContent = totalItems;
  totalEl.textContent = `$${grandTotal.toFixed(2)}`;
  if (conceptsEl) {
    conceptsEl.textContent = `${totalLines} ${totalLines === 1 ? "renglón" : "renglones"} · ${totalItems} ${totalItems === 1 ? "ud" : "uds"}`;
  }
  if (subItemsEl) subItemsEl.textContent = `$${mainSubtotal.toFixed(2)}`;
  if (subExtrasEl) subExtrasEl.textContent = `$${extrasSubtotal.toFixed(2)}`;
  updateEstimatedTimeUI();

  updateMenuInCartBadges();
  updateCashChangeFeedback();
  refreshLastOrderRepeatUI();

  if (cart.length === 0) {
    cancelClearCart();
    container.innerHTML = `<p class="empty-cart">Tu carrito está vacío. Agrega rollos, entradas o paquetes del menú.</p>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item, idx) => {
        const isExtra = item.source === "extra";
        const isPromo = item.source === "promo";
        const tagBadge = isExtra
          ? `<span class="extra-badge-inline">+ Extra $20</span>`
          : (isPromo
            ? `<span class="promo-badge-inline">🎁 Promo</span>`
            : `<span class="added-badge-inline">🍣 A la carta</span>`);
        return `
        <div class="cart-item ${isExtra ? "cart-item-extra" : ""}">
          <div>
            <div class="cart-item-title">${item.name} ${tagBadge}</div>
            <div class="cart-item-sub">${item.detail} · $${item.price.toFixed(2)} c/u</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
          </div>
        </div>
      `;
      }
    )
    .join("");
}

function extractCompactDetail(item) {
  if (!item || !item.detail) return "";
  const parts = [];

  if (item.name === "Promo Rollos 2×$170") {
    const beforeIncluye = item.detail.split("· Incluye:")[0].trim();
    if (beforeIncluye) parts.push(beforeIncluye);
  }

  if (item.name === "Charola Fiestera") {
    parts.push("Rollos: California Especial, Filadelfia Roll, Chilly Roll, Express Roll, Plátano Roll");
  }

  const paqueteRollsMatch = item.detail.match(/Rollos \((\d+ de cada variedad elegida)\):\s*([^·]+)/i);
  if (paqueteRollsMatch) {
    parts.push(`Rollos (${paqueteRollsMatch[1]}): ${paqueteRollsMatch[2].trim()}`);
  } else {
    const rollosElegidosMatch = item.detail.match(/Rollos elegidos:\s*([^·]+)/i);
    if (rollosElegidosMatch && rollosElegidosMatch[1].trim()) {
      parts.push(`Rollos: ${rollosElegidosMatch[1].trim()}`);
    }
  }

  const rolloSingleMatch = item.detail.match(/^Rollo:\s*([^·(]+)/i);
  if (rolloSingleMatch && rolloSingleMatch[1].trim() && !item.name.includes(rolloSingleMatch[1].trim())) {
    parts.push(`Rollo: ${rolloSingleMatch[1].trim()}`);
  }

  const opcionMatch = item.detail.match(/Opción:\s*([^·]+)/i);
  if (opcionMatch && opcionMatch[1].trim() && !item.name.includes(opcionMatch[1].trim())) {
    parts.push(opcionMatch[1].trim());
  }

  const cocinaMatch = item.detail.match(/Cocina:\s*([^·]+)/i);
  if (cocinaMatch && cocinaMatch[1].trim()) {
    parts.push(cocinaMatch[1].trim());
  }

  const upgradeMatches = item.detail.match(/(Extra aguacate[^·,]+|Extra [^·,]+\(\+\$35\))/gi);
  if (upgradeMatches && upgradeMatches.length > 0) {
    parts.push(upgradeMatches.join(", "));
  }

  const compMatch = item.detail.match(/Complemento:\s*([^·]+)/i);
  if (compMatch && compMatch[1].trim()) {
    parts.push(`Complemento: ${compMatch[1].trim()}`);
  }
  return parts.join(" · ");
}

function formatCompactPOSLine(item) {
  const unitLabel = item.detail && item.detail.includes("Por pieza") ? " pza" : "x";
  const compactExtra = extractCompactDetail(item);
  const tag = compactExtra ? ` (${compactExtra})` : "";
  return unitLabel === "x"
    ? `• ${item.qty}x ${item.name}${tag}\n`
    : `• ${item.qty} pza ${item.name}${tag}\n`;
}

function buildFormattedOrderMessage(requireCustomerFields = true) {
  clearOrderValidationError();
  if (cart.length === 0) {
    showOrderValidationError("Tu carrito está vacío. Agrega al menos un platillo antes de continuar.");
    return null;
  }

  const nameInput = document.getElementById("customerName");
  const addressInput = document.getElementById("customerAddress");
  const refInput = document.getElementById("customerReference");
  const paymentEl = document.getElementById("paymentMethod");
  const cashInput = document.getElementById("cashWithAmount");
  const specTimeInput = document.getElementById("pickupSpecificTime");

  const name = nameInput ? nameInput.value.trim() : "";
  const delivery = document.getElementById("deliveryType").value;
  const isDelivery = delivery === "Servicio a domicilio";
  const address = addressInput ? addressInput.value.trim() : "";
  const reference = refInput ? refInput.value.trim() : "";
  const specTime = !isDelivery && pickupTimingMode === "scheduled" && specTimeInput ? specTimeInput.value.trim() : "";

  let paymentMethod = paymentEl ? paymentEl.value : "Efectivo";
  if (isDelivery && paymentMethod === "Tarjeta") {
    paymentMethod = "Efectivo";
  }

  const cashWith = paymentMethod === "Efectivo" && cashInput ? cashInput.value.trim() : "";
  const allowNote = hasAlaCartaItems();
  const notes = allowNote ? document.getElementById("orderNotes").value.trim() : "";

  if (requireCustomerFields) {
    if (!name) {
      showOrderValidationError("Escribe tu nombre completo para identificar tu orden.", nameInput);
      return null;
    }
    if (isDelivery && !address) {
      showOrderValidationError("Escribe tu dirección completa (calle, número, colonia) para el envío.", addressInput);
      return null;
    }
    if (!isDelivery && pickupTimingMode === "scheduled") {
      const schedCheck = evaluateScheduledPickupTime(specTime);
      if (!schedCheck.valid) {
        showOrderValidationError(schedCheck.error, specTimeInput);
        return null;
      }
    }
  }

  const now = new Date();
  const timeStamp = now.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
  const totalUnits = cart.reduce((acc, item) => acc + item.qty, 0);
  const { grandTotal } = getCartTotalsBreakdown();
  const etaInfo = getEstimatedTimeInfo();

  const alaCartaItems = cart.filter(i => i.source === "ala-carta");
  const promoItems = cart.filter(i => i.source === "promo");
  const extraItems = cart.filter(i => i.source === "extra");

  const folio = currentOrderFolio || generateUniqueFolio(name);
  currentOrderFolio = folio;
  let message = `🍣 *GROSHI POS* · ${timeStamp}\n`;
  message += `🧾 *Folio:* ${folio}\n`;
  if (name) message += `👤 ${name}\n`;

  if (isDelivery) {
    const estDeliveryDate = new Date(Date.now() + 30 * 60 * 1000);
    const estDeliveryClock = estDeliveryDate.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
    message += `🛵 Domicilio (${etaInfo.msgLine} · Est. ${estDeliveryClock})\n`;
    if (address) message += `📍 ${address}${reference ? ` · Ref: ${reference}` : ""}\n`;
  } else {
    let timingText = "⚡ Lo más pronto posible";
    if (pickupTimingMode === "scheduled") {
      timingText = specTime ? `Hora: ${specTime}` : "Hora específica";
    } else {
      const prepMins = hasSpecialtyItemsInCart() ? 25 : 20;
      const estPickupDate = new Date(Date.now() + prepMins * 60 * 1000);
      const estPickupClock = estPickupDate.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
      timingText = `⚡ Lo más pronto posible (Est. ${estPickupClock})`;
    }
    message += `🏪 Recoger · ${timingText}\n`;
  }

  message += `💳 ${paymentMethod}${paymentMethod === "Efectivo" && cashWith ? ` (billete: ${cashWith})` : ""}\n`;

  if (alaCartaItems.length > 0) {
    message += `\n*Carta:*\n`;
    alaCartaItems.forEach(item => { message += formatCompactPOSLine(item); });
  }
  if (promoItems.length > 0) {
    message += `\n*Promos:*\n`;
    promoItems.forEach(item => { message += formatCompactPOSLine(item); });
  }
  if (extraItems.length > 0) {
    message += `\n*Extras:*\n`;
    extraItems.forEach(item => { message += formatCompactPOSLine(item); });
  }

  message += `\n📦 ${totalUnits} ud(s) · *Total: $${grandTotal.toFixed(2)}*`;
  if (notes) {
    message += `\n📝 ${notes}`;
  }
  return message;
}

function copyOrderSummary() {
  const msg = buildFormattedOrderMessage(false);
  if (!msg) return;
  const plainText = msg.replace(/\*/g, "");
  const btn = document.getElementById("btnCopyOrderSummary");

  const showCopiedFeedback = () => {
    if (!btn) return;
    const orig = btn.dataset.origText || btn.textContent;
    btn.dataset.origText = orig;
    btn.textContent = "✓ Resumen copiado";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove("copied");
    }, 1800);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(plainText).then(showCopiedFeedback).catch(() => {
      fallbackCopyText(plainText);
      showCopiedFeedback();
    });
  } else {
    fallbackCopyText(plainText);
    showCopiedFeedback();
  }
}

function fallbackCopyText(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (_) {}
  document.body.removeChild(ta);
}

function evaluateScheduledPickupTime(timeStr) {
  if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr.trim())) {
    return { valid: false, error: "Selecciona una hora válida para recoger tu pedido." };
  }
  const [hh, mm] = timeStr.trim().split(":").map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm) || hh < 0 || hh > 23 || mm < 0 || mm > 59) {
    return { valid: false, error: "Selecciona una hora válida para recoger tu pedido." };
  }

  const totalMins = hh * 60 + mm;
  const serviceStartMins = 13 * 60; // 1:00 pm
  const serviceEndMins = 20 * 60;   // 8:00 pm
  if (totalMins < serviceStartMins || totalMins > serviceEndMins) {
    return {
      valid: false,
      error: "La hora de recolección debe estar dentro del horario de servicio (1:00 pm a 8:00 pm)."
    };
  }

  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm, 0, 0);
  if (target.getTime() <= now.getTime()) {
    return {
      valid: false,
      error: `La hora ${timeStr.trim()} ya pasó hoy. Elige una hora posterior a la hora actual.`
    };
  }

  return { valid: true, targetMs: target.getTime() };
}

function computeScheduledTargetTimestamp(timeStr) {
  const res = evaluateScheduledPickupTime(timeStr);
  return res.valid ? res.targetMs : null;
}

function sendOrderWhatsApp() {
  const nameInput = document.getElementById("customerName");
  const name = nameInput ? nameInput.value.trim() : "";
  currentOrderFolio = generateUniqueFolio(name);
  const message = buildFormattedOrderMessage(true);
  if (!message) return;

  const isDelivery = document.getElementById("deliveryType").value === "Servicio a domicilio";
  const specTime = !isDelivery && pickupTimingMode === "scheduled"
    ? (document.getElementById("pickupSpecificTime")?.value || "").trim()
    : "";

  let durationMins = isDelivery ? 30 : (hasSpecialtyItemsInCart() ? 25 : 20);
  let customEndsAtMs = null;
  let modeLabel = isDelivery
    ? `A domicilio (${durationMins} min)`
    : `Pasar a sucursal (${durationMins} min)`;

  if (!isDelivery && pickupTimingMode === "scheduled" && specTime) {
    const targetMs = computeScheduledTargetTimestamp(specTime);
    if (targetMs) {
      const diffMs = Math.max(0, targetMs - Date.now());
      durationMins = Math.max(1, Math.ceil(diffMs / 60000));
      customEndsAtMs = targetMs;
      modeLabel = `Recoger a las ${specTime} (${durationMins} min)`;
    }
  }

  try { localStorage.setItem('groshi_last_order', JSON.stringify({ savedAt: Date.now(), items: cart })); } catch (_) {}
  startOrderTracker(currentOrderFolio, durationMins, modeLabel, isDelivery, customEndsAtMs);

  const phone = "5214425833586";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
  currentOrderFolio = null;
}

// ==========================================
// PROMOCIONES: PAQUETE MIX Y MODAL 2x170
// ==========================================
function findRollByName(rollName) {
  return ROLLS_DATA.find(r => r.name === rollName) || null;
}

function formatRollNameWithOption(rollName, optionValue) {
  return optionValue ? `${rollName} (${optionValue})` : rollName;
}

function syncSingleRollChoiceUI(rollName, boxId, labelId, selectId, prefixLabel) {
  const box = document.getElementById(boxId);
  const label = document.getElementById(labelId);
  const sel = document.getElementById(selectId);
  if (!box || !label || !sel) return;

  const rollObj = findRollByName(rollName);
  const optConfig = rollObj ? getRollChoiceOptions(rollObj.category) : null;

  if (optConfig) {
    label.textContent = prefixLabel ? `${prefixLabel} (${optConfig.choices.join(" o ")}):` : `${optConfig.label}`;
    sel.innerHTML = optConfig.choices
      .map(c => `<option value="${c}">${c}</option>`)
      .join("");
    box.style.display = "flex";
  } else {
    sel.innerHTML = "";
    box.style.display = "none";
  }
}

function syncMixPackageChoice() {
  const rollSel = document.getElementById("paqueteMixRoll");
  if (!rollSel) return;
  syncSingleRollChoiceUI(
    rollSel.value,
    "paqueteMixChoiceBox",
    "paqueteMixChoiceLabel",
    "paqueteMixChoice",
    "Elige proteína para el rollo"
  );
}

function populateMixPackageRolls() {
  const sel = document.getElementById("paqueteMixRoll");
  if (!sel) return;
  sel.innerHTML = ROLLS_DATA
    .map(r => `<option value="${r.name.replace(/"/g, "&quot;")}">${r.name} (${r.category})</option>`)
    .join("");
  syncMixPackageChoice();
}

function populateInlinePromo2x170Rolls() {
  const sel1 = document.getElementById("inlinePromoRoll1");
  const sel2 = document.getElementById("inlinePromoRoll2");
  if (!sel1 || !sel2) return;
  const options = ROLLS_DATA
    .map(r => `<option value="${r.name.replace(/"/g, "&quot;")}">${r.name} (${r.category})</option>`)
    .join("");
  sel1.innerHTML = options;
  sel2.innerHTML = options;
  if (ROLLS_DATA.length > 1) {
    sel2.selectedIndex = 1;
  }
  syncInlinePromo2x170Choices();
}

function syncInlinePromo2x170Choices() {
  const sel1 = document.getElementById("inlinePromoRoll1");
  const sel2 = document.getElementById("inlinePromoRoll2");
  if (sel1) {
    syncSingleRollChoiceUI(
      sel1.value,
      "inlinePromoRoll1ChoiceBox",
      "inlinePromoRoll1ChoiceLabel",
      "inlinePromoRoll1Choice",
      "Proteína Rollo 1"
    );
  }
  if (sel2) {
    syncSingleRollChoiceUI(
      sel2.value,
      "inlinePromoRoll2ChoiceBox",
      "inlinePromoRoll2ChoiceLabel",
      "inlinePromoRoll2Choice",
      "Proteína Rollo 2"
    );
  }
}

function addInlinePromo2x170ToCart() {
  const rawR1 = document.getElementById("inlinePromoRoll1").value;
  const rawR2 = document.getElementById("inlinePromoRoll2").value;
  const opt1 = document.getElementById("inlinePromoRoll1Choice").value || "";
  const opt2 = document.getElementById("inlinePromoRoll2Choice").value || "";

  const r1 = formatRollNameWithOption(rawR1, opt1);
  const r2 = formatRollNameWithOption(rawR2, opt2);

  addToCart(
    "Promo Rollos 2×$170",
    170,
    `${r1} + ${r2} · Incluye: 2 Ord. Salsa Soya y 2 Ord. Chiles toreados`,
    1,
    "promo",
    true
  );
  markActionAdded(document.getElementById("btnAddInlinePromo2x170"));
  openExtrasUpsellModal(
    `Promo 2×$170 (${r1} + ${r2}) agregada`,
    "🥢 Ya incluye: 2 Ord. Salsa Soya y 2 Ord. Chiles toreados (y topping aparte si elegiste rollo empanizado)."
  );
}

function addPaqueteMixToCart() {
  const sel = document.getElementById("paqueteMixRoll");
  const choiceSel = document.getElementById("paqueteMixChoice");
  const rawRoll = sel ? sel.value : "Rollo a elegir";
  const chosenOption = choiceSel && choiceSel.value ? choiceSel.value : "";
  const chosenRoll = formatRollNameWithOption(rawRoll, chosenOption);

  addToCart(
    `Paquete Mix (${chosenRoll})`,
    204,
    `Rollo: ${chosenRoll} (10 pzas.), 2 kushiagues queso, 2 plátano, 2 rollos primavera, yakimeshi, guiso, agua 500ml · Incluye: 1 Salsa Soya, 1 Chiles toreados y 1 Salsa Kushiague`,
    1,
    "promo",
    true
  );
  markActionAdded(document.getElementById("btnAddPaqueteMix"));
  openExtrasUpsellModal(
    `Paquete Mix (${chosenRoll}) agregado`,
    "🥢 Ya incluye: 1 Salsa Soya, 1 de Chiles toreados y 1 de Salsa Kushiague (y topping aparte si elegiste rollo empanizado)."
  );
}

function syncPromo2x170Choices() {
  const sel1 = document.getElementById("promoRoll1");
  const sel2 = document.getElementById("promoRoll2");
  if (sel1) {
    syncSingleRollChoiceUI(
      sel1.value,
      "promoRoll1ChoiceBox",
      "promoRoll1ChoiceLabel",
      "promoRoll1Choice",
      "Elige proteína para Rollo 1"
    );
  }
  if (sel2) {
    syncSingleRollChoiceUI(
      sel2.value,
      "promoRoll2ChoiceBox",
      "promoRoll2ChoiceLabel",
      "promoRoll2Choice",
      "Elige proteína para Rollo 2"
    );
  }
}

function openPromo2x170Modal() {
  const sel1 = document.getElementById("promoRoll1");
  const sel2 = document.getElementById("promoRoll2");
  const options = ROLLS_DATA
    .map(r => `<option value="${r.name.replace(/"/g, "&quot;")}">${r.name} (${r.category})</option>`)
    .join("");
  sel1.innerHTML = options;
  sel2.innerHTML = options;
  syncPromo2x170Choices();
  document.getElementById("promoModal").classList.add("open"); pushNavState({ type: "modal", modalId: "promoModal" });
}

function closePromoModal() {
  document.getElementById("promoModal").classList.remove("open");
}

function confirmPromo2x170() {
  const rawR1 = document.getElementById("promoRoll1").value;
  const rawR2 = document.getElementById("promoRoll2").value;
  const opt1 = document.getElementById("promoRoll1Choice").value || "";
  const opt2 = document.getElementById("promoRoll2Choice").value || "";

  const r1 = formatRollNameWithOption(rawR1, opt1);
  const r2 = formatRollNameWithOption(rawR2, opt2);

  addToCart(
    "Promo Rollos 2×$170",
    170,
    `${r1} + ${r2} · Incluye: 2 Ord. Salsa Soya y 2 Ord. Chiles toreados`,
    1,
    "promo",
    true
  );
  closePromoModal();
  markActionAdded(document.getElementById("btnAddInlinePromo2x170"));
  openExtrasUpsellModal(
    `Promo 2×$170 (${r1} + ${r2}) agregada`,
    "🥢 Ya incluye: 2 Ord. Salsa Soya y 2 Ord. Chiles toreados (y topping aparte si elegiste rollo empanizado)."
  );
}

// ==========================================
// PERSONALIZADOR DE ROLLO Y SUGERENCIA DE EXTRAS
// ==========================================
let currentCustomRoll = null;
let currentCustomSource = "ala-carta";
let rcQuickExtrasQtys = {};
let standaloneQuickExtrasQtys = {};
let upsellToastTimer = null;

function addExtraOneClick(idx, btnEl) {
  const ext = EXTRAS_ITEMS[idx];
  if (!ext) return;
  addToCart(`${ext.name} (Extra)`, ext.price, `Extra · $${ext.price.toFixed(2)} c/u`, 1, "extra", true);
  if (btnEl) markActionAdded(btnEl);
}

function renderQuickExtrasList(containerId, qtyMap, onChangeFnName) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = EXTRAS_ITEMS.map((ext, idx) => {
    const safeName = ext.name.replace(/"/g, "&quot;");
    return `
      <div class="rc-extra-item">
        <div>
          <span class="rc-extra-name">${ext.name}</span>
          <span class="rc-extra-price">$${ext.price.toFixed(2)}</span>
          <span class="in-cart-pill" data-cart-product="${safeName} (Extra)" style="display:none;"></span>
        </div>
        <button type="button" class="btn-add" onclick="addExtraOneClick(${idx}, this)">+ Agregar</button>
      </div>
    `;
  }).join("");
  updateMenuInCartBadges();
}

function adjustRcQuickExtra(idx, delta) {
  rcQuickExtrasQtys[idx] = Math.max(0, (rcQuickExtrasQtys[idx] || 0) + delta);
  renderQuickExtrasList("rcQuickExtrasList", rcQuickExtrasQtys, "adjustRcQuickExtra");
  updateRollCustomTotal();
}

function getSelectedKitchenOptions() {
  const checked = [];
  document.querySelectorAll("#rcKitchenChips input[type='checkbox']:checked").forEach(cb => {
    checked.push(cb.value);
  });
  const noteInput = document.getElementById("rcCustomNote");
  const freeNote = noteInput ? noteInput.value.trim() : "";
  if (freeNote) {
    checked.push(freeNote);
  }
  return checked;
}

function updateKitchenLimitBar() {
  const selected = getSelectedKitchenOptions();
  const count = Math.min(2, selected.length);
  const counterEl = document.getElementById("rcKitchenCounter");
  const barEl = document.getElementById("rcKitchenLimitBar");
  if (counterEl) {
    counterEl.textContent = `${count} / 2 elegidas`;
  }
  if (barEl) {
    barEl.style.width = `${(count / 2) * 100}%`;
  }
}

function handleKitchenOptionChange(changedCb) {
  const checkedBoxes = Array.from(document.querySelectorAll("#rcKitchenChips input[type='checkbox']:checked"));
  if (checkedBoxes.length > 2) {
    changedCb.checked = false;
  }
  updateKitchenLimitBar();
  updateRollCustomTotal();
}


function isRollBreaded(roll) {
  if (!roll) return false;
  const cat = (roll.category || "").toLowerCase();
  const out = (roll.outside || "").toLowerCase();
  const ins = (roll.inside || "").toLowerCase();
  return cat.includes("empaniz") || out.includes("empaniz") || ins.includes("empaniz");
}

function getRollProteinOptions(roll, selectedProtein = "") {
  if (!roll) return ["Proteína extra"];
  if (roll.category === "Salmón o Atún") {
    return selectedProtein ? [selectedProtein, selectedProtein === "Salmón" ? "Atún" : "Salmón"] : ["Salmón", "Atún"];
  }
  if (roll.category === "Res o Pollo") {
    return selectedProtein ? [selectedProtein, selectedProtein === "Pollo" ? "Res" : "Pollo"] : ["Pollo", "Res"];
  }
  const text = `${roll.category} ${roll.outside} ${roll.inside}`.toLowerCase();
  const opts = [];
  if (text.includes("camarón") || text.includes("camaron")) opts.push("Camarón");
  if (text.includes("pollo")) opts.push("Pollo");
  if (text.includes("res") || text.includes("filete")) opts.push("Res");
  if (text.includes("salmón") || text.includes("salmon")) opts.push("Salmón");
  if (text.includes("atún") || text.includes("atun")) opts.push("Atún");
  if (text.includes("surimi") || text.includes("tampico")) opts.push("Surimi");
  if (opts.length === 0) opts.push("Camarón", "Pollo", "Res");
  return opts;
}

function renderDynamicRollOptions(roll, selectedProtein = "") {
  const host = document.getElementById("rcDynamicRollOptions");
  if (!host || !roll) return;
  const notBreaded = !isRollBreaded(roll);
  const protOpts = getRollProteinOptions(roll, selectedProtein);
  const protSelectHTML = protOpts.map(p => `<option value="${p}">${p}</option>`).join("");

  let html = `<div class="rc-section-title">⚡ Opciones rápidas para este rollo</div>`;
  if (notBreaded) {
    html += `
      <div class="rc-extra-item" style="margin-bottom:8px;">
        <div>
          <span class="rc-extra-name">Empanizar rollo</span>
          <span class="rc-extra-price">+$30.00</span>
        </div>
        <button type="button" class="btn-add" onclick="addToCart('Empanizado de rollo (${roll.name.replace(/'/g, "\'")})', 30, 'Rollo a la carta · Sin empanizar', 1, 'extra', true); markActionAdded(this);">+ Agregar</button>
      </div>
    `;
  }
  html += `
    <div class="rc-extra-item" style="flex-wrap:wrap; gap:8px;">
      <div style="display:flex; flex-direction:column; gap:4px; flex:1; min-width:170px;">
        <span class="rc-extra-name">Extra de proteína <span class="rc-extra-price">+$35.00</span></span>
        <select id="rcDynamicProteinSelect" class="styled-select" style="max-width:220px;">${protSelectHTML}</select>
      </div>
      <button type="button" class="btn-add" onclick="addDynamicProteinExtra(this)">+ Agregar</button>
    </div>
  `;
  host.innerHTML = html;
  host.style.display = "block";
}

function addDynamicProteinExtra(btnEl) {
  const sel = document.getElementById("rcDynamicProteinSelect");
  const prot = sel ? sel.value : "Proteína";
  const rollName = currentCustomRoll ? currentCustomRoll.name : "Rollo";
  addToCart(`Extra proteína: ${prot}`, 35, `Para ${rollName} · A la carta`, 1, "extra", true);
  if (btnEl) markActionAdded(btnEl);
}

function openRollCustomModal(rollIndex, preselectedProtein = "", source = "ala-carta") {
  const roll = ROLLS_DATA[rollIndex];
  if (!roll) return;
  currentCustomRoll = roll;
  currentCustomSource = source;
  rcQuickExtrasQtys = {};

  document.getElementById("rcModalTitle").textContent = roll.name;
  document.getElementById("rcModalSubtitle").textContent = `Base: $${roll.price.toFixed(2)} · 10 pzas · Incluye 1 Chiles Toreados y 1 Salsa de Soya`;

  const optConfig = getRollChoiceOptions(roll.category);
  const protBox = document.getElementById("rcProteinBox");
  const protLabel = document.getElementById("rcProteinLabel");
  const protSel = document.getElementById("rcProteinSelect");

  if (optConfig) {
    protLabel.textContent = optConfig.label;
    protSel.innerHTML = optConfig.choices
      .map(c => `<option value="${c}" ${c === preselectedProtein ? "selected" : ""}>${c}</option>`)
      .join("");
    protBox.style.display = "block";
  } else {
    protSel.innerHTML = "";
    protBox.style.display = "none";
  }

  document.querySelectorAll("#rcKitchenChips input[type='checkbox']").forEach(cb => {
    cb.checked = false;
  });
  document.getElementById("rcCustomNote").value = "";
  updateKitchenLimitBar();

  renderQuickExtrasList("rcQuickExtrasList", rcQuickExtrasQtys, "adjustRcQuickExtra");
  updateRollCustomTotal();

  renderDynamicRollOptions(roll, preselectedProtein);
  document.getElementById("rollCustomModal").classList.add("open");
  pushNavState({ type: "modal", modalId: "rollCustomModal" });
}

function closeRollCustomModal() {
  document.getElementById("rollCustomModal").classList.remove("open");
}

function computeRollCustomPricing() {
  if (!currentCustomRoll) return { rollUnitPrice: 0, extrasTotal: 0, grandTotal: 0 };
  const rollUnitPrice = currentCustomRoll.price;
  let extrasTotal = 0;
  EXTRAS_ITEMS.forEach((ext, idx) => {
    const q = rcQuickExtrasQtys[idx] || 0;
    extrasTotal += q * ext.price;
  });
  return {
    rollUnitPrice,
    extrasTotal,
    grandTotal: rollUnitPrice + extrasTotal
  };
}

function updateRollCustomTotal() {
  const { grandTotal } = computeRollCustomPricing();
  const btn = document.getElementById("rcConfirmBtn");
  if (btn) {
    btn.textContent = `Agregar al carrito · $${grandTotal.toFixed(2)}`;
  }
}

function confirmRollCustomModal() {
  if (!currentCustomRoll) return;
  const { rollUnitPrice } = computeRollCustomPricing();

  const optConfig = getRollChoiceOptions(currentCustomRoll.category);
  const chosenProtein = optConfig ? document.getElementById("rcProteinSelect").value : "";
  const rollTitle = chosenProtein ? `${currentCustomRoll.name} (${chosenProtein})` : currentCustomRoll.name;

  const detailParts = [`Rollo 10 pzas · ${currentCustomRoll.category} · Incl. 1 Chiles Toreados y 1 Salsa de Soya`];
  if (chosenProtein) detailParts.push(`Opción: ${chosenProtein}`);

  const kitchenSelections = getSelectedKitchenOptions().slice(0, 2);
  if (kitchenSelections.length > 0) {
    detailParts.push(`Cocina (máx. 2): ${kitchenSelections.join(", ")}`);
  }

  addToCart(rollTitle, rollUnitPrice, detailParts.join(" · "), 1, currentCustomSource, true);

  EXTRAS_ITEMS.forEach((ext, idx) => {
    const q = rcQuickExtrasQtys[idx] || 0;
    if (q > 0) {
      addToCart(`${ext.name} (Extra)`, ext.price, `Extra · $${ext.price.toFixed(2)} c/u`, q, "extra", true);
    }
  });

  closeRollCustomModal();
}

// ==========================================
// MODAL INDEPENDIENTE DE SUGERENCIA DE EXTRAS
// ==========================================
function adjustStandaloneQuickExtra(idx, delta) {
  standaloneQuickExtrasQtys[idx] = Math.max(0, (standaloneQuickExtrasQtys[idx] || 0) + delta);
  renderQuickExtrasList("standaloneQuickExtrasList", standaloneQuickExtrasQtys, "adjustStandaloneQuickExtra");
}

function openExtrasUpsellModal(summaryText = "¡Agregado a tu pedido!", includedNote = "") {
  standaloneQuickExtrasQtys = {};
  const sub = document.getElementById("upsellAddedSummary");
  if (sub) sub.textContent = summaryText;
  const banner = document.getElementById("upsellIncludedBanner");
  if (banner) {
    if (includedNote) {
      banner.textContent = includedNote;
      banner.style.display = "block";
    } else {
      banner.textContent = "";
      banner.style.display = "none";
    }
  }
  renderQuickExtrasList("standaloneQuickExtrasList", standaloneQuickExtrasQtys, "adjustStandaloneQuickExtra");
  document.getElementById("extrasUpsellModal").classList.add("open"); pushNavState({ type: "modal", modalId: "extrasUpsellModal" });
}

function closeExtrasUpsellModal() {
  document.getElementById("extrasUpsellModal").classList.remove("open");
}

function confirmStandaloneExtras() {
  EXTRAS_ITEMS.forEach((ext, idx) => {
    const q = standaloneQuickExtrasQtys[idx] || 0;
    if (q > 0) {
      addToCart(`${ext.name} (Extra)`, ext.price, `Extra · $${ext.price.toFixed(2)} c/u`, q, "extra", true);
    }
  });
  closeExtrasUpsellModal();
  toggleCart(true);
}

// ==========================================
// TOAST FLOTANTE DE SUGERENCIA DE EXTRAS
// ==========================================
let lastAddedItemName = "";

function showUpsellToast(itemName) {
  lastAddedItemName = itemName;
  const toast = document.getElementById("upsellToast");
  const title = document.getElementById("upsellToastTitle");
  if (!toast || !title) return;

  title.textContent = `¡${itemName} agregado!`;
  toast.classList.add("show");

  if (upsellToastTimer) clearTimeout(upsellToastTimer);
  upsellToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 5500);
}

function hideUpsellToast() {
  const toast = document.getElementById("upsellToast");
  if (toast) toast.classList.remove("show");
  if (upsellToastTimer) clearTimeout(upsellToastTimer);
}

function openExtrasUpsellFromToast() {
  hideUpsellToast();
  openExtrasUpsellModal(lastAddedItemName ? `Complementa: ${lastAddedItemName}` : "Complementa tu pedido");
}

// ==========================================
// INICIALIZACIÓN Y REGISTRO PWA
// ==========================================

// ==========================================
// HORARIO Y DÍA EN VIVO SEGÚN RELOJ LOCAL (LUN–DOM)
// Buffet: 1:00 pm (13:00) a 7:30 pm (19:30)
// Servicio: hasta las 8:00 pm (20:00)
// ==========================================
const DAY_NAMES_ES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const DAY_SHORT_ES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

let selectedBuffetDayIdx = new Date().getDay();

function getDayBuffetPromoSummary(dayIdx) {
  if (dayIdx === 1) {
    return {
      badge: "🍢 Lunes · Promo del día",
      title: "Brochetas y Banderillas Coreanas",
      detail: "Disponibles como promoción especial dentro del buffet hoy lunes."
    };
  }
  if (dayIdx === 2) {
    return {
      badge: "🎓 Martes · Estudiantes $219",
      title: "Buffet Estudiantes a $219",
      detail: "Muestra tu credencial vigente en caja o avísale a tu mesero."
    };
  }
  if (dayIdx === 3 || dayIdx === 4) {
    return {
      badge: "🍜 Sorpresa Miércoles y Jueves",
      title: "¡Sopa Ramen incluida en el Buffet!",
      detail: "Promoción especial dentro del buffet en días seleccionados."
    };
  }
  return {
    badge: "🍣 Buffet y Repetición Libre",
    title: "Entrada Principal + Rollos a tu gusto",
    detail: "Repite completa o por pieza lo que más te guste; pide solo lo que vayas a consumir."
  };
}

function getLocalClockStatus(now) {
  const mins = now.getHours() * 60 + now.getMinutes();
  const buffetStart = 13 * 60;              // 1:00 pm
  const openingSoonThreshold = 12 * 60 + 30; // 12:30 pm (30 min antes de abrir)
  const buffetClosingSoon = 19 * 60;        // 7:00 pm (30 min antes de cerrar buffet)
  const buffetEnd = 19 * 60 + 30;           // 7:30 pm
  const serviceEnd = 20 * 60;               // 8:00 pm (30 min después del cierre de buffet)

  const timeFormatted = now.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });

  if (mins >= openingSoonThreshold && mins < buffetStart) {
    return {
      statusLabel: "⏳ Pronto a abrir (1:00 pm)",
      statusClass: "status-upcoming",
      closingSoon: false,
      note: `Reloj local: ${timeFormatted} · Abrimos en menos de 30 min (Buffet 1:00 pm a 7:30 pm · Servicio 1:00 pm a 8:00 pm).`
    };
  }
  if (mins < openingSoonThreshold) {
    return {
      statusLabel: "⏳ Abre hoy a la 1:00 pm",
      statusClass: "status-upcoming",
      closingSoon: false,
      note: `Reloj local: ${timeFormatted} · Buffet de 1:00 pm a 7:30 pm · Servicio de 1:00 pm a 8:00 pm.`
    };
  }
  if (mins >= buffetStart && mins < buffetClosingSoon) {
    return {
      statusLabel: "🟢 Buffet abierto ahora",
      statusClass: "status-open",
      closingSoon: false,
      note: `Reloj local: ${timeFormatted} · Buffet de 1:00 pm a 7:30 pm · Servicio hasta las 8:00 pm.`
    };
  }
  if (mins >= buffetClosingSoon && mins < buffetEnd) {
    return {
      statusLabel: "⚠️ Pronto a cerrar (Buffet hasta 7:30 pm)",
      statusClass: "status-closing-soon",
      closingSoon: true,
      note: `Reloj local: ${timeFormatted} · Últimos 30 min de buffet (cierra 7:30 pm); servicio hasta las 8:00 pm.`
    };
  }
  if (mins >= buffetEnd && mins < serviceEnd) {
    return {
      statusLabel: "⚠️ Pronto a cerrar (Servicio hasta 8:00 pm)",
      statusClass: "status-closing-soon",
      closingSoon: true,
      note: `Reloj local: ${timeFormatted} · El buffet cerró a las 7:30 pm; servicio a la carta/pedidos hasta las 8:00 pm.`
    };
  }
  return {
    statusLabel: "🔴 Cerrado por hoy (Servicio hasta 8:00 pm)",
    statusClass: "status-closed",
    closingSoon: false,
    note: `Reloj local: ${timeFormatted} · El servicio concluyó a las 8:00 pm. Te esperamos mañana desde la 1:00 pm.`
  };
}

function selectBuffetDay(dayIdx) {
  selectedBuffetDayIdx = dayIdx;
  renderBuffetLiveSchedule();
}

function renderBuffetLiveSchedule() {
  const host = document.getElementById("buffetLiveScheduleCard");
  if (!host) return;

  const now = new Date();
  const realTodayIdx = now.getDay();
  const clock = getLocalClockStatus(now);
  const promoInfo = getDayBuffetPromoSummary(selectedBuffetDayIdx);
  const viewingToday = selectedBuffetDayIdx === realTodayIdx;

  const dayOrder = [1, 2, 3, 4, 5, 6, 0];
  const dayButtonsHTML = dayOrder.map(dIdx => {
    const activeClass = selectedBuffetDayIdx === dIdx ? "active" : "";
    const todayTag = dIdx === realTodayIdx ? ' <span class="today-dot">Hoy</span>' : "";
    return `
      <button type="button" class="day-chip-btn ${activeClass}" onclick="selectBuffetDay(${dIdx})">
        ${DAY_SHORT_ES[dIdx]}${todayTag}
      </button>
    `;
  }).join("");

  const closingAlertHTML = clock.closingSoon
    ? `<div class="closing-soon-alert">⏰ <strong>Cierra pronto:</strong> revisa el reloj local (${now.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })}) — Buffet 1:00 pm a 7:30 pm · Servicio hasta las 8:00 pm.</div>`
    : "";

  host.innerHTML = `
    <div class="live-schedule-top">
      <div>
        <span class="live-day-label">${viewingToday ? `📅 Hoy es ${DAY_NAMES_ES[selectedBuffetDayIdx]}` : `📅 Consultando: ${DAY_NAMES_ES[selectedBuffetDayIdx]}`}</span>
        <h3>Horario: Buffet 1:00 pm – 7:30 pm · Servicio hasta 8:00 pm</h3>
      </div>
      <span class="schedule-status-badge ${clock.statusClass}">${clock.statusLabel}</span>
    </div>

    <p class="live-clock-meta">${clock.note}</p>
    ${closingAlertHTML}

    <div class="day-selector-bar" aria-label="Seleccionar día de Lunes a Domingo">
      ${dayButtonsHTML}
    </div>

    <div class="day-promo-highlight">
      <span class="day-promo-tag">${promoInfo.badge}</span>
      <div class="day-promo-main">
        <strong>${promoInfo.title}</strong>
        <p>${promoInfo.detail}</p>
      </div>
    </div>
  `;

  updateSubtleServiceNotices(now, clock);
}

function updateSubtleServiceNotices(now, clock) {
  const mins = now.getHours() * 60 + now.getMinutes();
  const openingSoon = 12 * 60 + 30; // 12:30 pm (30 min antes de abrir)
  const serviceOpen = 13 * 60;      // 1:00 pm
  const closingSoon = 19 * 60 + 30; // 7:30 pm (30 min antes de cerrar servicio)
  const serviceClose = 20 * 60;     // 8:00 pm

  let noticeText = "";
  let noticeClass = "";

  if (mins >= openingSoon && mins < serviceOpen) {
    noticeText = `⏳ <strong>Pronto a abrir (1:00 pm):</strong> Abrimos en menos de 30 min. Puedes ir armando tu pedido y enviarlo en cuanto abramos.`;
    noticeClass = "notice-upcoming";
  } else if (mins < openingSoon) {
    noticeText = `🕒 <strong>Fuera de horario de servicio:</strong> Abrimos de 1:00 pm a 8:00 pm (Buffet hasta 7:30 pm). Puedes ir armando tu pedido.`;
    noticeClass = "notice-upcoming";
  } else if (mins >= closingSoon && mins < serviceClose) {
    noticeText = `⏰ <strong>Pronto a cerrar (8:00 pm):</strong> Quedan 30 min o menos de servicio. Te sugerimos confirmar tu pedido por WhatsApp a la brevedad.`;
    noticeClass = "notice-closing";
  } else if (mins >= serviceClose) {
    noticeText = `🌙 <strong>Servicio cerrado por hoy:</strong> Nuestro horario es de 1:00 pm a 8:00 pm. Puedes explorar el menú o preparar tu pedido para mañana.`;
    noticeClass = "notice-closed";
  }

  ["menuScheduleNotice", "promoScheduleNotice"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (noticeText) {
      el.innerHTML = noticeText;
      el.className = `subtle-schedule-banner ${noticeClass}`;
      el.style.display = "block";
    } else {
      el.style.display = "none";
    }
  });
}

// ==========================================
// PROMOCIONES INTERACTIVAS DENTRO DEL BUFFET
// (Fácil de ampliar agregando objetos a BUFFET_PROMOS_DATA)
// ==========================================
const BUFFET_PROMOS_DATA = [
  {
    id: "lunes-brochetas-banderillas",
    tag: "🍢 Lunes · Brochetas y Banderillas",
    title: "Lunes de Brochetas y Banderillas Coreanas",
    days: "Lunes",
    desc: "Disfruta de Brochetas y Banderillas Coreanas como promoción especial dentro del buffet en días lunes. (Espacio listo para agregar imagen).",
    highlight: "Especial de los Lunes · Brochetas y Banderillas Coreanas",
    hasMediaPlaceholder: true
  },
  {
    id: "martes-estudiantes",
    tag: "🎓 Martes · Estudiantes $219",
    title: "Martes de Estudiantes en $219",
    days: "Martes",
    desc: "Buffet especial para estudiantes a $219. Presenta tu credencial vigente en caja para aplicar el descuento o avísale a tu mesero durante tu visita.",
    highlight: "$219 para estudiantes · Presenta credencial en caja o indícalo al mesero",
    hasMediaPlaceholder: true
  },
  {
    id: "ramen-miercoles-jueves",
    tag: "🎁 Sorpresa Miércoles y Jueves",
    title: "¡Sopa Ramen incluida en el Buffet!",
    days: "Miércoles y Jueves",
    desc: "Como promoción sorpresa dentro del buffet en días seleccionados, disfruta de Sopa Ramen caliente incluida en tu buffet. (Espacio listo para foto promocional).",
    highlight: "Incluida sin costo adicional en tu buffet los Miércoles y Jueves",
    hasMediaPlaceholder: true
  },
  {
    id: "repeticion-libre",
    tag: "♻️ Dinámica del Buffet",
    title: "Pide de nuevo lo que más te guste",
    days: "Lunes a Domingo · 1:00 pm – 7:30 pm",
    desc: "Puedes volver a ordenar completa o por pieza lo que más te haya agradado de la entrada principal o de nuestros rollos de sushi, pidiendo solo lo que vayas a consumir.",
    highlight: "Completa o por pieza · Ordena con conciencia para evitar cargos extra",
    hasMediaPlaceholder: false
  },
  {
    id: "proximas-promos",
    tag: "🆕 Espacio para futuras promos",
    title: "Más promociones de buffet próximamente",
    days: "Por anunciar",
    desc: "Este apartado está preparado para sumar nuevas dinámicas o promos especiales de temporada dentro del buffet en cuanto quieras activarlas.",
    highlight: "Listo para agregar nuevas promociones cuando lo decidas",
    hasMediaPlaceholder: false
  }
];

let activeBuffetPromoId = BUFFET_PROMOS_DATA[0].id;
let buffetSurpriseExpanded = true;

function toggleBuffetSurprise() {
  buffetSurpriseExpanded = !buffetSurpriseExpanded;
  const banner = document.getElementById("buffetSurpriseBanner");
  const btn = document.getElementById("btnRevealBuffetSurprise");
  if (banner) {
    banner.classList.toggle("collapsed", !buffetSurpriseExpanded);
  }
  if (btn) {
    btn.textContent = buffetSurpriseExpanded ? "🙈 Ocultar sorpresa" : "✨ ¡Ver sorpresa de Miércoles y Jueves!";
  }
}

function renderBuffetPromos() {
  const tabsEl = document.getElementById("buffetPromoTabs");
  const detailEl = document.getElementById("buffetPromoDetail");
  const bannerEl = document.getElementById("buffetSurpriseBanner");
  const btnEl = document.getElementById("btnRevealBuffetSurprise");
  if (!tabsEl || !detailEl) return;

  if (bannerEl) bannerEl.classList.toggle("collapsed", !buffetSurpriseExpanded);
  if (btnEl) btnEl.textContent = buffetSurpriseExpanded ? "🙈 Ocultar sorpresa" : "✨ ¡Ver sorpresa de Miércoles y Jueves!";

  tabsEl.innerHTML = BUFFET_PROMOS_DATA.map(promo => {
    const isActive = promo.id === activeBuffetPromoId;
    return `
      <button type="button" class="buffet-promo-tab ${isActive ? "active" : ""}" onclick="selectBuffetPromo('${promo.id}')">
        ${promo.tag}
      </button>
    `;
  }).join("");

  const current = BUFFET_PROMOS_DATA.find(p => p.id === activeBuffetPromoId) || BUFFET_PROMOS_DATA[0];
  detailEl.innerHTML = `
    <div class="buffet-promo-detail-head">
      <h4>${current.title}</h4>
      <span class="buffet-days-chip">${current.days}</span>
    </div>
    <p class="buffet-promo-detail-desc">${current.desc}</p>
    <div class="buffet-promo-highlight">${current.highlight}</div>
    
  `;
}

function selectBuffetPromo(promoId) {
  activeBuffetPromoId = promoId;
  renderBuffetPromos();
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    if (!history.state || !history.state.section) {
      history.replaceState({ type: "section", section: "home" }, "", "#home");
    }
  } catch (_) {}
  renderBuffetLiveSchedule();
  setInterval(renderBuffetLiveSchedule, 30000);
  renderBuffetPromos();
  setupRollsWidget("buffet-pills", "buffet-rolls-container", { allowBuy: false });
  setupRollsWidget("promo-pills", "promo-rolls-container", { allowBuy: true, source: "promo" });
  renderMenuAccordions();
  initAllCharolaSlots();
  initAllPaqueteSlots();
  populateInlinePromo2x170Rolls();
  populateMixPackageRolls();
  syncAlaCartaNoteVisibility();
  renderCart();
  restoreOrderTrackerIfActive();
  initScrollUIEnhancements();
  initRevealObserver();
  initCustomerPrefsPersistence();
});

// Sincronizar reloj de seguimiento al volver a la pestaña/app desde segundo plano
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    restoreOrderTrackerIfActive();
    renderBuffetLiveSchedule();
  }
});
window.addEventListener("pageshow", () => {
  restoreOrderTrackerIfActive();
});

function scrollToOrderTracker() {
  const card = document.getElementById("orderTrackerCard");
  if (card && card.style.display !== "none") {
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function scrollToTopSmooth() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initScrollUIEnhancements() {
  const header = document.querySelector(".site-header");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const updateOnScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (header) {
      header.classList.toggle("scrolled", y > 60);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("visible", y > 400);
    }
  };
  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(() => console.log("PWA Groshi Express lista"))
      .catch((err) => console.error("Error al registrar Service Worker:", err));
  });
}

// ==========================================
// GUÍA INTERACTIVA "¿CÓMO ORDENAR?" + DEMO OPCIONAL
// ==========================================
function openGuideModal() {
  const modal = document.getElementById("guideModal");
  if (modal) { modal.classList.add("open"); pushNavState({ type: "modal", modalId: "guideModal" }); }
}

function closeGuideModal() {
  const modal = document.getElementById("guideModal");
  if (modal) modal.classList.remove("open");
}

function runDemoWalkthrough() {
  closeGuideModal();
  switchSection("promos");
  setTimeout(() => {
    const promoCard = document.querySelector(".promo-featured-box");
    if (promoCard) {
      promoCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, 150);
}

function addDemoSampleToCart() {
  closeGuideModal();
  addToCart(
    "Promo Rollos 2×$170 (Demo)",
    170,
    "California Roll + Mexican Roll · Incluye: 2 Ord. Salsa Soya y 2 Ord. Chiles toreados",
    1,
    "promo",
    true
  );
  toggleCart(true);
}

// ==========================================
// NOTIFICACIÓN Y VIBRACIÓN (ORDEN LISTA)
// ==========================================
function requestOrderReadyNotification() {
  const btn = document.getElementById("btnEnableNotify");
  if (navigator.vibrate) {
    try { navigator.vibrate([120, 60, 120]); } catch (_) {}
  }

  if (!("Notification" in window)) {
    if (btn) {
      btn.textContent = "Vibración activa";
      btn.classList.add("enabled");
    }
    alert("Tu navegador no soporta notificaciones push, pero la vibración está lista. Te avisaremos por WhatsApp cuando tu orden esté lista.");
    return;
  }

  if (Notification.permission === "granted") {
    showReadyNotificationTest();
    if (btn) {
      btn.textContent = "✓ Activa";
      btn.classList.add("enabled");
    }
    return;
  }

  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      showReadyNotificationTest();
      if (btn) {
        btn.textContent = "✓ Activa";
        btn.classList.add("enabled");
      }
    } else {
      if (btn) btn.textContent = "Denegada";
    }
  });
}

function showReadyNotificationTest() {
  try {
    new Notification("Groshi Express — Aviso activado", {
      body: "Así vibrará y te avisará tu celular cuando tu orden esté lista para recoger.",
      icon: "icon-192.png",
      vibrate: [200, 100, 200]
    });
  } catch (_) {}
}

// ==========================================
// V38: HARDENING, EMPANIZADO DINÁMICO, PAQUETES CHAROLAS Y ALERTA 5M, PILL FLOTANTE, MEJORAS VISUALES Y SCROLL (RESTA HASTA 00:00), FOLIO CON NOMBRE,
// ALERTA AL TERMINAR Y AUTO-OCULTAR A LOS 5 MINUTOS (300s)
// ==========================================
let currentOrderFolio = null;
let orderTrackerInterval = null;

function generateUniqueFolio(customerName) {
  const fullCleanName = (customerName || "Cliente")
    .trim()
    .replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ ]+/g, "")
    .replace(/\s+/g, " ")
    .slice(0, 28) || "Cliente";
  return fullCleanName;
}

function triggerOrderReadyAlert(folio, isDelivery) {
  if (navigator.vibrate) {
    try { navigator.vibrate([250, 120, 250, 120, 300]); } catch (_) {}
  }

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    }
  } catch (_) {}

  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification("Groshi Express — ¡Tu pedido está listo!", {
        body: isDelivery
          ? `Folio ${folio}: tu pedido está listo para salir a domicilio.`
          : `Folio ${folio}: ya puedes pasar a recogerlo en sucursal.`,
        icon: "icon-192.png",
        vibrate: [200, 100, 200]
      });
    } catch (_) {}
  }
}

function startOrderTracker(folio, durationMinutes, etaLabel, isDelivery = false, customEndsAtMs = null) {
  const minsNum = Math.max(1, Number(durationMinutes) || 20);
  const nowMs = Date.now();
  const endsAtMs = (typeof customEndsAtMs === "number" && customEndsAtMs > 0)
    ? customEndsAtMs
    : (nowMs + minsNum * 60 * 1000);
  const computedMins = (typeof customEndsAtMs === "number" && customEndsAtMs > 0)
    ? Math.max(1, Math.ceil((endsAtMs - nowMs) / 60000))
    : minsNum;
  const trackerData = {
    folio,
    startedAt: nowMs,
    endsAt: endsAtMs,
    durationMinutes: computedMins,
    etaLabel: etaLabel || `${computedMins} min`,
    isDelivery: Boolean(isDelivery),
    readyAlertSent: false
  };
  try {
    localStorage.setItem("groshi_active_order", JSON.stringify(trackerData));
  } catch (_) {}
  renderOrderTracker(trackerData);
}

function dismissOrderTracker() {
  const card = document.getElementById("orderTrackerCard");
  if (card) card.style.display = "none";
  const pill = document.getElementById("trackerFloatingPill");
  if (pill) pill.style.display = "none";
  if (orderTrackerInterval) {
    clearInterval(orderTrackerInterval);
    orderTrackerInterval = null;
  }
  try {
    localStorage.removeItem("groshi_active_order");
  } catch (_) {}
}

function renderOrderTracker(trackerData) {
  const card = document.getElementById("orderTrackerCard");
  if (!card || !trackerData) return;

  card.style.display = "block";
  const folioEl = document.getElementById("trackerFolioTitle");
  const etaEl = document.getElementById("trackerEtaText");
  const badgeEl = document.getElementById("trackerStatusBadge");
  const timerLabelEl = document.getElementById("trackerTimerLabel");
  const timerEl = document.getElementById("trackerTimerDisplay");
  const readyBoxEl = document.getElementById("trackerReadyAlertBox");
  const hideCountEl = document.getElementById("trackerAutoHideCountdown");

  const startedAt = Number(trackerData.startedAt) || Date.now();
  const endsAt = Number(trackerData.endsAt) || (startedAt + (Number(trackerData.durationMinutes) || 20) * 60 * 1000);
  const liveRemainingMins = Math.max(1, Math.ceil((endsAt - Date.now()) / 60000));
  const durationMins = endsAt > Date.now() ? liveRemainingMins : (Number(trackerData.durationMinutes) || 20);
  const totalMs = Math.max(60 * 1000, endsAt - startedAt);
  const postReadyHideSec = 5 * 60; // Ocultar 5 minutos después de terminar la cuenta regresiva

  if (folioEl) folioEl.textContent = `Folio: ${trackerData.folio}`;
  if (etaEl) etaEl.textContent = `Modalidad: ${trackerData.etaLabel} · Restantes aprox.: ${durationMins} min`;

  const closingBoxEl = document.getElementById("trackerClosingNoticeBox");
  if (closingBoxEl) {
    const endDt = new Date(endsAt);
    const endMinsOfDay = endDt.getHours() * 60 + endDt.getMinutes();
    const buffetEndMins = 19 * 60 + 30; // 7:30 pm
    const serviceEndMins = 20 * 60;   // 8:00 pm
    if (endMinsOfDay >= buffetEndMins - 30 && endMinsOfDay <= serviceEndMins + 15) {
      const endClock = endDt.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
      closingBoxEl.innerHTML = `⏰ <strong>Aviso de horario:</strong> Tu hora objetivo (${endClock}) está cerca del cierre (Buffet 7:30 pm · Servicio 8:00 pm).`;
      closingBoxEl.style.display = "block";
    } else {
      closingBoxEl.style.display = "none";
    }
  }

  const updateTick = () => {
    const nowMs = Date.now();
    const remainingMs = endsAt - nowMs;
    const remainingSec = Math.max(0, Math.ceil(remainingMs / 1000));
    const elapsedSec = Math.max(0, Math.floor((nowMs - startedAt) / 1000));
    const totalSec = Math.max(1, Math.round(totalMs / 1000));
    const overReadySec = Math.max(0, Math.floor((nowMs - endsAt) / 1000));

    // Ocultar automáticamente 5 minutos (300s) después de llegar a 00:00
    // Solo se oculta al llegar a 00:00 (no antes)

    if (remainingMs > 0 && remainingMs <= 5 * 60 * 1000 && !trackerData.fiveMinAlertSent) {
      trackerData.fiveMinAlertSent = true;
      try { localStorage.setItem("groshi_active_order", JSON.stringify(trackerData)); } catch (_) {}
      if (navigator.vibrate) { try { navigator.vibrate([200, 100, 200]); } catch (_) {} }
      if ("Notification" in window && Notification.permission === "granted") {
        try {
          new Notification("Groshi Express — Faltan 5 minutos", {
            body: `Folio ${trackerData.folio}: tu pedido estará listo en aprox. 5 minutos.`,
            icon: "icon-192.png"
          });
        } catch (_) {}
      }
    }
    const isReady = remainingMs <= 0;
    if (isReady && !trackerData.readyAlertSent) {
      trackerData.readyAlertSent = true;
      try {
        localStorage.setItem("groshi_active_order", JSON.stringify(trackerData));
      } catch (_) {}
      triggerOrderReadyAlert(trackerData.folio, trackerData.isDelivery);
    }

    if (isReady) {
      const leftToHide = Math.max(0, postReadyHideSec - overReadySec);
      const hMins = String(Math.floor(leftToHide / 60)).padStart(2, "0");
      const hSecs = String(leftToHide % 60).padStart(2, "0");
      if (timerLabelEl) timerLabelEl.textContent = "🔔 Oculta en";
      if (hideCountEl) hideCountEl.textContent = `${hMins}:${hSecs}`;
      if (timerEl) timerEl.textContent = "00:00";
      if (badgeEl) {
        badgeEl.textContent = "🔔 ¡Pedido listo!";
        badgeEl.classList.add("ready-state");
      }
      if (readyBoxEl) {
        readyBoxEl.style.display = "block";
      }
      const fp = document.getElementById("trackerFloatingPill");
      const ft = document.getElementById("trackerFloatingText");
      if (fp && ft) {
        fp.style.display = "inline-flex";
        fp.classList.add("ready");
        ft.textContent = "🔔 ¡Pedido listo! · Ver";
      }
    } else {
      // Cuenta regresiva real: baja minuto y segundo hasta 00:00
      const remMins = String(Math.floor(remainingSec / 60)).padStart(2, "0");
      const remSecs = String(remainingSec % 60).padStart(2, "0");
      if (timerLabelEl) timerLabelEl.textContent = `⏳ Regresiva (${durationMins}m)`;
      if (timerEl) timerEl.textContent = `${remMins}:${remSecs}`;
      if (badgeEl) {
        badgeEl.textContent = "🟢 Pedido en proceso";
        badgeEl.classList.remove("ready-state");
      }
      if (readyBoxEl) {
        readyBoxEl.style.display = "none";
      }
      const fp = document.getElementById("trackerFloatingPill");
      const ft = document.getElementById("trackerFloatingText");
      if (fp && ft) {
        fp.style.display = "inline-flex";
        fp.classList.remove("ready");
        ft.textContent = `⏱️ ${remMins}:${remSecs} · Ver estado`;
      }
    }

    const pct = isReady
      ? 100
      : Math.min(98, Math.max(6, Math.round((elapsedSec / totalSec) * 100)));
    const barEl = document.getElementById("trackerProgressBar");
    if (barEl) barEl.style.width = `${pct}%`;

    const s1 = document.getElementById("tStep1");
    const s2 = document.getElementById("tStep2");
    const s3 = document.getElementById("tStep3");
    const s4 = document.getElementById("tStep4");
    if (s1 && s2 && s3 && s4) {
      s1.classList.toggle("active", true);
      s2.classList.toggle("active", pct >= 25);
      s3.classList.toggle("active", pct >= 70);
      s4.classList.toggle("active", isReady);
    }
  };

  updateTick();
  if (orderTrackerInterval) clearInterval(orderTrackerInterval);
  orderTrackerInterval = setInterval(updateTick, 1000);
}

function restoreOrderTrackerIfActive() {
  try {
    const saved = localStorage.getItem("groshi_active_order");
    if (saved) {
      const data = JSON.parse(saved);
      if (data && data.folio && (data.endsAt || data.startedAt)) {
        const durationMins = Number(data.durationMinutes) || 20;
        const startedAt = Number(data.startedAt) || Date.now();
        const endsAt = Number(data.endsAt) || (startedAt + durationMins * 60 * 1000);
        
        data.endsAt = endsAt;
        renderOrderTracker(data);
      }
    }
  } catch (_) {}
}

// ==========================================
// V38: BUSCADOR, REPETIR ÚLTIMO PEDIDO, CAMBIO EFECTIVO Y RESUMEN CHAROLAS
// ==========================================
function filterMenuSearch() {
  const input = document.getElementById("menuSearchInput");
  const clearBtn = document.getElementById("menuSearchClearBtn");
  const q = (input ? input.value : "").trim().toLowerCase();
  if (clearBtn) clearBtn.style.display = q ? "inline-flex" : "none";

  const accordions = document.querySelectorAll("#menu-accordions .accordion-item");
  accordions.forEach(acc => {
    if (!q) {
      acc.style.display = "";
      acc.querySelectorAll(".item-card").forEach(card => { card.style.display = ""; });
      return;
    }
    const cards = acc.querySelectorAll(".item-card");
    let anyMatch = false;
    cards.forEach(card => {
      const txt = (card.innerText || "").toLowerCase();
      const match = txt.includes(q);
      card.style.display = match ? "" : "none";
      if (match) anyMatch = true;
    });
    const titleMatch = (acc.querySelector(".accordion-header")?.innerText || "").toLowerCase().includes(q);
    acc.style.display = (anyMatch || titleMatch) ? "" : "none";
    if (anyMatch) {
      acc.classList.add("open");
      const arrow = acc.querySelector(".arrow");
      if (arrow) arrow.textContent = "▲";
    }
  });
}

function clearMenuSearch() {
  const input = document.getElementById("menuSearchInput");
  if (input) input.value = "";
  filterMenuSearch();
}

function parseCashAmount(rawStr) {
  if (!rawStr) return null;
  const cleaned = String(rawStr).replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const val = Number(cleaned);
  return Number.isFinite(val) && val > 0 ? val : null;
}

function updateCashChangeFeedback() {
  const pmEl = document.getElementById("paymentMethod");
  const cashInp = document.getElementById("cashWithAmount");
  const fbEl = document.getElementById("cashChangeFeedback");
  if (!pmEl || !cashInp || !fbEl) return;

  if (pmEl.value !== "Efectivo" || cart.length === 0) {
    fbEl.style.display = "none";
    return;
  }
  const raw = cashInp.value.trim().toLowerCase();
  if (!raw || raw.includes("exacto")) {
    fbEl.style.display = "none";
    return;
  }
  const bill = parseCashAmount(raw);
  if (bill === null) {
    fbEl.style.display = "none";
    return;
  }
  const { grandTotal } = getCartTotalsBreakdown();
  if (bill < grandTotal) {
    fbEl.className = "cash-feedback-msg warn";
    fbEl.textContent = `⚠️ El monto ($${bill.toFixed(2)}) es menor al total ($${grandTotal.toFixed(2)}).`;
    fbEl.style.display = "block";
  } else {
    const change = bill - grandTotal;
    fbEl.className = "cash-feedback-msg ok";
    fbEl.textContent = `✓ Cambio aproximado: $${change.toFixed(2)}`;
    fbEl.style.display = "block";
  }
}

function refreshLastOrderRepeatUI() {
  const box = document.getElementById("lastOrderRepeatBox");
  const btn = document.getElementById("btnRepeatLastOrder");
  if (!box || !btn) return;
  try {
    const saved = JSON.parse(localStorage.getItem("groshi_last_order") || "null");
    if (saved && Array.isArray(saved.items) && saved.items.length > 0 && cart.length === 0) {
      box.style.display = "block";
      btn.textContent = `♻️ Repetir último pedido (${saved.items.length} concepto${saved.items.length === 1 ? "" : "s"})`;
    } else {
      box.style.display = "none";
    }
  } catch (_) {
    box.style.display = "none";
  }
}

function repeatLastOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem("groshi_last_order") || "null");
    if (!saved || !Array.isArray(saved.items) || saved.items.length === 0) return;
    cart = saved.items.map(it => ({ ...it }));
    saveCart();
  } catch (_) {}
}

function updatePaqueteProteinSummary(itemIdx) {
  const cat = MENU_CATEGORIES.find(c => c.id === "paquetes-charolas");
  const item = cat && cat.items ? cat.items[itemIdx] : null;
  const chip = document.getElementById(`paquete-prot-summary-${itemIdx}`);
  if (!item || !chip) return;
  let protCount = 0;
  for (let v = 0; v < (item.varietiesCount || 0); v++) {
    const box = document.getElementById(`paquete-prot-box-${itemIdx}-${v}`);
    if (box && box.style.display !== "none") protCount++;
  }
  chip.textContent = protCount > 0
    ? `Proteínas configurables: ${protCount} de ${item.varietiesCount} rollos`
    : `Sin selección extra de proteína requerida`;
}


// ==========================================
// V38: NAVEGACIÓN RÁPIDA, CHIPS DE MENÚ, REVEAL Y PREFERENCIAS
// ==========================================
function quickOpenCategory(catId) {
  switchSection("menu");
  setTimeout(() => {
    const acc = document.getElementById(`acc-${catId}`);
    if (!acc) return;
    document.querySelectorAll("#menu-accordions .accordion-item").forEach(item => {
      if (item !== acc) {
        item.classList.remove("open");
        const arr = item.querySelector(".arrow");
        if (arr) arr.textContent = "▼";
      }
    });
    acc.classList.add("open");
    const arr = acc.querySelector(".arrow");
    if (arr) arr.textContent = "▲";
    acc.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 80);
}

function applyMenuQuickFilter(filterKey, btnEl) {
  document.querySelectorAll(".menu-quick-chips .quick-filter-chip").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  const accordions = document.querySelectorAll("#menu-accordions .accordion-item");
  accordions.forEach(acc => {
    const id = acc.id.replace("acc-", "");
    const show = filterKey === "all" || id === filterKey;
    acc.style.display = show ? "" : "none";
    if (filterKey !== "all" && show) {
      acc.classList.add("open");
      const arr = acc.querySelector(".arrow");
      if (arr) arr.textContent = "▲";
    }
  });
}

function initRevealObserver() {
  if (!("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(".info-box, .buffet-starter-card, .buffet-promos-box, .promo-banner-card");
  targets.forEach(el => el.classList.add("reveal-ready"));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  targets.forEach(el => obs.observe(el));
}

function initCustomerPrefsPersistence() {
  try {
    const savedName = localStorage.getItem("groshi_customer_name");
    const nameEl = document.getElementById("customerName");
    if (savedName && nameEl && !nameEl.value) nameEl.value = savedName;
    if (nameEl) {
      nameEl.addEventListener("input", () => {
        try { localStorage.setItem("groshi_customer_name", nameEl.value.trim()); } catch (_) {}
      });
    }
  } catch (_) {}
}
