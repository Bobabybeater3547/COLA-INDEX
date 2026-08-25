const STORAGE_KEY = "cola-index-v1";

const CATALOG = [
  { name: "Coca-Cola", color: "#ee3a31", ink: "#ffffff", varieties: [
    ["Original Taste · Japan", 45], ["Original Taste · Europe", 42], ["Original Taste · US", 39.5],
    ["Mexico cane sugar", 42.3], ["Zero Sugar", 0], ["Diet Coke / Light", 0],
    ["Cherry · US", 42.3], ["Vanilla · US", 42.3], ["Caffeine Free · US", 39.5], ["Life · Europe", 26.8],
  ] },
  { name: "Pepsi", color: "#147bb1", ink: "#ffffff", varieties: [
    ["Regular · US", 42.3], ["Zero Sugar / Max", 0], ["Diet Pepsi", 0], ["Wild Cherry · US", 45.1],
    ["Lime", 43], ["Nitro", 42],
  ] },
  { name: "Dr Pepper", color: "#74151a", ink: "#ffffff", varieties: [
    ["Original · US", 42.3], ["Zero Sugar", 0], ["Diet", 0], ["Cherry", 42], ["Cream Soda", 42],
  ] },
  { name: "RC Cola", color: "#2c57a6", ink: "#ffffff", varieties: [["Original", 44], ["Diet", 0]] },
  { name: "Fritz-Kola", color: "#17191a", ink: "#ffffff", varieties: [["Original", 43], ["Superzero", 0], ["Sugar Free", 0]] },
  { name: "Afri-Cola", color: "#272a2c", ink: "#ffffff", varieties: [["Original", 43], ["Sugar Free", 0]] },
  { name: "Fentimans", color: "#7c8f47", ink: "#ffffff", varieties: [["Curiosity Cola", 39], ["Cherry Cola", 39]] },
  { name: "Boylan", color: "#825234", ink: "#ffffff", varieties: [["Cane Cola", 45], ["Diet Cane Cola", 0]] },
  { name: "Jarritos", color: "#77a946", ink: "#10151f", varieties: [["Mexican Cola", 42]] },
  { name: "Store / local brand", color: "#d5ee75", ink: "#10151f", varieties: [["Classic", 42], ["Zero", 0], ["Custom", 42]] },
  { name: "Other / custom", color: "#b9d5e5", ink: "#10151f", varieties: [["Custom classic", 42], ["Custom zero", 0]] },
];

const CONTAINERS = [
  { id: "can", name: "Can", sizes: [[190, "190 ml · mini"], [250, "250 ml · slim"], [330, "330 ml"], [350, "350 ml · Japan"], [355, "355 ml · 12 oz"], [473, "473 ml · 16 oz"], [500, "500 ml"]] },
  { id: "glass-bottle", name: "Glass bottle", sizes: [[200, "200 ml"], [237, "237 ml · 8 oz"], [250, "250 ml"], [330, "330 ml"], [355, "355 ml"]] },
  { id: "pet-bottle", name: "PET bottle", sizes: [[280, "280 ml"], [300, "300 ml"], [500, "500 ml"], [591, "591 ml · 20 oz"], [710, "710 ml · 24 oz"], [1000, "1 L"], [1250, "1.25 L"], [1500, "1.5 L"], [2000, "2 L"]] },
  { id: "fountain-cup", name: "Fountain cup", sizes: [] },
  { id: "japan-mini", name: "Japan mini", sizes: [[160, "160 ml"], [190, "190 ml"], [250, "250 ml"], [280, "280 ml"], [300, "300 ml"]] },
  { id: "custom", name: "Custom", sizes: [[350, "Custom size"]] },
];

const FOUNTAIN_PROFILES = {
  "burger-king-us": {
    name: "Burger King · USA",
    shortName: "BK USA reference",
    note: "Official no-ice serving volumes. Regular and Mega are the app’s simpler names for Burger King’s Medium and King sizes.",
    source: "https://origin.bk.com/pdfs/nutrition.pdf",
    sizes: [[473, "Small · 16 oz"], [591, "Regular · 20 oz"], [858, "Large · 29 oz"], [1124, "Mega · 38 oz"]],
  },
  "mcdonalds-uae": {
    name: "McDonald’s · UAE",
    shortName: "McDonald’s UAE reference",
    note: "Official published cup references. Actual liquid depends on the ice and fill at the restaurant.",
    source: "https://www.mcdonalds.com/content/dam/sites/ArabiaGWS/english/Feature-Callout/Desktop/AllergensGuide.pdf?m=",
    sizes: [[355, "Small · 12 oz"], [473, "Regular · 16 oz"], [621, "Medium · 21 oz"], [887, "Large · 30 oz"]],
  },
  "kfc-canada": {
    name: "KFC · Canada",
    shortName: "KFC Canada reference",
    note: "KFC Canada publishes Regular 20 oz and Large 32 oz fountain choices. Small and Mega are not published for this market.",
    source: "https://www.kfc.ca/nutrition-allergen",
    sizes: [[591, "Regular · 20 oz"], [946, "Large · 32 oz"]],
  },
  "japan-manual": {
    name: "Japan · enter the fill",
    shortName: "Japan · measured fill",
    note: "McDonald’s Japan and KFC Japan publish S/M/L, and Burger King Japan publishes Big as twice M, but none publishes dependable millilitres. Choose the label, then enter your measured or receipt value.",
    source: "https://www.mcdonalds.co.jp/products/3150/",
    custom: true,
    sizes: [[0, "Small"], [0, "Regular"], [0, "Large"], [0, "Mega"]],
  },
  custom: {
    name: "Other restaurant / market",
    shortName: "Custom fountain",
    note: "Use the size name you were given and enter the best millilitre value you have.",
    source: "",
    custom: true,
    sizes: [[0, "Small"], [0, "Regular"], [0, "Large"], [0, "Mega"]],
  },
};

const ICE_LABELS = { none: "No ice", light: "Light ice", regular: "Regular ice", extra: "Extra ice" };
const ICE_FACTORS = { none: 1, light: .92, regular: .82, extra: .70 };
const SEASON_MONTHS = { all: [0,1,2,3,4,5,6,7,8,9,10,11], winter: [11,0,1], spring: [2,3,4], summer: [5,6,7], autumn: [8,9,10] };
const FORMAT_COLORS = ["#ee3a31", "#bad9ea", "#d5ee75", "#fbaf40", "#9b6cc0", "#5cc3a5", "#f181b1", "#d7d7d2", "#6574b8"];
const PRODUCT_API = "https://world.openfoodfacts.org";
const OFFICIAL_ART = {
  "can|Coca-Cola|Original Taste · Japan": "https://www.coca-cola.com/content/dam/onexp/ae/en/brands/coca-cola-original-taste/coca_cola_original.png",
  "can|Coca-Cola|Original Taste · Europe": "https://www.coca-cola.com/content/dam/onexp/ae/en/brands/coca-cola-original-taste/coca_cola_original.png",
  "can|Coca-Cola|Original Taste · US": "https://www.coca-cola.com/content/dam/onexp/ae/en/brands/coca-cola-original-taste/coca_cola_original.png",
  "can|Coca-Cola|Zero Sugar": "https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-original/product-img-kozs.jpg",
  "can|Coca-Cola|Diet Coke / Light": "https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-original/product-img-diet-coke.jpg",
  "can|Coca-Cola|Cherry · US": "https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-original/product-img-cherry.jpg",
  "can|Coca-Cola|Vanilla · US": "https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-original/product-img-vanilla.jpg",
  "can|Coca-Cola|Caffeine Free · US": "https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-original/en_coca-cola_prod_caffeine%20free_750x750_v1.jpg",
  "pet-bottle|Coca-Cola|Original Taste · Japan": "https://www.coca-cola.com/content/dam/onexp/jp/ja/brands/coca-cola/products/product_coke.png",
  "pet-bottle|Coca-Cola|Original Taste · Europe": "https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-original/en_coca-cola-original-taste-20-oz_750x750_v1.jpg",
  "pet-bottle|Coca-Cola|Original Taste · US": "https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-original/en_coca-cola-original-taste-20-oz_750x750_v1.jpg",
  "pet-bottle|Coca-Cola|Zero Sugar": "https://www.coca-cola.com/content/dam/onexp/jp/ja/brands/coca-cola/products/product_zero_1215.png",
  "glass-bottle|Coca-Cola|Mexico cane sugar": "https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-original/coke-de-mexico.png",
};
const FORMAT_ART = {
  can: OFFICIAL_ART["can|Coca-Cola|Original Taste · Japan"],
  "glass-bottle": OFFICIAL_ART["glass-bottle|Coca-Cola|Mexico cane sugar"],
  "pet-bottle": OFFICIAL_ART["pet-bottle|Coca-Cola|Original Taste · Japan"],
};
const DEMO_IMAGES = {
  "Dr Pepper|Zero Sugar": "https://images.openfoodfacts.org/images/products/007/800/003/5476/front_en.106.200.jpg",
  "Dr Pepper|Cherry": "https://images.openfoodfacts.org/images/products/542/502/741/0123/front_fr.16.200.jpg",
};

const pad = (value) => String(value).padStart(2, "0");
const dateKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const dateFromKey = (key) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d); };
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const byName = (name) => CATALOG.find((brand) => brand.name === name) || CATALOG[CATALOG.length - 1];
const byContainer = (id) => CONTAINERS.find((container) => container.id === id) || CONTAINERS[0];
const byFountainProfile = (id) => FOUNTAIN_PROFILES[id] || FOUNTAIN_PROFILES["burger-king-us"];
const countBy = (items, getter) => items.reduce((counts, item) => { const key = getter(item); counts[key] = (counts[key] || 0) + 1; return counts; }, {});
const topKey = (counts) => Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] || "—";
const formatNumber = (value) => Number(value || 0).toLocaleString();
const escapeHTML = (value) => String(value ?? "").replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
const safeProductImage = (value) => {
  try {
    const url = new URL(value);
    const approvedHost = url.hostname === "images.openfoodfacts.org" || url.hostname.endsWith(".openfoodfacts.org") || url.hostname === "www.coca-cola.com";
    return url.protocol === "https:" && approvedHost ? url.href : "";
  } catch { return ""; }
};

function officialArtFor(brand, variety, container = "can") {
  const artContainer = container === "japan-mini" ? "can" : container;
  return safeProductImage(OFFICIAL_ART[`${artContainer}|${brand}|${variety}`] || "");
}

function imageFromProduct(product) {
  const selected = product?.selected_images?.front?.display;
  const selectedUrl = selected && Object.values(selected).find(Boolean);
  return safeProductImage(selectedUrl || product?.image_front_url || product?.image_front_small_url || "");
}

function parseQuantity(value) {
  const text = String(value || "").toLowerCase().replace(",", ".");
  const matches = [...text.matchAll(/(\d+(?:\.\d+)?)\s*(ml|cl|fl\s*oz|oz|l)\b/g)];
  const match = matches.at(-1);
  if (!match) return null;
  const amount = Number(match[1]);
  const unit = match[2].replace(/\s/g, "");
  if (unit === "ml") return Math.round(amount);
  if (unit === "cl") return Math.round(amount * 10);
  if (unit === "l") return Math.round(amount * 1000);
  return Math.round(amount * 29.5735);
}

function inferContainer(product) {
  const haystack = `${product?.product_name || ""} ${product?.quantity || ""} ${(product?.packaging_tags || []).join(" ")} ${product?.packaging || ""}`.toLowerCase();
  if (/glass|verre/.test(haystack)) return "glass-bottle";
  if (/can|drink-can|cannette|dose|lata/.test(haystack)) return "can";
  if (/cup|gobelet|fountain/.test(haystack)) return "fountain-cup";
  if (/bottle|bouteille|pet|flasche|botella/.test(haystack)) return "pet-bottle";
  return "can";
}

function normalizeProduct(product) {
  const nutriments = product?.nutriments || {};
  const densityValue = nutriments["energy-kcal_100g"] ?? nutriments["energy-kcal_100ml"];
  const density = Number.isFinite(Number(densityValue)) ? Number(densityValue) : null;
  const brandName = String(product?.brands || "Unknown brand").split(",")[0].trim() || "Unknown brand";
  const productName = String(product?.product_name || product?.generic_name || "Unnamed cola").trim();
  const quantity = String(product?.quantity || "").trim();
  return {
    code: String(product?.code || ""), brandName, productName, quantity, density,
    imageUrl: imageFromProduct(product), sizeMl: parseQuantity(quantity), container: inferContainer(product),
    countries: Array.isArray(product?.countries_tags) ? product.countries_tags.map((country) => country.replace(/^en:/, "")).slice(0, 3) : [],
  };
}

function makeEntry({ date, time = "12:00", brand, variety, container, sizeMl, sizeLabel, ice = "none" }) {
  const brandData = byName(brand);
  const density = brandData.varieties.find((item) => item[0] === variety)?.[1] ?? 42;
  return {
    id: uid(), date, time, brand, variety, container, sizeMl, sizeLabel,
    ice, calories: Math.round(density * sizeMl / 100 * ICE_FACTORS[ice]), kcalPer100: density,
    imageUrl: container === "fountain-cup" ? "" : officialArtFor(brand, variety, container) || DEMO_IMAGES[`${brand}|${variety}`] || "",
    dataSource: "Built-in regional estimate",
    fountainProfile: container === "fountain-cup" ? (sizeMl === 887 ? "mcdonalds-uae" : "burger-king-us") : "",
    createdAt: new Date().toISOString(),
  };
}

function demoEntries() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const specs = [
    [0, 1, "Coca-Cola", "Zero Sugar", "can", 350, "350 ml · Japan", "none"],
    [0, 3, "Pepsi", "Regular · US", "pet-bottle", 500, "500 ml", "none"],
    [0, 5, "Coca-Cola", "Original Taste · Japan", "fountain-cup", 591, "Regular · 20 oz", "regular"],
    [0, 5, "Coca-Cola", "Zero Sugar", "can", 190, "190 ml · mini", "none"],
    [0, 8, "Dr Pepper", "Cherry", "can", 355, "355 ml · 12 oz", "none"],
    [0, 11, "Coca-Cola", "Vanilla · US", "can", 330, "330 ml", "light"],
    [0, 14, "Pepsi", "Zero Sugar / Max", "can", 330, "330 ml", "none"],
    [0, 16, "Coca-Cola", "Original Taste · Europe", "glass-bottle", 200, "200 ml", "none"],
    [0, 18, "Coca-Cola", "Original Taste · Japan", "can", 350, "350 ml · Japan", "none"],
    [0, 18, "Coca-Cola", "Zero Sugar", "fountain-cup", 858, "Large · 29 oz", "regular"],
    [0, 21, "Fritz-Kola", "Original", "glass-bottle", 330, "330 ml", "none"],
    [0, Math.min(now.getDate(), 24), "Coca-Cola", "Original Taste · Europe", "can", 330, "330 ml", "none"],
    [1, 2, "Coca-Cola", "Zero Sugar", "pet-bottle", 500, "500 ml", "none"],
    [1, 7, "Pepsi", "Regular · US", "can", 355, "355 ml · 12 oz", "none"],
    [1, 12, "Coca-Cola", "Cherry · US", "can", 330, "330 ml", "none"],
    [1, 17, "Coca-Cola", "Original Taste · US", "fountain-cup", 887, "Large · 30 oz", "extra"],
    [2, 4, "Jarritos", "Mexican Cola", "glass-bottle", 355, "355 ml", "none"],
    [2, 9, "Coca-Cola", "Zero Sugar", "can", 330, "330 ml", "none"],
    [2, 13, "Dr Pepper", "Original · US", "pet-bottle", 591, "591 ml · 20 oz", "none"],
    [2, 22, "Pepsi", "Zero Sugar / Max", "fountain-cup", 591, "Regular · 20 oz", "regular"],
    [3, 6, "Coca-Cola", "Original Taste · Japan", "japan-mini", 190, "190 ml", "none"],
    [3, 10, "Coca-Cola", "Vanilla · US", "can", 355, "355 ml · 12 oz", "none"],
    [4, 3, "Boylan", "Cane Cola", "glass-bottle", 355, "355 ml", "none"],
    [4, 15, "Coca-Cola", "Zero Sugar", "can", 350, "350 ml · Japan", "none"],
    [5, 8, "Pepsi", "Regular · US", "can", 330, "330 ml", "none"],
    [6, 12, "Coca-Cola", "Original Taste · Europe", "pet-bottle", 500, "500 ml", "none"],
  ];
  return specs
    .map(([offset, day, brand, variety, container, sizeMl, sizeLabel, ice], index) => {
      const date = new Date(year, month - offset, day);
      if (date > now) date.setDate(Math.max(1, now.getDate() - index));
      return makeEntry({ date: dateKey(date), time: `${pad(10 + index % 11)}:${index % 2 ? "30" : "05"}`, brand, variety, container, sizeMl, sizeLabel, ice });
    })
    .filter((entry) => dateFromKey(entry.date).getFullYear() === year);
}

function loadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.entries)) {
      if (saved.demo) return { entries: demoEntries(), demo: true };
      const entries = saved.entries.map((entry) => {
        const legacyFountain = ["mcdonalds-cup", "restaurant-glass"].includes(entry.container);
        const migratedContainer = entry.container === "edition" ? "can" : legacyFountain ? "fountain-cup" : entry.container;
        const fountainProfile = entry.fountainProfile || (entry.container === "mcdonalds-cup" ? "japan-manual" : entry.container === "restaurant-glass" ? "custom" : "");
        return { ...entry, container: migratedContainer, fountainProfile, imageUrl: legacyFountain ? "" : entry.imageUrl || officialArtFor(entry.brand, entry.variety, migratedContainer) };
      });
      return { entries, demo: false };
    }
  } catch (error) { console.warn("Could not read saved cola data", error); }
  return { entries: demoEntries(), demo: true };
}

const stored = loadStore();
const state = {
  cursor: new Date(), selectedDate: new Date(), entries: stored.entries, demo: stored.demo,
  statsYear: new Date().getFullYear(), season: "all", container: "can", sizeMl: 330,
  sizeLabel: "330 ml", fountainProfile: "burger-king-us", ice: "none", toastTimer: null, externalProduct: null,
  productSearchCache: new Map(), lastProductSearchAt: 0,
};

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, entries: state.entries, demo: state.demo }));
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function renderDemoBanner() {
  document.querySelector("#demo-banner").hidden = !state.demo;
}

function entriesForDate(key) {
  return state.entries.filter((entry) => entry.date === key).sort((a, b) => a.time.localeCompare(b.time));
}

function chipStyle(entry) {
  const brand = byName(entry.brand);
  return `--chip:${brand.color};--chip-ink:${brand.ink}`;
}

function shortBrand(name) {
  return name.replace("Coca-Cola", "Coke").replace("Store / local brand", "Local").replace("Other / custom", "Custom");
}

function renderCalendar() {
  const grid = document.querySelector("#calendar-grid");
  const year = state.cursor.getFullYear();
  const month = state.cursor.getMonth();
  const first = new Date(year, month, 1);
  const mondayOffset = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - mondayOffset);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const visibleCellCount = mondayOffset + daysInMonth > 35 ? 42 : 35;
  const today = dateKey(new Date());
  const selected = dateKey(state.selectedDate);

  document.querySelector("#month-title").textContent = first.toLocaleDateString("en", { month: "long" });
  document.querySelector("#calendar-year").textContent = year;
  grid.innerHTML = "";

  for (let index = 0; index < visibleCellCount; index += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = dateKey(date);
    const pours = entriesForDate(key);
    const day = document.createElement("button");
    day.type = "button";
    day.className = `calendar-day${date.getMonth() !== month ? " is-outside" : ""}${key === today ? " is-today" : ""}${key === selected ? " is-selected" : ""}`;
    day.dataset.date = key;
    day.setAttribute("aria-label", `${date.toLocaleDateString("en", { month: "long", day: "numeric" })}, ${pours.length} ${pours.length === 1 ? "cola" : "colas"}`);
    const packshots = pours.slice(0, 4).map((entry, packIndex) => {
      const image = safeProductImage(entry.imageUrl);
      const brand = byName(entry.brand);
      return `<span class="product-pack${image ? "" : " image-missing"}" style="--pack-index:${packIndex};--pack-color:${brand.color};--pack-ink:${brand.ink}">${image ? `<img src="${image}" alt="" loading="lazy" />` : ""}<span class="mini-vessel ${byContainer(entry.container).id}"><i>${escapeHTML(shortBrand(entry.brand).slice(0, 4))}</i></span></span>`;
    }).join("");
    const more = pours.length > 4 ? `<span class="pour-count">+${pours.length - 4}</span>` : "";
    const kcal = pours.reduce((sum, entry) => sum + Number(entry.calories || 0), 0);
    day.innerHTML = `<span class="day-number">${date.getDate()}</span>${pours.length ? `<span class="day-kcal">${formatNumber(kcal)} kcal</span>` : ""}<span class="calendar-shelf">${packshots}${more}</span>`;
    day.querySelectorAll("img").forEach((image) => image.addEventListener("error", () => image.closest(".product-pack").classList.add("image-missing")));
    day.addEventListener("click", () => selectDate(date));
    grid.appendChild(day);
  }

  const monthEntries = state.entries.filter((entry) => { const date = dateFromKey(entry.date); return date.getFullYear() === year && date.getMonth() === month; });
  document.querySelector("#month-count").textContent = monthEntries.length;
  document.querySelector("#month-calories").textContent = formatNumber(monthEntries.reduce((sum, entry) => sum + Number(entry.calories || 0), 0));
  document.querySelector("#month-volume").textContent = (monthEntries.reduce((sum, entry) => sum + Number(entry.sizeMl || 0), 0) / 1000).toFixed(1);
}

function selectDate(date) {
  state.selectedDate = new Date(date);
  if (date.getMonth() !== state.cursor.getMonth() || date.getFullYear() !== state.cursor.getFullYear()) state.cursor = new Date(date.getFullYear(), date.getMonth(), 1);
  renderCalendar();
  renderDay();
}

function renderDay() {
  const key = dateKey(state.selectedDate);
  const entries = entriesForDate(key);
  document.querySelector("#selected-day-title").textContent = state.selectedDate.toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" });
  const content = document.querySelector("#day-content");
  if (!entries.length) {
    content.innerHTML = `<div class="day-empty"><span class="empty-disc"></span><p>No pours yet.</p><button class="inline-link" id="empty-day-add" type="button">Log one for this day →</button></div>`;
    document.querySelector("#empty-day-add").addEventListener("click", openEntry);
    return;
  }
  const calories = entries.reduce((sum, entry) => sum + Number(entry.calories || 0), 0);
  const volume = entries.reduce((sum, entry) => sum + Number(entry.sizeMl || 0), 0);
  content.innerHTML = `
    <div class="day-summary"><span><b>${entries.length}</b> ${entries.length === 1 ? "pour" : "pours"}</span><span><b>${formatNumber(calories)}</b> kcal</span><span><b>${volume}</b> ml</span></div>
    <div class="entry-list">${entries.map((entry) => `
      <article class="entry-card">
        <div class="entry-mark${safeProductImage(entry.imageUrl) ? " has-image" : ""}" style="${chipStyle(entry)}">${safeProductImage(entry.imageUrl) ? `<img src="${safeProductImage(entry.imageUrl)}" alt="" />` : escapeHTML(shortBrand(entry.brand).slice(0, 2).toUpperCase())}</div>
        <div class="entry-copy"><strong>${escapeHTML(entry.brand)} · ${escapeHTML(entry.variety)}</strong><span>${escapeHTML(entry.time)} · ${escapeHTML(entry.sizeLabel)} ${escapeHTML(byContainer(entry.container).name.toLowerCase())} · ${escapeHTML(ICE_LABELS[entry.ice] || "No ice")}</span>${entry.dataSource || entry.fountainProfile ? `<small>${escapeHTML(entry.fountainProfile ? `${byFountainProfile(entry.fountainProfile).shortName} · ` : "")}${escapeHTML(entry.dataSource || "")}</small>` : ""}</div>
        <div class="entry-calories"><b>${formatNumber(entry.calories)}</b> kcal</div>
        <button class="delete-entry" data-id="${escapeHTML(entry.id)}" type="button" aria-label="Delete ${escapeHTML(entry.brand)} ${escapeHTML(entry.variety)}">×</button>
      </article>`).join("")}</div>`;
  content.querySelectorAll(".delete-entry").forEach((button) => button.addEventListener("click", () => deleteEntry(button.dataset.id)));
}

function deleteEntry(id) {
  const entry = state.entries.find((item) => item.id === id);
  if (!entry || !window.confirm(`Remove this ${entry.brand} ${entry.variety} from the calendar?`)) return;
  state.entries = state.entries.filter((item) => item.id !== id);
  state.demo = false;
  saveStore();
  renderAll();
  showToast("Pour removed.");
}

function setProductSearchStatus(message, error = false) {
  const status = document.querySelector("#product-search-status");
  status.textContent = message;
  status.classList.toggle("is-error", error);
}

function renderProductResults(products, fallbackMessage = "") {
  const root = document.querySelector("#product-results");
  if (!products.length) {
    root.innerHTML = "";
    setProductSearchStatus(fallbackMessage || "No matching products had enough information to display.", true);
    return;
  }
  root.innerHTML = products.map((product, index) => `
    <button class="product-result" data-product-index="${index}" type="button">
      <span class="product-result-image">${product.imageUrl ? `<img src="${product.imageUrl}" alt="" />` : `<span class="result-fallback">COLA</span>`}</span>
      <strong>${escapeHTML(product.productName)}</strong>
      <span>${escapeHTML(product.brandName)}${product.quantity ? ` · ${escapeHTML(product.quantity)}` : ""}</span>
      <small>${product.density === null ? "Calories not recorded" : `${product.density.toFixed(product.density % 1 ? 1 : 0)} kcal / 100 ml`}</small>
    </button>`).join("");
  root.querySelectorAll(".product-result").forEach((button) => button.addEventListener("click", () => selectOnlineProduct(products[Number(button.dataset.productIndex)])));
  setProductSearchStatus(`${products.length} products ready. Choose the exact package you drank.`);
}

async function searchProducts() {
  const selectedBrandTag = document.querySelector("#online-brand").value;
  const brandTag = selectedBrandTag === "custom" ? document.querySelector("#online-custom-brand").value.trim().toLowerCase().replace(/\s+/g, "-") : selectedBrandTag;
  const regionTag = document.querySelector("#online-region").value;
  const query = document.querySelector("#online-query").value.trim();
  const digits = query.replace(/\D/g, "");
  const cacheKey = `${brandTag}|${regionTag}|${query.toLowerCase()}`;
  if (state.productSearchCache.has(cacheKey)) {
    renderProductResults(state.productSearchCache.get(cacheKey));
    return;
  }
  const elapsed = Date.now() - state.lastProductSearchAt;
  if (elapsed < 6200) {
    setProductSearchStatus(`Please wait ${Math.ceil((6200 - elapsed) / 1000)} seconds before another database search.`, true);
    return;
  }
  state.lastProductSearchAt = Date.now();
  setProductSearchStatus("Opening the world shelf…");
  document.querySelector("#product-results").innerHTML = "";
  const fields = "code,product_name,generic_name,brands,quantity,nutriments,selected_images,image_front_small_url,image_front_url,packaging_tags,packaging,countries_tags";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    let rawProducts = [];
    if (/^\d{8,14}$/.test(digits)) {
      const response = await fetch(`${PRODUCT_API}/api/v3/product/${encodeURIComponent(digits)}?fields=${fields}`, { signal: controller.signal });
      if (!response.ok) throw new Error(`Product lookup returned ${response.status}`);
      const payload = await response.json();
      if (payload.product) rawProducts = [{ ...payload.product, code: payload.code || digits }];
    } else {
      const params = new URLSearchParams({ categories_tags_en: "colas", page_size: "48", sort_by: "popularity_key", fields });
      if (brandTag) params.set("brands_tags", brandTag);
      if (regionTag) params.set("countries_tags_en", regionTag);
      const response = await fetch(`${PRODUCT_API}/api/v2/search?${params}`, { signal: controller.signal });
      if (!response.ok) throw new Error(`Product search returned ${response.status}`);
      const payload = await response.json();
      rawProducts = payload.products || [];
    }
    let products = rawProducts.map(normalizeProduct).filter((product) => product.productName && (product.imageUrl || product.density !== null));
    if (query && !/^\d{8,14}$/.test(digits)) {
      const words = query.toLowerCase().split(/\s+/).filter(Boolean);
      const filtered = products.filter((product) => {
        const haystack = `${product.productName} ${product.brandName} ${product.quantity} ${product.code}`.toLowerCase();
        return words.every((word) => haystack.includes(word));
      });
      if (filtered.length) products = filtered;
    }
    products = products.slice(0, 18);
    state.productSearchCache.set(cacheKey, products);
    renderProductResults(products, query ? "No exact match appeared in this brand and market. Try a broader phrase or the barcode." : "No products were returned for that market.");
  } catch (error) {
    const message = error.name === "AbortError" ? "The product shelf took too long to answer. Try again." : "The online shelf is unavailable just now. The built-in collection below still works offline.";
    setProductSearchStatus(message, true);
  } finally { clearTimeout(timeout); }
}

function selectOnlineProduct(product) {
  state.externalProduct = product;
  state.container = product.container || state.container;
  if (product.sizeMl) {
    state.sizeMl = product.sizeMl;
    state.sizeLabel = product.quantity || `${product.sizeMl} ml`;
  }
  renderContainers();
  renderSizes();
  const card = document.querySelector("#selected-online-product");
  card.hidden = false;
  const image = document.querySelector("#selected-product-image");
  image.src = product.imageUrl || "";
  image.hidden = !product.imageUrl;
  document.querySelector("#selected-product-name").textContent = `${product.brandName} · ${product.productName}`;
  document.querySelector("#selected-product-facts").textContent = `${product.quantity || "Size not recorded"} · ${product.density === null ? "Calories not recorded" : `${product.density} kcal / 100 ml`} · #${product.code}`;
  document.querySelector(".manual-catalogue").open = false;
  updateEstimate();
  showToast("Real product selected.");
}

function clearOnlineProduct(showMessage = true) {
  state.externalProduct = null;
  document.querySelector("#selected-online-product").hidden = true;
  updateEstimate();
  if (showMessage) showToast("Using the built-in collection.");
}

function populateBrands() {
  document.querySelector("#entry-brand").innerHTML = CATALOG.map((brand) => `<option value="${brand.name}">${brand.name}</option>`).join("");
  populateVarieties();
}

function populateVarieties() {
  const brand = byName(document.querySelector("#entry-brand").value);
  const select = document.querySelector("#entry-variety");
  const previous = select.value;
  select.innerHTML = brand.varieties.map(([name]) => `<option value="${name}">${name}</option>`).join("");
  if (brand.varieties.some(([name]) => name === previous)) select.value = previous;
  updateCustomField();
  updateEstimate();
}

function renderContainers() {
  const root = document.querySelector("#container-options");
  root.innerHTML = CONTAINERS.map((container) => {
    const art = safeProductImage(FORMAT_ART[container.id] || "");
    const visual = art
      ? `<img class="format-photo ${container.id}" src="${art}" alt="" loading="lazy" />`
      : `<span class="vessel-art ${container.id}"><i class="vessel-shine"></i><i class="vessel-label"></i><b>COLA</b></span>`;
    return `<button class="container-option${container.id === state.container ? " is-active" : ""}" data-container="${container.id}" type="button"><span class="format-stage">${visual}</span><span>${container.name}</span></button>`;
  }).join("");
  root.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => setContainer(button.dataset.container)));
  root.querySelectorAll("img").forEach((image) => image.addEventListener("error", () => {
    const stage = image.closest(".format-stage");
    const id = image.closest("button").dataset.container;
    stage.innerHTML = `<span class="vessel-art ${id}"><i class="vessel-shine"></i><i class="vessel-label"></i><b>COLA</b></span>`;
  }));
}

function setContainer(id) {
  state.container = id;
  const container = byContainer(id);
  const sizes = id === "fountain-cup" ? byFountainProfile(state.fountainProfile).sizes : container.sizes;
  const preferred = sizes.find(([ml]) => ml === 330) || sizes[0];
  state.sizeMl = preferred[0];
  state.sizeLabel = preferred[1];
  renderContainers();
  renderSizes();
  updateEstimate();
}

function renderSizes() {
  const container = byContainer(state.container);
  const root = document.querySelector("#size-options");
  const fountainProfile = byFountainProfile(state.fountainProfile);
  const sizes = [...(state.container === "fountain-cup" ? fountainProfile.sizes : container.sizes)];
  if (state.externalProduct?.sizeMl && !sizes.some(([ml, label]) => ml === state.sizeMl && label === state.sizeLabel)) sizes.unshift([state.sizeMl, state.sizeLabel]);
  root.innerHTML = sizes.map(([ml, label]) => `<button class="size-option${ml === state.sizeMl && label === state.sizeLabel ? " is-active" : ""}" data-ml="${ml}" data-label="${escapeHTML(label)}" type="button">${escapeHTML(label)}</button>`).join("");
  root.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.sizeMl = Number(button.dataset.ml);
    state.sizeLabel = button.dataset.label;
    renderSizes();
    updateEstimate();
  }));
  const fountainPanel = document.querySelector("#fountain-profile-panel");
  fountainPanel.hidden = state.container !== "fountain-cup";
  document.querySelector("#fountain-profile").value = state.fountainProfile;
  document.querySelector("#fountain-profile-note").textContent = fountainProfile.note;
  const source = document.querySelector("#fountain-profile-source");
  source.hidden = !fountainProfile.source;
  source.href = fountainProfile.source || "#";
  const customSize = state.container === "custom" || (state.container === "fountain-cup" && fountainProfile.custom);
  document.querySelector("#custom-size-field").hidden = !customSize;
  document.querySelector("#custom-size-label").textContent = state.container === "fountain-cup" ? "Measured fill (ml)" : "Custom size (ml)";
}

function updateCustomField() {
  const brand = document.querySelector("#entry-brand").value;
  const variety = document.querySelector("#entry-variety").value;
  document.querySelector("#custom-name-field").hidden = !(brand === "Other / custom" || variety.includes("Custom"));
}

function selectedProduct() {
  const brandName = document.querySelector("#entry-brand").value || CATALOG[0].name;
  const brand = byName(brandName);
  const varietyName = document.querySelector("#entry-variety").value || brand.varieties[0][0];
  const density = brand.varieties.find(([name]) => name === varietyName)?.[1] ?? 42;
  const customName = document.querySelector("#entry-custom-name").value.trim();
  const fountainProfile = byFountainProfile(state.fountainProfile);
  const customSize = state.container === "custom" || (state.container === "fountain-cup" && fountainProfile.custom);
  const sizeMl = customSize ? Math.max(1, Number(document.querySelector("#entry-custom-size").value || 350)) : state.sizeMl;
  const sizeLabel = customSize ? `${state.container === "fountain-cup" ? `${state.sizeLabel} · ` : ""}${sizeMl} ml` : state.sizeLabel;
  if (state.externalProduct) {
    return {
      brand: byName(state.externalProduct.brandName), brandName: state.externalProduct.brandName,
      varietyName: state.externalProduct.productName, density: state.externalProduct.density,
      sizeMl, sizeLabel, imageUrl: state.container === "fountain-cup" ? "" : state.externalProduct.imageUrl, barcode: state.externalProduct.code,
      dataSource: "Open Food Facts · community label data",
    };
  }
  const imageUrl = state.container === "fountain-cup" ? "" : officialArtFor(brandName, varietyName, state.container);
  const dataSource = imageUrl ? "Official brand art · built-in nutrition estimate" : "Built-in estimate · match the package online for exact data";
  return { brand, brandName: customName || brandName, varietyName, density, sizeMl, sizeLabel, imageUrl, barcode: "", dataSource };
}

function updateEstimate() {
  if (!document.querySelector("#entry-brand").value) return;
  const product = selectedProduct();
  document.querySelector("#entry-calories").value = product.density === null ? 0 : Math.round(product.density * product.sizeMl / 100 * ICE_FACTORS[state.ice]);
  document.querySelector("#preview-name").textContent = `${product.brandName} · ${product.varietyName}`;
  const fountainContext = state.container === "fountain-cup" ? ` · ${byFountainProfile(state.fountainProfile).shortName}` : "";
  document.querySelector("#preview-format").textContent = `${product.sizeLabel} ${byContainer(state.container).name.toLowerCase()}${fountainContext}`;
  document.querySelector("#preview-ice").textContent = ICE_LABELS[state.ice];
  const vessel = document.querySelector("#preview-vessel");
  const productImage = document.querySelector("#preview-product-image");
  const imageUrl = safeProductImage(product.imageUrl);
  productImage.src = imageUrl || "";
  productImage.hidden = !imageUrl;
  vessel.hidden = Boolean(imageUrl);
  vessel.className = `preview-vessel ${state.container}`;
  vessel.style.setProperty("--preview-color", product.brand.color);
  vessel.style.setProperty("--preview-ink", product.brand.ink);
  document.querySelector("#preview-source").textContent = product.density === null ? "Open Food Facts · calories missing — enter the package value" : product.dataSource;
  document.querySelector("#submit-label").textContent = Number(document.querySelector("#entry-quantity").value) > 1 ? `Add ${document.querySelector("#entry-quantity").value} pours` : "Add to the calendar";
}

function openEntry() {
  const now = new Date();
  document.querySelector("#entry-date").value = dateKey(state.selectedDate || now);
  document.querySelector("#entry-time").value = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  document.querySelector("#entry-quantity").value = 1;
  document.querySelector("#entry-modal").hidden = false;
  document.body.classList.add("modal-open");
  updateEstimate();
  setTimeout(() => document.querySelector("#entry-brand").focus(), 50);
}

function closeEntry() {
  document.querySelector("#entry-modal").hidden = true;
  document.body.classList.remove("modal-open");
}

function submitEntry(event) {
  event.preventDefault();
  const product = selectedProduct();
  const quantity = Number(document.querySelector("#entry-quantity").value);
  const date = document.querySelector("#entry-date").value;
  const time = document.querySelector("#entry-time").value;
  if (!date || !time) return;
  if (state.demo) { state.entries = []; state.demo = false; }
  for (let index = 0; index < quantity; index += 1) {
    state.entries.push({
      id: uid(), date, time, brand: product.brandName, variety: product.varietyName,
      container: state.container, sizeMl: product.sizeMl, sizeLabel: product.sizeLabel, ice: state.ice,
      calories: Math.max(0, Number(document.querySelector("#entry-calories").value || 0)), kcalPer100: product.density,
      imageUrl: product.imageUrl || "", barcode: product.barcode || "", dataSource: product.dataSource,
      fountainProfile: state.container === "fountain-cup" ? state.fountainProfile : "",
      createdAt: new Date().toISOString(),
    });
  }
  state.selectedDate = dateFromKey(date);
  state.cursor = new Date(state.selectedDate.getFullYear(), state.selectedDate.getMonth(), 1);
  saveStore();
  closeEntry();
  renderAll();
  showToast(quantity > 1 ? `${quantity} pours added to ${state.selectedDate.toLocaleDateString("en", { month: "short", day: "numeric" })}.` : "Pour added to your calendar.");
}

function filteredEntries() {
  const months = SEASON_MONTHS[state.season];
  return state.entries.filter((entry) => { const date = dateFromKey(entry.date); return date.getFullYear() === Number(state.statsYear) && months.includes(date.getMonth()); });
}

function buildStats(entries) {
  const brandCounts = countBy(entries, (entry) => entry.brand);
  const varietyCounts = countBy(entries, (entry) => `${entry.brand} · ${entry.variety}`);
  const containerCounts = countBy(entries, (entry) => byContainer(entry.container).name);
  const sizeCounts = countBy(entries, (entry) => entry.sizeLabel);
  const dateCounts = countBy(entries, (entry) => entry.date);
  const monthly = Array.from({ length: 12 }, (_, month) => entries.filter((entry) => dateFromKey(entry.date).getMonth() === month).length);
  const totalMl = entries.reduce((sum, entry) => sum + Number(entry.sizeMl || 0), 0);
  const totalCalories = entries.reduce((sum, entry) => sum + Number(entry.calories || 0), 0);
  const zeroCount = entries.filter((entry) => Number(entry.calories || 0) === 0).length;
  const icedCount = entries.filter((entry) => entry.ice && entry.ice !== "none").length;
  const favorite = topKey(brandCounts);
  return {
    total: entries.length, totalMl, totalCalories, zeroCount, icedCount, favorite,
    brandCounts, varietyCounts, containerCounts, sizeCounts, dateCounts, monthly,
    favoriteCount: brandCounts[favorite] || 0,
  };
}

function populateYears() {
  const years = new Set(state.entries.map((entry) => dateFromKey(entry.date).getFullYear()));
  years.add(new Date().getFullYear());
  const sorted = [...years].sort((a, b) => b - a);
  if (!sorted.includes(Number(state.statsYear))) state.statsYear = sorted[0];
  const select = document.querySelector("#stats-year");
  select.innerHTML = sorted.map((year) => `<option value="${year}"${Number(state.statsYear) === year ? " selected" : ""}>${year}</option>`).join("");
}

function renderStats() {
  populateYears();
  const entries = filteredEntries();
  const stats = buildStats(entries);
  const seasonLabel = state.season === "all" ? "Annual edition" : `${state.season[0].toUpperCase()}${state.season.slice(1)} edition`;
  document.querySelector("#poster-year").textContent = state.statsYear;
  document.querySelector("#poster-season").textContent = seasonLabel;
  document.querySelector("#stats-total").textContent = formatNumber(stats.total);
  document.querySelector("#stats-volume").textContent = `${(stats.totalMl / 1000).toFixed(1)} L`;
  document.querySelector("#stats-calories").textContent = formatNumber(stats.totalCalories);
  document.querySelector("#stats-zero").textContent = `${stats.total ? Math.round(stats.zeroCount / stats.total * 100) : 0}%`;
  document.querySelector("#stats-ice").textContent = `${stats.total ? Math.round(stats.icedCount / stats.total * 100) : 0}%`;
  document.querySelector("#favorite-brand").textContent = stats.total ? stats.favorite : "No pours";
  document.querySelector("#favorite-scope").textContent = state.season === "all" ? "the year" : state.season;
  document.querySelector("#favorite-detail").textContent = stats.total ? `${stats.favoriteCount} of ${stats.total} pours — ${Math.round(stats.favoriteCount / stats.total * 100)}% of your ${state.season === "all" ? "year" : state.season}.` : "Log your first cola to begin the report.";
  document.querySelector("#distinct-types").textContent = Object.keys(stats.varietyCounts).length;

  const maxMonth = Math.max(...stats.monthly, 1);
  const monthNames = ["J","F","M","A","M","J","J","A","S","O","N","D"];
  document.querySelector("#monthly-chart").innerHTML = stats.monthly.map((count, index) => `<div class="month-bar-wrap"><div class="month-bar" style="height:${Math.max(count ? 8 : 2, count / maxMonth * 100)}%">${count ? `<b>${count}</b>` : ""}</div><small>${monthNames[index]}</small></div>`).join("");

  const brands = Object.entries(stats.brandCounts).sort((a,b) => b[1] - a[1]).slice(0, 5);
  const maxBrand = brands[0]?.[1] || 1;
  document.querySelector("#brand-ranking").innerHTML = brands.length ? brands.map(([name, count]) => {
    const brand = byName(name);
    return `<div class="ranking-row"><span>${escapeHTML(name)}</span><div class="ranking-track"><div class="ranking-fill" style="width:${count / maxBrand * 100}%;--brand-color:${brand.color}"></div></div><b>${count}</b></div>`;
  }).join("") : `<p class="empty-ranking">No rankings yet.</p>`;

  const containers = Object.entries(stats.containerCounts).sort((a,b) => b[1] - a[1]);
  let cursor = 0;
  const segments = containers.map(([, count], index) => { const start = cursor; cursor += stats.total ? count / stats.total * 100 : 0; return `${FORMAT_COLORS[index % FORMAT_COLORS.length]} ${start}% ${cursor}%`; });
  document.querySelector("#mix-ring").style.background = segments.length ? `conic-gradient(${segments.join(",")})` : "#29313c";
  document.querySelector("#mix-legend").innerHTML = containers.length ? containers.slice(0, 6).map(([name, count], index) => `<div class="mix-legend-row" style="--legend-color:${FORMAT_COLORS[index % FORMAT_COLORS.length]}"><i></i><span>${name}</span><b>${Math.round(count / stats.total * 100)}%</b></div>`).join("") : `<div class="mix-legend-row"><span>No formats yet.</span></div>`;

  document.querySelector("#go-to-variety").textContent = topKey(stats.varietyCounts);
  document.querySelector("#go-to-container").textContent = topKey(stats.containerCounts);
  document.querySelector("#go-to-size").textContent = topKey(stats.sizeCounts);
  const busy = topKey(stats.dateCounts);
  document.querySelector("#busiest-day").textContent = busy === "—" ? "—" : `${dateFromKey(busy).toLocaleDateString("en", { month: "short", day: "numeric" })} · ${stats.dateCounts[busy]} ${stats.dateCounts[busy] === 1 ? "pour" : "pours"}`;
}

function switchView(view) {
  document.querySelector("#calendar-view").hidden = view !== "calendar";
  document.querySelector("#yearbook-view").hidden = view !== "yearbook";
  document.querySelectorAll(".view-tab").forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === view));
  if (view === "yearbook") renderStats();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function downloadBlob(content, type, filename) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url; link.download = filename; document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportJson() {
  downloadBlob(JSON.stringify({ app: "COLA / INDEX", version: 2, exportedAt: new Date().toISOString(), entries: state.entries }, null, 2), "application/json", `cola-index-backup-${dateKey(new Date())}.json`);
  showToast("Backup exported.");
}

function csvCell(value) { return `"${String(value ?? "").replaceAll('"', '""')}"`; }
function exportCsv() {
  const headers = ["date","time","brand","variety","container","fountain_profile","size_ml","size_label","ice","calories"];
  const rows = state.entries.map((entry) => [entry.date, entry.time, entry.brand, entry.variety, byContainer(entry.container).name, entry.fountainProfile ? byFountainProfile(entry.fountainProfile).shortName : "", entry.sizeMl, entry.sizeLabel, ICE_LABELS[entry.ice] || entry.ice, entry.calories]);
  downloadBlob([headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n"), "text/csv;charset=utf-8", `cola-index-${dateKey(new Date())}.csv`);
  showToast("CSV exported.");
}

async function importJson(event) {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.entries)) throw new Error("Missing entries");
    const valid = data.entries.filter((entry) => entry && entry.date && entry.brand && entry.variety).map((entry) => {
      const legacyFountain = ["mcdonalds-cup", "restaurant-glass"].includes(entry.container);
      const container = entry.container === "edition" ? "can" : legacyFountain ? "fountain-cup" : entry.container;
      const fountainProfile = entry.fountainProfile || (entry.container === "mcdonalds-cup" ? "japan-manual" : entry.container === "restaurant-glass" ? "custom" : "");
      return { ...entry, id: entry.id || uid(), container, fountainProfile, imageUrl: legacyFountain ? "" : entry.imageUrl || officialArtFor(entry.brand, entry.variety, container) };
    });
    if (!window.confirm(`Import ${valid.length} pours? This replaces the archive currently on this device.`)) return;
    state.entries = valid; state.demo = false; saveStore(); renderAll(); showToast(`${valid.length} pours imported.`);
  } catch (error) { showToast("That backup could not be read."); }
  finally { event.target.value = ""; }
}

function clearData() {
  if (!window.confirm("Clear every saved pour from this device? Export a backup first if you may want them later.")) return;
  state.entries = []; state.demo = false; saveStore(); renderAll(); showToast("Your cola archive is now empty.");
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = String(text).split(" ");
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; } else line = test;
  });
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
  return y + Math.min(lines.length, maxLines) * lineHeight;
}

function downloadPoster() {
  const entries = filteredEntries();
  const stats = buildStats(entries);
  const canvas = document.createElement("canvas");
  canvas.width = 1400; canvas.height = 1800;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#10151f"; ctx.fillRect(0, 0, 1400, 1800);
  ctx.fillStyle = "#ee3a31"; ctx.fillRect(0, 0, 1400, 720);
  ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.font = "800 22px Arial"; ctx.letterSpacing = "4px"; ctx.fillText("COLA / INDEX · PERSONAL POUR REPORT", 80, 90);
  ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(1180, 120, 82, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#ffffff"; ctx.font = "800 44px Arial"; ctx.textAlign = "center"; ctx.fillText(String(state.statsYear), 1180, 128); ctx.font = "700 13px Arial"; ctx.fillText(state.season.toUpperCase(), 1180, 154); ctx.textAlign = "left";
  ctx.fillStyle = "#10151f"; ctx.font = "900 118px Arial";
  let titleY = wrapCanvasText(ctx, stats.total ? stats.favorite : "NO POURS", 80, 255, 1040, 112, 2);
  ctx.fillStyle = "#ffffff"; ctx.fillText("RULED", 80, titleY + 8); ctx.fillText(state.season === "all" ? "THE YEAR." : `${state.season.toUpperCase()}.`, 80, titleY + 118);
  ctx.font = "700 24px Arial"; ctx.fillText(stats.total ? `${stats.favoriteCount} OF ${stats.total} POURS · ${Math.round(stats.favoriteCount / stats.total * 100)}% OF THIS EDITION` : "LOG YOUR FIRST COLA TO BEGIN THE REPORT", 82, 650);

  const metricY = 720; const metricW = 350;
  const metrics = [["TOTAL POURS", stats.total], ["VOLUME", `${(stats.totalMl/1000).toFixed(1)} L`], ["EST. ENERGY", `${formatNumber(stats.totalCalories)} KCAL`], ["ZERO SHARE", `${stats.total ? Math.round(stats.zeroCount/stats.total*100) : 0}%`]];
  metrics.forEach(([label, value], index) => {
    const x = index * metricW; ctx.strokeStyle = "#39414c"; ctx.strokeRect(x, metricY, metricW, 225);
    ctx.fillStyle = "#9ba4ae"; ctx.font = "700 16px Arial"; ctx.fillText(label, x + 40, metricY + 52);
    ctx.fillStyle = "#ffffff"; ctx.font = "900 48px Arial"; ctx.fillText(String(value), x + 40, metricY + 150);
  });

  ctx.fillStyle = "#ffffff"; ctx.font = "900 32px Arial"; ctx.fillText("POUR RHYTHM", 80, 1025);
  ctx.fillStyle = "#8d96a1"; ctx.font = "700 14px Arial"; ctx.fillText("MONTH BY MONTH", 80, 1055);
  const chartX = 80, chartY = 1120, chartW = 760, chartH = 330, gap = 13;
  const barW = (chartW - gap * 11) / 12; const maxMonth = Math.max(...stats.monthly, 1);
  const monthNames = ["J","F","M","A","M","J","J","A","S","O","N","D"];
  stats.monthly.forEach((count, index) => {
    const h = Math.max(4, count / maxMonth * chartH); const x = chartX + index * (barW + gap);
    ctx.fillStyle = "#ee3a31"; ctx.fillRect(x, chartY + chartH - h, barW, h);
    ctx.fillStyle = "#9ba4ae"; ctx.font = "700 14px Arial"; ctx.textAlign = "center"; ctx.fillText(monthNames[index], x + barW/2, chartY + chartH + 30);
    if (count) { ctx.fillStyle = "#ffffff"; ctx.fillText(String(count), x + barW/2, chartY + chartH - h - 12); }
  });
  ctx.textAlign = "left";

  ctx.fillStyle = "#ffffff"; ctx.font = "900 32px Arial"; ctx.fillText("TOP LABELS", 910, 1025);
  ctx.fillStyle = "#8d96a1"; ctx.font = "700 14px Arial"; ctx.fillText("YOUR LEADERBOARD", 910, 1055);
  const topBrands = Object.entries(stats.brandCounts).sort((a,b) => b[1]-a[1]).slice(0,5); const maxBrand = topBrands[0]?.[1] || 1;
  topBrands.forEach(([name,count], index) => {
    const y = 1120 + index * 70; ctx.fillStyle = "#ffffff"; ctx.font = "700 18px Arial"; ctx.fillText(name.slice(0,26), 910, y);
    ctx.fillStyle = "#2d3540"; ctx.fillRect(910, y + 15, 370, 12); ctx.fillStyle = byName(name).color; ctx.fillRect(910, y + 15, 370 * count/maxBrand, 12);
    ctx.fillStyle = "#ffffff"; ctx.font = "800 18px Arial"; ctx.fillText(String(count), 1300, y + 24);
  });

  ctx.fillStyle = "#bad9ea"; ctx.fillRect(0, 1560, 1400, 240);
  ctx.fillStyle = "#10151f"; ctx.font = "900 34px Arial"; ctx.fillText("SIGNATURES", 80, 1630);
  ctx.font = "700 17px Arial"; ctx.fillText(`GO-TO: ${topKey(stats.varietyCounts)}`, 80, 1685); ctx.fillText(`FORMAT: ${topKey(stats.containerCounts)}`, 80, 1725);
  ctx.textAlign = "right"; ctx.font = "900 30px Arial"; ctx.fillText("COLA / INDEX", 1320, 1710); ctx.textAlign = "left";
  canvas.toBlob((blob) => { if (!blob) return; const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = `cola-index-pour-report-${state.statsYear}-${state.season}.png`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); showToast("Your poster is ready."); }, "image/png");
}

function renderAll() {
  renderDemoBanner(); renderCalendar(); renderDay(); renderStats();
}

document.querySelectorAll(".view-tab").forEach((tab) => tab.addEventListener("click", () => switchView(tab.dataset.view)));
document.querySelector("#previous-month").addEventListener("click", () => { state.cursor = new Date(state.cursor.getFullYear(), state.cursor.getMonth() - 1, 1); renderCalendar(); });
document.querySelector("#next-month").addEventListener("click", () => { state.cursor = new Date(state.cursor.getFullYear(), state.cursor.getMonth() + 1, 1); renderCalendar(); });
document.querySelector("#today-button").addEventListener("click", () => selectDate(new Date()));
document.querySelector("#open-entry").addEventListener("click", openEntry);
document.querySelector("#add-selected-day").addEventListener("click", openEntry);
document.querySelector("#close-entry").addEventListener("click", closeEntry);
document.querySelector("#entry-modal").addEventListener("click", (event) => { if (event.target.id === "entry-modal") closeEntry(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !document.querySelector("#entry-modal").hidden) closeEntry(); });
document.querySelector("#entry-brand").addEventListener("change", () => { clearOnlineProduct(false); populateVarieties(); });
document.querySelector("#entry-variety").addEventListener("change", () => { clearOnlineProduct(false); updateCustomField(); updateEstimate(); });
document.querySelector("#entry-custom-name").addEventListener("input", updateEstimate);
document.querySelector("#entry-custom-size").addEventListener("input", updateEstimate);
document.querySelector("#fountain-profile").addEventListener("change", (event) => {
  state.fountainProfile = event.target.value;
  const preferred = byFountainProfile(state.fountainProfile).sizes[0];
  state.sizeMl = preferred[0];
  state.sizeLabel = preferred[1];
  renderSizes();
  updateEstimate();
});
document.querySelectorAll("#ice-options button").forEach((button) => button.addEventListener("click", () => {
  state.ice = button.dataset.ice;
  document.querySelectorAll("#ice-options button").forEach((item) => item.classList.toggle("is-active", item === button));
  updateEstimate();
}));
document.querySelector("#quantity-down").addEventListener("click", () => { const input = document.querySelector("#entry-quantity"); input.value = Math.max(1, Number(input.value) - 1); updateEstimate(); });
document.querySelector("#quantity-up").addEventListener("click", () => { const input = document.querySelector("#entry-quantity"); input.value = Math.min(12, Number(input.value) + 1); updateEstimate(); });
document.querySelector("#entry-form").addEventListener("submit", submitEntry);
document.querySelector("#search-products").addEventListener("click", searchProducts);
document.querySelector("#online-brand").addEventListener("change", (event) => { document.querySelector("#online-custom-brand-field").hidden = event.target.value !== "custom"; });
document.querySelector("#online-query").addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); searchProducts(); } });
document.querySelector("#clear-online-product").addEventListener("click", () => clearOnlineProduct(true));
document.querySelector("#preview-product-image").addEventListener("error", () => { document.querySelector("#preview-product-image").hidden = true; document.querySelector("#preview-vessel").hidden = false; });
document.querySelector("#stats-year").addEventListener("change", (event) => { state.statsYear = Number(event.target.value); renderStats(); });
document.querySelectorAll(".season-tab").forEach((button) => button.addEventListener("click", () => {
  state.season = button.dataset.season;
  document.querySelectorAll(".season-tab").forEach((item) => item.classList.toggle("is-active", item === button));
  renderStats();
}));
document.querySelector("#download-poster").addEventListener("click", downloadPoster);
document.querySelector("#export-json").addEventListener("click", exportJson);
document.querySelector("#export-csv").addEventListener("click", exportCsv);
document.querySelector("#import-json").addEventListener("change", importJson);
document.querySelector("#clear-data").addEventListener("click", clearData);
document.querySelector("#start-fresh").addEventListener("click", () => { state.entries = []; state.demo = false; saveStore(); renderAll(); showToast("A clean calendar is ready."); });

populateBrands();
renderContainers();
renderSizes();
renderAll();

if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js").catch(() => {}));
