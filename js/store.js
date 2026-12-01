/**
 * VELVET SECRET — MOTOR DE TIENDA ÍNTIMA (16 PRODUCTOS REALES CON FOTOS REALES)
 */

const STORE_CONFIG = {
  storeName: 'Velvet Secret Boutique',
  whatsappNumber: '51977555420',
  currency: 'S/',
  shippingCost: 12.00,
  freeShippingThreshold: 180.00
};

const safeStorage = {
  get(key, fallback = null) {
    try {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {}
  }
};

function enterBoutiqueStore(immediate = false) {
  safeStorage.set('velvet_age_verified', 'true');
  const gate = document.getElementById('ageGateOverlay');
  if (!gate) return;
  if (immediate) {
    gate.classList.add('is-hidden', 'd-none');
    gate.style.display = 'none';
    return;
  }
  gate.classList.add('is-closing');
  setTimeout(() => {
    gate.classList.add('is-hidden', 'd-none');
    gate.style.display = 'none';
  }, 360);
}

window.enterBoutiqueStore = enterBoutiqueStore;

const FALLBACK_PRODUCTS = [
  {
    "id": "vs-001",
    "nombre": "Womanizer Premium 2 — Estimulador Sónico Pleasure Air",
    "marca": "Womanizer",
    "categoria": "bienestar-femenino",
    "categoriaLabel": "Bienestar Femenino",
    "precio": 549.0,
    "precioAnterior": 620.0,
    "badge": "Top Ventas",
    "material": "Silicona médica hipoalergénica libre de ftalatos",
    "impermeable": "100% Sumergible (IPX7)",
    "garantia": "5 años de garantía oficial",
    "imagen": "assets/img/prod-womanizer.webp",
    "descripcion": "Tecnología original Pleasure Air con 14 niveles de intensidad, modo Autopilot inteligente y sensor Smart Silence que se activa únicamente al entrar en contacto con la piel."
  },
  {
    "id": "vs-002",
    "nombre": "Satisfyer Pro 2 Next Generation — Ondas de Presión sin Contacto",
    "marca": "Satisfyer",
    "categoria": "bienestar-femenino",
    "categoriaLabel": "Bienestar Femenino",
    "precio": 219.0,
    "precioAnterior": 259.0,
    "badge": "Best Seller",
    "material": "Silicona biocompatible suave al tacto y ABS",
    "impermeable": "100% Sumergible (IPX7)",
    "garantia": "15 años de garantía Satisfyer",
    "imagen": "assets/img/prod-satisfyer-pro2.webp",
    "descripcion": "Estimulador de ondas de presión con 11 intensidades silenciosas, cabezal intercambiable higiénico y batería recargable mediante cable magnético USB."
  },
  {
    "id": "vs-003",
    "nombre": "LELO Soraya 2 — Doble Estimulación de Lujo Recargable",
    "marca": "LELO",
    "categoria": "bienestar-femenino",
    "categoriaLabel": "Bienestar Femenino",
    "precio": 680.0,
    "precioAnterior": null,
    "badge": "Edición Lujo",
    "material": "Silicona biocompatible aprobada por FDA y ABS",
    "impermeable": "Totalmente sumergible (IPX7)",
    "garantia": "1 año garantía LELO",
    "imagen": "assets/img/prod-lelo-soraya.webp",
    "descripcion": "Doble motor silencioso con 12 patrones de vibración y punta esculpida de precisión. Carga USB magnética con hasta 4 horas de autonomía continua."
  },
  {
    "id": "vs-004",
    "nombre": "Lovense Lush 3 — Vibrador Interactivo Controlado por App",
    "marca": "Lovense",
    "categoria": "bienestar-femenino",
    "categoriaLabel": "Bienestar Femenino",
    "precio": 489.0,
    "precioAnterior": 530.0,
    "badge": "Control Larga Distancia",
    "material": "Silicona grado médico ultra silenciosa (43 dB)",
    "impermeable": "100% Sumergible (IPX7)",
    "garantia": "1 año garantía oficial Lovense",
    "imagen": "assets/img/prod-lovense-lush3.webp",
    "descripcion": "Antena Bluetooth mejorada de largo alcance y batería de hasta 5 horas. Sincronizable con música y controlable en pareja desde cualquier lugar mediante la app Lovense Remote."
  },
  {
    "id": "vs-005",
    "nombre": "We-Vibe Chorus — Vibrador de Pareja con Control Remoto y App",
    "marca": "We-Vibe",
    "categoria": "parejas",
    "categoriaLabel": "Para Parejas",
    "precio": 630.0,
    "precioAnterior": 690.0,
    "badge": "Control App",
    "material": "Silicona ultra suave grado médico",
    "impermeable": "100% Sumergible (IPX7)",
    "garantia": "2 años de garantía oficial",
    "imagen": "assets/img/prod-wevibe.webp",
    "descripcion": "Diseño anatómico ajustable al cuerpo de cada pareja. Incluye control remoto Squeeze sensible a la presión y conectividad con la app We-Connect para control a distancia."
  },
  {
    "id": "vs-006",
    "nombre": "We-Vibe Pivot — Anillo Vibrador Recargable para Parejas",
    "marca": "We-Vibe",
    "categoria": "parejas",
    "categoriaLabel": "Para Parejas",
    "precio": 395.0,
    "precioAnterior": 440.0,
    "badge": "Parejas",
    "material": "Silicona flexible libre de BPA y ftalatos",
    "impermeable": "100% Sumergible (IPX7)",
    "garantia": "2 años de garantía We-Vibe",
    "imagen": "assets/img/prod-wevibe-pivot.webp",
    "descripcion": "Anillo elástico con 10 modos de vibración profunda diseñados para prolongar y potenciar la intimidad compartida. Compatible con la aplicación We-Connect."
  },
  {
    "id": "vs-007",
    "nombre": "Box Boutique Velvet Secret — Edición Regalo Discreta",
    "marca": "Velvet Secret",
    "categoria": "parejas",
    "categoriaLabel": "Para Parejas",
    "precio": 145.0,
    "precioAnterior": 170.0,
    "badge": "Ideal Regalo",
    "material": "Caja rígida de lujo con cierre magnético y satén",
    "impermeable": "Presentación sellada con garantía de privacidad",
    "garantia": "Envío 100% discreto sin logos",
    "imagen": "assets/img/prod-kit-parejas.webp",
    "descripcion": "Presentación de regalo curada para experiencias sensoriales en pareja en caja negra de alta densidad con acabado dorado."
  },
  {
    "id": "vs-008",
    "nombre": "TENGA Flip Zero EV — Estimulador Masculino Reutilizable",
    "marca": "TENGA",
    "categoria": "bienestar-masculino",
    "categoriaLabel": "Bienestar Masculino",
    "precio": 490.0,
    "precioAnterior": 540.0,
    "badge": "Ingeniería Japonesa",
    "material": "Elastómero termoplástico higiénico de alta densidad",
    "impermeable": "Apertura abatible para lavado integral",
    "garantia": "Incluye soporte de secado y lubricante",
    "imagen": "assets/img/prod-tenga-flip.webp",
    "descripcion": "Equipado con doble motor vibrante interno, válvula de vacío sin costuras y estructura abatible que facilita su limpieza y secado higiénico."
  },
  {
    "id": "vs-009",
    "nombre": "Fleshlight Flight Pilot — Entrenador Texturizado Discreto",
    "marca": "Fleshlight",
    "categoria": "bienestar-masculino",
    "categoriaLabel": "Bienestar Masculino",
    "precio": 340.0,
    "precioAnterior": 385.0,
    "badge": "Compacto",
    "material": "SuperSkin hipoalergénico patentado sin ftalatos",
    "impermeable": "Fácil limpieza con agua tibia",
    "garantia": "Producto original sellado USA",
    "imagen": "assets/img/prod-fleshlight-pilot.webp",
    "descripcion": "Carcasa compacta de diseño minimalista en tono oscuro con canal interno texturizado y regulador de succión en la base para personalizar la intensidad."
  },
  {
    "id": "vs-010",
    "nombre": "LELO Hugo — Masajeador Prostático con Control Remoto",
    "marca": "LELO",
    "categoria": "bienestar-masculino",
    "categoriaLabel": "Bienestar Masculino",
    "precio": 650.0,
    "precioAnterior": null,
    "badge": "Doble Motor",
    "material": "Silicona suave grado médico aprobada por FDA",
    "impermeable": "100% Sumergible (IPX7)",
    "garantia": "1 año garantía oficial LELO",
    "imagen": "assets/img/prod-lelo-hugo.webp",
    "descripcion": "Dos motores independientes en la base y la punta con mando inalámbrico SenseMotion que responde al movimiento de la mano."
  },
  {
    "id": "vs-011",
    "nombre": "Durex Naturals Pure — Gel Lubricante Íntimo Base Agua 100 ml",
    "marca": "Durex",
    "categoria": "lubricantes",
    "categoriaLabel": "Lubricantes y Aceites",
    "precio": 42.0,
    "precioAnterior": 49.0,
    "badge": "100% Natural",
    "material": "Fórmula base agua pH fisiológico sin fragancias",
    "impermeable": "Compatible con látex y silicona",
    "garantia": "Registro sanitario vigente",
    "imagen": "assets/img/prod-lubricante-durex.webp",
    "descripcion": "Elaborado con ingredientes de origen 100% natural, sin colorantes ni perfumes artificiales. Apto para uso con preservativos de látex y dispositivos de silicona."
  },
  {
    "id": "vs-012",
    "nombre": "Sliquid Naturals H2O — Lubricante Íntimo Vegano (125 ml)",
    "marca": "Sliquid",
    "categoria": "lubricantes",
    "categoriaLabel": "Lubricantes y Aceites",
    "precio": 78.0,
    "precioAnterior": 88.0,
    "badge": "Sin Glicerina",
    "material": "Base agua pura libre de glicerina, parabenos y aromas",
    "impermeable": "Seguro para juguetes de silicona y látex",
    "garantia": "Importado USA",
    "imagen": "assets/img/prod-sliquid-h2o.webp",
    "descripcion": "Fórmula hipoalergénica recomendada por especialistas para pieles sensibles. Textura natural de larga duración que no deja sensación pegajosa."
  },
  {
    "id": "vs-013",
    "nombre": "Kama Sutra Oil of Love — Aceite Térmico de Masaje (100 ml)",
    "marca": "Kama Sutra",
    "categoria": "lubricantes",
    "categoriaLabel": "Lubricantes y Aceites",
    "precio": 89.0,
    "precioAnterior": null,
    "badge": "Efecto Calor",
    "material": "Extractos botánicos comestibles de vainilla y miel",
    "impermeable": "Soluble en agua, no mancha sábanas",
    "garantia": "Producto original importado",
    "imagen": "assets/img/prod-aceite-kama.webp",
    "descripcion": "Aceite de masaje sensual que genera una suave sensación de calidez al contacto con el aliento. Aroma delicado y textura sedosa no grasa."
  },
  {
    "id": "vs-014",
    "nombre": "Shunga Toko Aqua — Lubricante Sedoso Premium (165 ml)",
    "marca": "Shunga",
    "categoria": "lubricantes",
    "categoriaLabel": "Lubricantes y Aceites",
    "precio": 110.0,
    "precioAnterior": 125.0,
    "badge": "Calidad Canadá",
    "material": "Fórmula ultra deslizante base agua sin manchas",
    "impermeable": "Compatible con preservativos y accesorios",
    "garantia": "Sellado original Shunga Erotic Art",
    "imagen": "assets/img/prod-shunga-tokimeki.webp",
    "descripcion": "Lubricante de textura aterciopelada enriquecido con ingredientes hidratantes que prolongan la suavidad sin irritar."
  },
  {
    "id": "vs-015",
    "nombre": "Durex Invisible Extra Sensitivo — Caja x 12 Preservativos",
    "marca": "Durex",
    "categoria": "lubricantes",
    "categoriaLabel": "Lubricantes y Aceites",
    "precio": 38.0,
    "precioAnterior": 45.0,
    "badge": "Ultra Delgado",
    "material": "Látex de caucho natural ultra fino lubricado",
    "impermeable": "Testado dermatológicamente 100%",
    "garantia": "Vencimiento largo vigente",
    "imagen": "assets/img/prod-durex-invisible.webp",
    "descripcion": "Los preservativos más delgados de la línea Durex, diseñados para maximizar la sensibilidad manteniendo el más alto estándar de protección."
  },
  {
    "id": "vs-016",
    "nombre": "Conjunto Lencería Encaje Floral & Satén — Noir Rose",
    "marca": "Velvet Atelier",
    "categoria": "lenceria",
    "categoriaLabel": "Lencería",
    "precio": 115.0,
    "precioAnterior": 139.0,
    "badge": "Tallas S / M / L",
    "material": "Encaje elástico francés (88% poliamida, 12% elastano)",
    "impermeable": "Lavado delicado a mano",
    "garantia": "Empaque sellado higiénico",
    "imagen": "assets/img/prod-lenceria-seda.webp",
    "descripcion": "Babydoll en satén borgoña con escote en encaje floral translúcido y tirantes finos regulables."
  },
  {
    "id": "vs-017",
    "nombre": "Conjunto Encaje Carmesí Pasión Velvet",
    "marca": "Velvet Atelier",
    "categoria": "lenceria",
    "categoriaLabel": "Lencería",
    "precio": 149.0,
    "precioAnterior": 179.0,
    "badge": "Tallas S / M / L / XL",
    "tallas": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Encaje floral rojo carmesí con tirantes ajustables y liguero",
    "impermeable": "Lavado delicado a mano",
    "garantia": "Empaque sellado higiénico",
    "imagen": "assets/img/prod-lenceria-carmesi.webp",
    "descripcion": "Conjunto de tres piezas en encaje floral rojo carmesí con tirantes regulables y liguero de ajuste delicado. Disponible en tallas S, M, L y XL."
  },
  {
    "id": "vs-018",
    "nombre": "Bodysuit Transparencia & Encaje Nocturne Noir",
    "marca": "Velvet Atelier",
    "categoria": "lenceria",
    "categoriaLabel": "Lencería",
    "precio": 169.0,
    "precioAnterior": 195.0,
    "badge": "Tallas S / M / L / XL",
    "tallas": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Malla translúcida negra y bordado floral elástico",
    "impermeable": "Lavado delicado a mano",
    "garantia": "Empaque sellado higiénico",
    "imagen": "assets/img/prod-bodysuit-nocturne.webp",
    "descripcion": "Bodysuit negro de malla translúcida con bordado floral, escote profundo en V y corte anatómico de alto impacto. Disponible en tallas S, M, L y XL."
  },
  {
    "id": "vs-019",
    "nombre": "Babydoll Satén & Encaje Seducción Midnight",
    "marca": "Velvet Atelier",
    "categoria": "lenceria",
    "categoriaLabel": "Lencería",
    "precio": 139.0,
    "precioAnterior": 165.0,
    "badge": "Tallas S / M / L / XL",
    "tallas": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Satén fluido negro con ribetes de encaje francés",
    "impermeable": "Lavado delicado a mano",
    "garantia": "Empaque sellado higiénico",
    "imagen": "assets/img/prod-babydoll-midnight.webp",
    "descripcion": "Babydoll en satén negro de caída fluida con ribetes de encaje francés y aberturas laterales provocativas. Disponible en tallas S, M, L y XL."
  },
  {
    "id": "vs-020",
    "nombre": "Set Liguero Esmeralda Empress Silk",
    "marca": "Velvet Atelier",
    "categoria": "lenceria",
    "categoriaLabel": "Lencería",
    "precio": 179.0,
    "precioAnterior": 210.0,
    "badge": "Tallas S / M / L / XL",
    "tallas": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Satén verde esmeralda y encaje negro de alta elasticidad",
    "impermeable": "Lavado delicado a mano",
    "garantia": "Empaque sellado higiénico",
    "imagen": "assets/img/prod-set-esmeralda.webp",
    "descripcion": "Conjunto de lujo en satén verde esmeralda y encaje negro compuesto por bralette, panty, liguero y medias altas. Disponible en tallas S, M, L y XL."
  },
  {
    "id": "vs-021",
    "nombre": "Conjunto Arnés & Terciopelo Bordeaux Desire",
    "marca": "Velvet Atelier",
    "categoria": "lenceria",
    "categoriaLabel": "Lencería",
    "precio": 159.0,
    "precioAnterior": 189.0,
    "badge": "Tallas S / M / L / XL",
    "tallas": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Terciopelo borgoña, encaje traslúcido y tiras estilo arnés",
    "impermeable": "Lavado delicado a mano",
    "garantia": "Empaque sellado higiénico",
    "imagen": "assets/img/prod-set-bordeaux.webp",
    "descripcion": "Set en terciopelo vino borgoña y encaje traslúcido con tiras estilo arnés y herrajes en tono dorado. Disponible en tallas S, M, L y XL."
  },
  {
    "id": "vs-022",
    "nombre": "Conjunto Tul Perla Bridal Temptation",
    "marca": "Velvet Atelier",
    "categoria": "lenceria",
    "categoriaLabel": "Lencería",
    "precio": 165.0,
    "precioAnterior": 195.0,
    "badge": "Tallas S / M / L / XL",
    "tallas": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Tul transparente perla con encaje bordado y ligas",
    "impermeable": "Lavado delicado a mano",
    "garantia": "Empaque sellado higiénico",
    "imagen": "assets/img/prod-set-perla.webp",
    "descripcion": "Conjunto blanco perla en tul transparente con bordados sutiles y ligas estilizadas para ocasiones especiales. Disponible en tallas S, M, L y XL."
  },
  {
    "id": "vs-023",
    "nombre": "LELO Sona 2 Cruise — Masajeador Sónico de Onda Profunda",
    "marca": "LELO",
    "categoria": "bienestar-femenino",
    "categoriaLabel": "Bienestar Femenino",
    "precio": 590.0,
    "precioAnterior": 650.0,
    "badge": "SenSonic",
    "material": "Silicona biocompatible aprobada por FDA y ABS",
    "impermeable": "100% Sumergible (IPX7)",
    "garantia": "1 año garantía LELO",
    "imagen": "assets/img/prod-lelo-sona2.webp",
    "descripcion": "Masajeador sónico de ondas de presión sin contacto con 12 intensidades, tecnología Cruise Control que mantiene la potencia constante y acabado borgoña con detalles dorados."
  },
  {
    "id": "vs-024",
    "nombre": "Lovense Nora — Vibrador Conejo Rotatorio Controlado por App",
    "marca": "Lovense",
    "categoria": "bienestar-femenino",
    "categoriaLabel": "Bienestar Femenino",
    "precio": 520.0,
    "precioAnterior": 575.0,
    "badge": "Rotación + App",
    "material": "Silicona grado médico hipoalergénica",
    "impermeable": "100% Sumergible (IPX7)",
    "garantia": "1 año garantía oficial Lovense",
    "imagen": "assets/img/prod-lovense-nora.webp",
    "descripcion": "Doble estimulación con cabezal giratorio y vibrador externo para una experiencia intensa y controlable a distancia o en pareja mediante la app Lovense Remote."
  },
  {
    "id": "vs-025",
    "nombre": "Womanizer Liberty — Estimulador Clitorial Compacto de Viaje",
    "marca": "Womanizer",
    "categoria": "bienestar-femenino",
    "categoriaLabel": "Bienestar Femenino",
    "precio": 369.0,
    "precioAnterior": 415.0,
    "badge": "Viaje Discreto",
    "material": "Silicona médica suave y ABS con tapa magnética",
    "impermeable": "100% Sumergible (IPX7)",
    "garantia": "5 años de garantía oficial",
    "imagen": "assets/img/prod-womanizer-liberty.webp",
    "descripcion": "Tecnología Pleasure Air en formato compacto con 6 niveles de intensidad, cierre magnético higiénico y diseño elegante en tono borgoña y dorado."
  },
  {
    "id": "vs-026",
    "nombre": "LELO F1S V2 — Consola Masculina de Doble Motor & Sensores",
    "marca": "LELO",
    "categoria": "bienestar-masculino",
    "categoriaLabel": "Bienestar Masculino",
    "precio": 749.0,
    "precioAnterior": 820.0,
    "badge": "Doble Motor",
    "material": "Aleación de aluminio anodizado y silicona líquida ultrasuave",
    "impermeable": "Resistente al agua (IPX6)",
    "garantia": "1 año garantía oficial LELO",
    "imagen": "assets/img/prod-lelo-f1s.webp",
    "descripcion": "Consola masculina de alto rendimiento con doble motor SenSonic, sensores integrados de presión y velocidad y conectividad Bluetooth para control inteligente."
  },
  {
    "id": "vs-027",
    "nombre": "Lovense Max 2 — Masturbador Masculino Interactivo con Contracción",
    "marca": "Lovense",
    "categoria": "bienestar-masculino",
    "categoriaLabel": "Bienestar Masculino",
    "precio": 540.0,
    "precioAnterior": 599.0,
    "badge": "Contracción 360°",
    "material": "Material de textura realista libre de ftalatos y carcasa ABS",
    "impermeable": "Manguito desmontable de fácil limpieza",
    "garantia": "1 año garantía oficial Lovense",
    "imagen": "assets/img/prod-lovense-max2.webp",
    "descripcion": "Sistema de contracción aérea de 360 grados con válvula de succión regulable y sincronización interactiva a distancia desde la app Lovense Remote."
  },
  {
    "id": "vs-028",
    "nombre": "TENGA SVR Plus — Anillo Vibrador Recargable de Alta Potencia",
    "marca": "TENGA",
    "categoria": "bienestar-masculino",
    "categoriaLabel": "Bienestar Masculino",
    "precio": 189.0,
    "precioAnterior": 220.0,
    "badge": "Recargable USB",
    "material": "Silicona elástica de grado médico y ABS",
    "impermeable": "Sumergible hasta 50 cm",
    "garantia": "Incluye estuche de viaje y cargador USB",
    "imagen": "assets/img/prod-tenga-svr.webp",
    "descripcion": "Anillo vibrador elástico de alta potencia con 5 intensidades y 2 patrones rítmicos, diseñado para mayor firmeza, resistencia y estimulación compartida."
  }
];

let productsCatalog = [...FALLBACK_PRODUCTS];
let cart = [];
try {
  cart = JSON.parse(safeStorage.get('velvet_secret_cart', '[]')) || [];
} catch (_) {
  cart = [];
}

let currentCategory = 'all';
let searchQuery = '';

function formatPEN(value) {
  return `${STORE_CONFIG.currency} ${Number(value).toFixed(2)}`;
}

function saveCart() {
  safeStorage.set('velvet_secret_cart', JSON.stringify(cart));
  updateCartUI();
}

async function loadProducts() {
  renderProducts();
  try {
    const response = await fetch('data/productos.json');
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        productsCatalog = data;
        renderProducts();
      }
    }
  } catch (_) {}
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const countLabel = document.getElementById('catalogResultsCount');
  if (!grid) return;

  const filtered = productsCatalog.filter((item) => {
    const matchesCat = currentCategory === 'all' || item.categoria === currentCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.nombre.toLowerCase().includes(q) ||
      item.marca.toLowerCase().includes(q) ||
      item.descripcion.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (countLabel) {
    countLabel.textContent = `Mostrando ${filtered.length} de ${productsCatalog.length} productos originales con fotografía real`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="bi bi-search fs-1 text-secondary d-block mb-2"></i>
        <h3 class="h5 text-white">No encontramos productos con ese filtro</h3>
        <p class="text-secondary small">Prueba con otra palabra clave o selecciona "Todos (16)".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((prod, idx) => `
    <article class="col-sm-6 col-lg-3 product-card-animated" style="--card-delay: ${Math.min(idx * 55, 440)}ms;">
      <div class="product-card h-100 d-flex flex-column">
        <div class="product-img-wrap">
          <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy" width="400" height="400">
          ${prod.badge ? `<span class="badge bg-danger position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill shadow-sm">${prod.badge}</span>` : ''}
          <button type="button" class="btn btn-dark btn-sm rounded-circle position-absolute top-0 end-0 m-3 quick-view-btn" data-id="${prod.id}" title="Ver ficha técnica" aria-label="Ver detalles de ${prod.nombre}">
            <i class="bi bi-eye"></i>
          </button>
        </div>

        <div class="p-4 d-flex flex-column flex-grow-1">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="brand-tag">${prod.marca}</span>
            <span class="small text-secondary">${prod.categoriaLabel}</span>
          </div>
          <h3 class="h6 fw-bold text-white mb-2">${prod.nombre}</h3>
          <p class="small text-secondary mb-3 flex-grow-1">${prod.descripcion.slice(0, 95)}...</p>

          <div class="d-flex align-items-baseline gap-2 mb-3">
            <span class="fs-5 fw-bold text-white">${formatPEN(prod.precio)}</span>
            ${prod.precioAnterior ? `<span class="small text-secondary text-decoration-line-through">${formatPEN(prod.precioAnterior)}</span>` : ''}
          </div>

          <div class="d-flex gap-2">
            <button type="button" class="btn btn-velvet-primary btn-shine flex-grow-1 py-2 add-to-cart-btn" data-id="${prod.id}">
              <i class="bi bi-bag-plus me-1"></i> Agregar
            </button>
            <button type="button" class="btn btn-outline-light rounded-pill px-3 quick-view-btn" data-id="${prod.id}">
              Ficha
            </button>
          </div>
        </div>
      </div>
    </article>
  `).join('');

  attachProductListeners();
}

function attachProductListeners() {
  document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.id));
  });

  document.querySelectorAll('.quick-view-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProductModal(btn.dataset.id));
  });
}

function addToCart(productId, selectedSize = null) {
  const product = productsCatalog.find((p) => p.id === productId);
  if (!product) return;

  const hasSizes = Array.isArray(product.tallas) && product.tallas.length > 0;
  const sizeToUse = hasSizes ? (selectedSize || product.tallas[0]) : null;
  const cartKey = sizeToUse ? `${product.id}__${sizeToUse}` : product.id;

  const existing = cart.find((item) => (item.cartKey || item.id) === cartKey);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      cartKey: cartKey,
      id: product.id,
      talla: sizeToUse,
      nombre: product.nombre,
      marca: product.marca,
      precio: product.precio,
      imagen: product.imagen,
      qty: 1
    });
  }

  saveCart();
  if (typeof window.triggerCartBadgeBump === 'function') {
    window.triggerCartBadgeBump();
  }

  const cartEl = document.getElementById('cartOffcanvas');
  if (cartEl && typeof bootstrap !== 'undefined') {
    bootstrap.Offcanvas.getOrCreateInstance(cartEl).show();
  }
}

function updateQuantity(cartOrProductId, delta) {
  const idx = cart.findIndex((item) => (item.cartKey || item.id) === cartOrProductId);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
}

function updateCartUI() {
  const badgeEl = document.getElementById('cartCountBadge');
  const itemsContainer = document.getElementById('cartItemsContainer');
  const subtotalEl = document.getElementById('cartSubtotal');
  const shippingEl = document.getElementById('cartShipping');
  const totalEl = document.getElementById('cartTotal');

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  if (badgeEl) badgeEl.textContent = totalItems;
  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="text-center py-5 text-secondary">
        <i class="bi bi-bag-heart fs-1 d-block mb-2"></i>
        <p class="mb-0">Tu bolsa discreta está vacía.</p>
      </div>
    `;
    subtotalEl.textContent = formatPEN(0);
    shippingEl.textContent = formatPEN(0);
    totalEl.textContent = formatPEN(0);
    return;
  }

  const subtotal = cart.reduce((acc, item) => acc + item.precio * item.qty, 0);
  const shipping = subtotal >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.shippingCost;
  const total = subtotal + shipping;

  itemsContainer.innerHTML = cart.map((item) => {
    const key = item.cartKey || item.id;
    return `
    <div class="d-flex gap-3 align-items-center p-3 rounded-4 mb-2" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);">
      <img src="${item.imagen}" alt="${item.nombre}" width="64" height="64" class="rounded-3 object-fit-cover">
      <div class="flex-grow-1">
        <span class="small text-gold fw-bold d-block">${item.marca}${item.talla ? ` • Talla ${item.talla}` : ''}</span>
        <strong class="small text-white d-block mb-1">${item.nombre}</strong>
        <span class="small text-light">${formatPEN(item.precio)} c/u</span>
      </div>
      <div class="d-flex align-items-center gap-1">
        <button type="button" class="btn btn-sm btn-outline-light px-2 qty-minus-btn" data-id="${key}" aria-label="Disminuir cantidad">-</button>
        <span class="px-2 fw-bold text-white">${item.qty}</span>
        <button type="button" class="btn btn-sm btn-outline-light px-2 qty-plus-btn" data-id="${key}" aria-label="Aumentar cantidad">+</button>
      </div>
    </div>
  `}).join('');

  subtotalEl.textContent = formatPEN(subtotal);
  shippingEl.textContent = shipping === 0 ? 'GRATIS (Envío discreto)' : formatPEN(shipping);
  totalEl.textContent = formatPEN(total);

  itemsContainer.querySelectorAll('.qty-minus-btn').forEach((btn) => {
    btn.addEventListener('click', () => updateQuantity(btn.dataset.id, -1));
  });
  itemsContainer.querySelectorAll('.qty-plus-btn').forEach((btn) => {
    btn.addEventListener('click', () => updateQuantity(btn.dataset.id, 1));
  });
}

function openProductModal(productId) {
  const prod = productsCatalog.find((p) => p.id === productId);
  if (!prod) return;

  document.getElementById('modalProductImg').src = prod.imagen;
  document.getElementById('modalProductBrand').textContent = `${prod.marca} • ${prod.categoriaLabel}`;
  document.getElementById('modalProductTitle').textContent = prod.nombre;
  document.getElementById('modalProductPrice').textContent = formatPEN(prod.precio);
  document.getElementById('modalProductDesc').textContent = prod.descripcion;
  document.getElementById('modalProductMaterial').textContent = prod.material;
  document.getElementById('modalProductWaterproof').textContent = prod.impermeable;
  document.getElementById('modalProductWarranty').textContent = prod.garantia;

  let sizeSelectorWrap = document.getElementById('modalSizeSelectorWrap');
  const modalAddBtn = document.getElementById('modalAddToCartBtn');

  if (!sizeSelectorWrap && modalAddBtn && modalAddBtn.parentNode) {
    sizeSelectorWrap = document.createElement('div');
    sizeSelectorWrap.id = 'modalSizeSelectorWrap';
    sizeSelectorWrap.className = 'mb-3';
    modalAddBtn.parentNode.insertBefore(sizeSelectorWrap, modalAddBtn);
  }

  let selectedSize = Array.isArray(prod.tallas) && prod.tallas.length > 0 ? prod.tallas[0] : null;

  if (sizeSelectorWrap) {
    if (Array.isArray(prod.tallas) && prod.tallas.length > 0) {
      sizeSelectorWrap.innerHTML = `
        <label class="form-label small text-gold fw-semibold d-block mb-2">Selecciona tu talla:</label>
        <div class="d-flex flex-wrap gap-2" id="modalSizeButtons">
          ${prod.tallas.map((t, i) => `
            <button type="button" class="btn btn-sm ${i === 0 ? 'btn-danger' : 'btn-outline-light'} px-3 py-1 rounded-pill modal-size-btn" data-size="${t}">${t}</button>
          `).join('')}
        </div>
      `;
      sizeSelectorWrap.querySelectorAll('.modal-size-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSize = btn.dataset.size;
          sizeSelectorWrap.querySelectorAll('.modal-size-btn').forEach((b) => {
            b.classList.remove('btn-danger');
            b.classList.add('btn-outline-light');
          });
          btn.classList.remove('btn-outline-light');
          btn.classList.add('btn-danger');
        });
      });
    } else {
      sizeSelectorWrap.innerHTML = '';
    }
  }

  modalAddBtn.onclick = () => addToCart(prod.id, selectedSize);

  const modalEl = document.getElementById('productDetailModal');
  if (modalEl && typeof bootstrap !== 'undefined') {
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const ageGate = document.getElementById('ageGateOverlay');
  if (ageGate && safeStorage.get('velvet_age_verified') === 'true') {
    enterBoutiqueStore(true);
  }

  const confirmBtn = document.getElementById('confirmAgeBtn');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', enterBoutiqueStore);
  }

  loadProducts();
  updateCartUI();

  document.querySelectorAll('.category-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.category-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      currentCategory = chip.dataset.category;
      renderProducts();
    });
  });

  const searchInput = document.getElementById('catalogSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  const checkoutForm = document.getElementById('whatsappCheckoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (cart.length === 0) return;

      const customerName = document.getElementById('orderCustomerName').value.trim() || 'Cliente';
      const deliveryDistrict = document.getElementById('orderDistrict').value.trim() || 'Por coordinar';
      const paymentMethod = document.getElementById('orderPayment').value;

      const subtotal = cart.reduce((acc, item) => acc + item.precio * item.qty, 0);
      const shipping = subtotal >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.shippingCost;
      const total = subtotal + shipping;

      const itemsLines = cart.map((item) => `• ${item.qty}x ${item.nombre}${item.talla ? ` [Talla ${item.talla}]` : ''} (${formatPEN(item.precio * item.qty)})`);

      const message = [
        `Hola *${STORE_CONFIG.storeName}*, deseo realizar un pedido con *empaque 100% discreto*:`,
        ``,
        ...itemsLines,
        ``,
        `• *Subtotal:* ${formatPEN(subtotal)}`,
        `• *Envío discreto:* ${shipping === 0 ? 'GRATIS' : formatPEN(shipping)}`,
        `• *Total a pagar:* ${formatPEN(total)}`,
        `• *Nombre / Alias:* ${customerName}`,
        `• *Ciudad / Distrito:* ${deliveryDistrict}`,
        `• *Medio de pago:* ${paymentMethod}`
      ].join('\n');

      const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
