const STORAGE_KEY = "cola-index-v1";

const CATALOG = [
  { name: "Coca-Cola", color: "#ee3a31", ink: "#ffffff", varieties: [
    ["Original Taste · Japan", 45, { kind: "classic", tag: "Classic", note: "Japan recipe" }],
    ["Original Taste · Europe", 42, { kind: "classic", tag: "Classic", note: "European recipe" }],
    ["Original Taste · US", 39.5, { kind: "classic", tag: "Classic", note: "US recipe" }],
    ["Mexico cane sugar", 42.3, { kind: "cane", tag: "Cane sugar", note: "Glass-bottle favorite" }],
    ["Caffeine Free", 39.4, { kind: "night-red", tag: "No caffeine", note: "Classic recipe · US" }],
    ["Zero Sugar", 0, { kind: "zero", tag: "Zero", note: "Original-inspired taste" }],
    ["Diet Coke / Coca-Cola Light", 0, { kind: "diet", tag: "Diet / Light", note: "A distinct lighter recipe" }],
    ["Caffeine Free Diet Coke", 0, { kind: "night", tag: "Diet · no caffeine", note: "Distinct diet recipe" }],
    ["Zero Sugar Caffeine Free", 0, { kind: "night", tag: "No caffeine", note: "Zero sugar · evening friendly" }],
    ["Cherry", 42.3, { kind: "cherry", tag: "Flavored", note: "Cherry cola" }],
    ["Cherry Zero Sugar", 0, { kind: "cherry-zero", tag: "Zero flavor", note: "Cherry · no sugar" }],
    ["Vanilla", 42.3, { kind: "vanilla", tag: "Flavored", note: "Vanilla cola" }],
    ["Vanilla Zero Sugar", 0, { kind: "vanilla-zero", tag: "Zero flavor", note: "Vanilla · no sugar" }],
    ["Cherry Float", 42.3, { kind: "float", tag: "Cherry + vanilla", note: "US soda-fountain flavor" }],
    ["Cherry Float Zero Sugar", 0, { kind: "float-zero", tag: "Zero float", note: "Cherry + vanilla · no sugar" }],
    ["Coca-Cola Plus · Fiber", 0, { kind: "fiber", tag: "5.2 g fiber", note: "Japan · 470 ml bottle" }],
    ["Life · Europe", 26.8, { kind: "life", tag: "Reduced sugar", note: "Archive recipe" }],
  ] },
  { name: "Pepsi", color: "#147bb1", ink: "#ffffff", varieties: [
    ["Original · US", 42.3, { kind: "classic-blue", tag: "Classic", note: "US recipe" }],
    ["Pepsi Nama · Japan", 46, { kind: "classic-blue", tag: "Japan", note: "Fresh-spice recipe" }],
    ["Zero Sugar / Max", 0, { kind: "zero-blue", tag: "Zero", note: "Richer zero-sugar taste" }],
    ["Diet Pepsi", 0, { kind: "diet-blue", tag: "Diet", note: "Light, crisp recipe" }],
    ["Caffeine Free", 42.3, { kind: "night-blue", tag: "No caffeine", note: "Classic Pepsi · caffeine free" }],
    ["Diet Pepsi Caffeine Free", 0, { kind: "night", tag: "No caffeine", note: "Diet · caffeine free" }],
    ["Wild Cherry", 45.1, { kind: "cherry-blue", tag: "Flavored", note: "Wild cherry" }],
    ["Wild Cherry Zero Sugar", 0, { kind: "cherry-zero", tag: "Zero flavor", note: "Wild cherry · no sugar" }],
    ["Diet Wild Cherry", 0, { kind: "diet-cherry", tag: "Diet flavor", note: "Wild cherry · diet recipe" }],
    ["Wild Cherry & Cream", 42.3, { kind: "cream-cherry", tag: "Cherry + cream", note: "US creamy cherry" }],
    ["Wild Cherry & Cream Zero Sugar", 0, { kind: "cream-cherry-zero", tag: "Zero cream", note: "Cherry + cream · no sugar" }],
    ["Made With Real Sugar", 42.3, { kind: "cane-blue", tag: "Real sugar", note: "Cane and beet sugar" }],
    ["Nitro", 42, { kind: "nitro", tag: "Nitro", note: "Creamy draft texture" }],
    ["Pepsi Special Zero · Fiber", 0, { kind: "fiber-blue", tag: "5.4 g fiber", note: "Japan · 490 ml tokuho" }],
    ["Prebiotic Cola", 14.1, { kind: "prebiotic", tag: "3 g fiber", note: "US · 12 oz · check label" }],
    ["Prebiotic Cherry Vanilla", 8.5, { kind: "prebiotic-cherry", tag: "3 g fiber", note: "US · cherry vanilla" }],
  ] },
  { name: "Dr Pepper", color: "#74151a", ink: "#ffffff", varieties: [
    ["Original · US", 42.3, { kind: "pepper", tag: "Original", note: "23-flavor recipe" }],
    ["Zero Sugar", 0, { kind: "pepper-zero", tag: "Zero", note: "No sugar" }],
    ["Diet", 0, { kind: "diet", tag: "Diet", note: "Distinct diet recipe" }],
    ["Cherry", 42, { kind: "cherry", tag: "Flavored", note: "Cherry" }],
    ["Cherry Zero Sugar", 0, { kind: "cherry-zero", tag: "Zero flavor", note: "Cherry · no sugar" }],
    ["Cream Soda", 42, { kind: "cream", tag: "Flavored", note: "Cream soda" }],
    ["Strawberries & Cream", 42, { kind: "strawberry", tag: "Flavored", note: "Strawberry cream" }],
  ] },
  { name: "Kirin Mets", color: "#efcf55", ink: "#10151f", varieties: [["Mets Cola · Fiber", 0, { kind: "fiber-gold", tag: "5.4 g fiber", note: "Japan · 480 ml tokuho" }]] },
  { name: "RC Cola", color: "#2c57a6", ink: "#ffffff", varieties: [["Original", 44, { kind: "classic-blue", tag: "Classic" }], ["Diet", 0, { kind: "diet-blue", tag: "Diet" }]] },
  { name: "Fritz-Kola", color: "#17191a", ink: "#ffffff", varieties: [["Original", 43, { kind: "craft", tag: "Craft" }], ["Superzero", 0, { kind: "zero", tag: "Zero" }]] },
  { name: "Afri-Cola", color: "#272a2c", ink: "#ffffff", varieties: [["Original", 43, { kind: "craft", tag: "Craft" }], ["Sugar Free", 0, { kind: "zero", tag: "Zero" }]] },
  { name: "Fentimans", color: "#7c8f47", ink: "#ffffff", varieties: [["Curiosity Cola", 39, { kind: "botanical", tag: "Botanical" }], ["Cherry Cola", 39, { kind: "cherry", tag: "Botanical" }]] },
  { name: "Boylan", color: "#825234", ink: "#ffffff", varieties: [["Cane Cola", 45, { kind: "cane", tag: "Cane sugar" }], ["Diet Cane Cola", 0, { kind: "diet", tag: "Diet" }]] },
  { name: "Jarritos", color: "#77a946", ink: "#10151f", varieties: [["Mexican Cola", 42, { kind: "lime", tag: "Mexican cola" }]] },
  { name: "Store / local brand", color: "#d5ee75", ink: "#10151f", varieties: [["Classic", 42, { kind: "local", tag: "Classic" }], ["Zero", 0, { kind: "local-zero", tag: "Zero" }]] },
  { name: "Other / custom", color: "#b9d5e5", ink: "#10151f", varieties: [["Custom classic", 42, { kind: "custom", tag: "Custom" }], ["Custom zero", 0, { kind: "custom-zero", tag: "Custom zero" }], ["Custom fiber", 0, { kind: "fiber", tag: "Custom fiber" }]] },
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
const FORMAT_COLORS = ["#ee3a31", "#10151f", "#d5ee75", "#fbaf40", "#7c5aa6", "#278b82", "#d95f93", "#f4f1ea", "#4258a8"];
const VOLUME_REFERENCES = {
  can: { name: "330 ml can", short: "standard cans", ml: 330 },
  six: { name: "six-pack", short: "six-packs", ml: 1980 },
  crate: { name: "24-can crate", short: "24-can crates", ml: 7920 },
  cooler: { name: "19 L water cooler", short: "water coolers", ml: 19000 },
  bath: { name: "150 L bath", short: "150 L baths", ml: 150000 },
};
const HEALTH_REFERENCES = {
  aspartameMgPer330Ml: 300,
  aspartameAdiMgPerKg: 40,
  phosphorusMgPerL: 208,
  phosphateAdiMgPerKg: 40,
  dissolvedCo2GPerL: 6,
};
const ART_ACCENTS = {
  classic: "#fff4de", "classic-blue": "#f1f4ee", cane: "#f3cf71", "cane-blue": "#efcf55",
  zero: "#10151f", "zero-blue": "#10151f", diet: "#f1ede4", "diet-blue": "#dce4e8", night: "#f4cf58",
  cherry: "#a50f3d", "cherry-blue": "#a50f3d", "cherry-zero": "#56152a", "diet-cherry": "#d9a2b4", vanilla: "#e3b76f", "vanilla-zero": "#d3bd93",
  float: "#edb9c4", "float-zero": "#e0b7c1", "cream-cherry": "#e9c1c5", "cream-cherry-zero": "#d7b0ba",
  fiber: "#f4f1ea", "fiber-blue": "#e8d6a8", "fiber-gold": "#f4e2a1", prebiotic: "#77bcd5", "prebiotic-cherry": "#e19aae",
  life: "#87a95c", nitro: "#8466ae", "night-red": "#e7b97c", "night-blue": "#f0d06b", pepper: "#d8a5a7", "pepper-zero": "#10151f", cream: "#e4c6a5",
  strawberry: "#e69aae", craft: "#d9d4c9", botanical: "#b7cc8f", lime: "#d5ee75", local: "#f1ea92",
  "local-zero": "#10151f", custom: "#bad9ea", "custom-zero": "#10151f",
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
const variantData = (brandName, varietyName) => {
  const brand = byName(brandName);
  const variety = brand.varieties.find(([name]) => name === varietyName) || brand.varieties[0];
  return { name: variety[0], kcal: variety[1], meta: variety[2] || { kind: "classic", tag: "Cola" } };
};
const brandMark = (name) => name === "Coca-Cola" ? "C" : name === "Dr Pepper" ? "DP" : name.split(/\s|-/).map((word) => word[0]).join("").slice(0, 2).toUpperCase();
const artStyle = (brandName, varietyName) => {
  const brand = byName(brandName);
  const meta = variantData(brandName, varietyName).meta;
  return `--art-main:${brand.color};--art-ink:${brand.ink};--art-accent:${ART_ACCENTS[meta.kind] || "#f4f1ea"}`;
};
const artMarkup = (brandName, varietyName, className = "nordic-can") => {
  const meta = variantData(brandName, varietyName).meta;
  return `<span class="${className} art-${escapeHTML(meta.kind)}" style="${artStyle(brandName, varietyName)}"><i></i><b>${escapeHTML(brandMark(brandName))}</b><em>${escapeHTML(meta.tag || "Cola")}</em></span>`;
};

function makeEntry({ date, time = "12:00", brand, variety, container, sizeMl, sizeLabel, ice = "none" }) {
  const brandData = byName(brand);
  const density = brandData.varieties.find((item) => item[0] === variety)?.[1] ?? 42;
  const iceFactor = container === "fountain-cup" ? ICE_FACTORS[ice] : 1;
  return {
    id: uid(), date, time, brand, variety, container, sizeMl, sizeLabel,
    ice, calories: Math.round(density * sizeMl / 100 * iceFactor), kcalPer100: density,
    imageUrl: "", dataSource: "Curated catalogue estimate",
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
    [0, 3, "Pepsi", "Original · US", "pet-bottle", 500, "500 ml", "none"],
    [0, 5, "Coca-Cola", "Original Taste · Japan", "fountain-cup", 591, "Regular · 20 oz", "regular"],
    [0, 5, "Coca-Cola", "Zero Sugar", "can", 190, "190 ml · mini", "none"],
    [0, 8, "Dr Pepper", "Cherry", "can", 355, "355 ml · 12 oz", "none"],
    [0, 11, "Coca-Cola", "Vanilla", "can", 330, "330 ml", "light"],
    [0, 14, "Pepsi", "Zero Sugar / Max", "can", 330, "330 ml", "none"],
    [0, 16, "Coca-Cola", "Original Taste · Europe", "glass-bottle", 200, "200 ml", "none"],
    [0, 18, "Coca-Cola", "Original Taste · Japan", "can", 350, "350 ml · Japan", "none"],
    [0, 18, "Coca-Cola", "Zero Sugar", "fountain-cup", 858, "Large · 29 oz", "regular"],
    [0, 21, "Fritz-Kola", "Original", "glass-bottle", 330, "330 ml", "none"],
    [0, Math.min(now.getDate(), 24), "Coca-Cola", "Original Taste · Europe", "can", 330, "330 ml", "none"],
    [1, 2, "Coca-Cola", "Zero Sugar", "pet-bottle", 500, "500 ml", "none"],
    [1, 7, "Pepsi", "Original · US", "can", 355, "355 ml · 12 oz", "none"],
    [1, 12, "Coca-Cola", "Cherry", "can", 330, "330 ml", "none"],
    [1, 17, "Coca-Cola", "Original Taste · US", "fountain-cup", 887, "Large · 30 oz", "extra"],
    [2, 4, "Jarritos", "Mexican Cola", "glass-bottle", 355, "355 ml", "none"],
    [2, 9, "Coca-Cola", "Zero Sugar", "can", 330, "330 ml", "none"],
    [2, 13, "Dr Pepper", "Original · US", "pet-bottle", 591, "591 ml · 20 oz", "none"],
    [2, 22, "Pepsi", "Zero Sugar / Max", "fountain-cup", 591, "Regular · 20 oz", "regular"],
    [3, 6, "Coca-Cola", "Original Taste · Japan", "japan-mini", 190, "190 ml", "none"],
    [3, 10, "Coca-Cola", "Vanilla", "can", 355, "355 ml · 12 oz", "none"],
    [4, 3, "Boylan", "Cane Cola", "glass-bottle", 355, "355 ml", "none"],
    [4, 15, "Coca-Cola", "Zero Sugar", "can", 350, "350 ml · Japan", "none"],
    [5, 8, "Pepsi", "Original · US", "can", 330, "330 ml", "none"],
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
      const referenceWeight = Math.min(250, Math.max(35, Number(saved.referenceWeight) || 70));
      if (saved.demo) return { entries: demoEntries(), demo: true, referenceWeight };
      const entries = saved.entries.map((entry) => {
        const legacyFountain = ["mcdonalds-cup", "restaurant-glass"].includes(entry.container);
        const migratedContainer = entry.container === "edition" ? "can" : legacyFountain ? "fountain-cup" : entry.container;
        const fountainProfile = entry.fountainProfile || (entry.container === "mcdonalds-cup" ? "japan-manual" : entry.container === "restaurant-glass" ? "custom" : "");
        return { ...entry, container: migratedContainer, fountainProfile, imageUrl: "", dataSource: entry.dataSource || "Curated catalogue estimate" };
      });
      return { entries, demo: false, referenceWeight };
    }
  } catch (error) { console.warn("Could not read saved cola data", error); }
  return { entries: demoEntries(), demo: true, referenceWeight: 70 };
}

const stored = loadStore();
const state = {
  cursor: new Date(), selectedDate: new Date(), entries: stored.entries, demo: stored.demo,
  statsYear: new Date().getFullYear(), season: "all", container: "can", sizeMl: 330,
  sizeLabel: "330 ml", fountainProfile: "burger-king-us", ice: "none", toastTimer: null,
  brand: "Coca-Cola", variety: "Original Taste · Japan", flowStep: 1,
  volumeMode: "crate", activeMonth: null, activeBrand: "", referenceWeight: stored.referenceWeight,
};

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 3, entries: state.entries, demo: state.demo, referenceWeight: state.referenceWeight }));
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
    if (pours.length) {
      const featured = pours[pours.length - 1];
      day.classList.add("has-pour");
      day.title = `${featured.brand} · ${featured.variety}${pours.length > 1 ? ` and ${pours.length - 1} more` : ""}`;
      day.innerHTML = `<span class="calendar-feature">${artMarkup(featured.brand, featured.variety, `calendar-vessel ${byContainer(featured.container).id}`)}</span>${pours.length > 1 ? `<span class="pour-count">+${pours.length - 1}</span>` : ""}`;
    } else {
      day.innerHTML = `<span class="day-number">${date.getDate()}</span>`;
    }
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
        <div class="entry-mark has-art">${artMarkup(entry.brand, entry.variety, "entry-pack")}</div>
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

function autoAdvance(targetId, step) {
  state.flowStep = Math.max(state.flowStep, step);
  updateFlowProgress();
  const target = document.querySelector(`#${targetId}`);
  if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 90);
}

function updateFlowProgress() {
  document.querySelectorAll("#flow-progress i").forEach((dot, index) => dot.classList.toggle("is-active", index < state.flowStep));
}

function renderBrands() {
  const root = document.querySelector("#brand-options");
  root.innerHTML = CATALOG.map((brand) => `<button class="brand-tile${brand.name === state.brand ? " is-active" : ""}" data-brand="${escapeHTML(brand.name)}" type="button"><span class="brand-glyph" style="--brand-color:${brand.color};--brand-ink:${brand.ink}">${escapeHTML(brandMark(brand.name))}</span><b>${escapeHTML(brand.name)}</b></button>`).join("");
  root.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.brand = button.dataset.brand;
    state.variety = byName(state.brand).varieties[0][0];
    renderBrands();
    renderVarieties();
    renderContainers();
    updateCustomField();
    updateEstimate();
    autoAdvance("variant-step", 2);
  }));
}

function renderVarieties() {
  const brand = byName(state.brand);
  if (!brand.varieties.some(([name]) => name === state.variety)) state.variety = brand.varieties[0][0];
  const root = document.querySelector("#variant-options");
  root.innerHTML = brand.varieties.map(([name, kcal, meta]) => `<button class="variant-tile${name === state.variety ? " is-active" : ""}" data-variety="${escapeHTML(name)}" type="button">${artMarkup(brand.name, name, "nordic-can")}<span><b>${escapeHTML(name)}</b><small>${escapeHTML(meta?.tag || "Cola")} · ${kcal ? `${kcal} kcal / 100 ml` : "0 kcal"}</small>${meta?.note ? `<em>${escapeHTML(meta.note)}</em>` : ""}</span></button>`).join("");
  root.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.variety = button.dataset.variety;
    renderVarieties();
    renderContainers();
    updateCustomField();
    updateEstimate();
    autoAdvance("format-step", 3);
  }));
}

function renderContainers() {
  const root = document.querySelector("#container-options");
  root.innerHTML = CONTAINERS.map((container) => {
    const visual = `<span class="vessel-art ${container.id}" style="${artStyle(state.brand, state.variety)}"><i class="vessel-shine"></i><i class="vessel-label"></i><b>${escapeHTML(brandMark(state.brand))}</b></span>`;
    return `<button class="container-option${container.id === state.container ? " is-active" : ""}" data-container="${container.id}" type="button"><span class="format-stage">${visual}</span><span class="format-name">${container.name}</span></button>`;
  }).join("");
  root.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => setContainer(button.dataset.container)));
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
  autoAdvance(id === "fountain-cup" ? "fountain-profile-panel" : "size-step", 3);
}

function renderFountainProfiles() {
  const root = document.querySelector("#fountain-profile-options");
  root.innerHTML = Object.entries(FOUNTAIN_PROFILES).map(([id, profile]) => `<button class="fountain-profile-option${id === state.fountainProfile ? " is-active" : ""}" data-profile="${id}" type="button"><b>${escapeHTML(profile.name)}</b><small>${profile.custom ? "Choose label + enter ml" : `${profile.sizes.length} published sizes`}</small></button>`).join("");
  root.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.fountainProfile = button.dataset.profile;
    const preferred = byFountainProfile(state.fountainProfile).sizes[0];
    state.sizeMl = preferred[0];
    state.sizeLabel = preferred[1];
    renderSizes();
    updateEstimate();
    autoAdvance("size-step", 3);
  }));
}

function renderSizes() {
  const container = byContainer(state.container);
  const root = document.querySelector("#size-options");
  const fountainProfile = byFountainProfile(state.fountainProfile);
  const sizes = [...(state.container === "fountain-cup" ? fountainProfile.sizes : container.sizes)];
  root.innerHTML = sizes.map(([ml, label]) => `<button class="size-option${ml === state.sizeMl && label === state.sizeLabel ? " is-active" : ""}" data-ml="${ml}" data-label="${escapeHTML(label)}" type="button">${escapeHTML(label)}</button>`).join("");
  root.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.sizeMl = Number(button.dataset.ml);
    state.sizeLabel = button.dataset.label;
    renderSizes();
    updateEstimate();
    autoAdvance("ice-step", 4);
  }));
  const fountainPanel = document.querySelector("#fountain-profile-panel");
  fountainPanel.hidden = state.container !== "fountain-cup";
  renderFountainProfiles();
  document.querySelector("#fountain-profile-note").textContent = fountainProfile.note;
  const source = document.querySelector("#fountain-profile-source");
  source.hidden = !fountainProfile.source;
  source.href = fountainProfile.source || "#";
  const customSize = state.container === "custom" || (state.container === "fountain-cup" && fountainProfile.custom);
  document.querySelector("#custom-size-field").hidden = !customSize;
  document.querySelector("#custom-size-label").textContent = state.container === "fountain-cup" ? "Measured fill (ml)" : "Custom size (ml)";
}

function updateCustomField() {
  document.querySelector("#custom-name-field").hidden = !(state.brand === "Other / custom" || state.variety.includes("Custom"));
}

function selectedProduct() {
  const brandName = state.brand || CATALOG[0].name;
  const brand = byName(brandName);
  const varietyName = state.variety || brand.varieties[0][0];
  const density = brand.varieties.find(([name]) => name === varietyName)?.[1] ?? 42;
  const isCustom = state.brand === "Other / custom" || state.variety.includes("Custom");
  const customName = isCustom ? document.querySelector("#entry-custom-name").value.trim() : "";
  const fountainProfile = byFountainProfile(state.fountainProfile);
  const customSize = state.container === "custom" || (state.container === "fountain-cup" && fountainProfile.custom);
  const sizeMl = customSize ? Math.max(1, Number(document.querySelector("#entry-custom-size").value || 350)) : state.sizeMl;
  const sizeLabel = customSize ? `${state.container === "fountain-cup" ? `${state.sizeLabel} · ` : ""}${sizeMl} ml` : state.sizeLabel;
  return { brand, brandName: customName || brandName, varietyName, density, sizeMl, sizeLabel, imageUrl: "", barcode: "", dataSource: "Curated catalogue estimate" };
}

function updateEstimate() {
  const product = selectedProduct();
  const iceFactor = state.container === "fountain-cup" ? ICE_FACTORS[state.ice] : 1;
  document.querySelector("#entry-calories").value = Math.round(product.density * product.sizeMl / 100 * iceFactor);
  document.querySelector("#preview-name").textContent = `${product.brandName} · ${product.varietyName}`;
  const fountainContext = state.container === "fountain-cup" ? ` · ${byFountainProfile(state.fountainProfile).shortName}` : "";
  document.querySelector("#preview-format").textContent = `${product.sizeLabel} ${byContainer(state.container).name.toLowerCase()}${fountainContext}`;
  document.querySelector("#preview-ice").textContent = ICE_LABELS[state.ice];
  const dock = document.querySelector("#dock-art");
  dock.innerHTML = `<span class="preview-vessel ${state.container}" style="--preview-color:${product.brand.color};--preview-ink:${product.brand.ink};--art-accent:${ART_ACCENTS[variantData(state.brand, state.variety).meta.kind] || "#f4f1ea"}"><span>${escapeHTML(brandMark(state.brand))}</span></span>`;
  const meta = variantData(state.brand, state.variety).meta;
  document.querySelector("#preview-source").textContent = `${meta.note || meta.tag || "Curated cola"} · ${product.density ? `${product.density} kcal / 100 ml` : "0 kcal"}. Package label is final.`;
  const quantity = Number(document.querySelector("#entry-quantity").value);
  document.querySelector("#submit-label").textContent = quantity > 1 ? `Log ${quantity} pours` : "Log this pour";
}

function openEntry() {
  const now = new Date();
  document.querySelector("#entry-date").value = dateKey(state.selectedDate || now);
  document.querySelector("#entry-time").value = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  document.querySelector("#entry-quantity").value = 1;
  document.querySelector("#entry-custom-name").value = "";
  state.ice = "none";
  document.querySelectorAll("#ice-options button").forEach((button) => button.classList.toggle("is-active", button.dataset.ice === state.ice));
  state.flowStep = 1;
  renderBrands();
  renderVarieties();
  renderContainers();
  renderSizes();
  updateCustomField();
  updateFlowProgress();
  document.querySelector("#entry-modal").hidden = false;
  document.body.classList.add("modal-open");
  updateEstimate();
  document.querySelector("#entry-scroll").scrollTop = 0;
  setTimeout(() => document.querySelector("#close-entry").focus(), 50);
}

function closeEntry() {
  document.querySelector("#entry-modal").hidden = true;
  document.body.classList.remove("modal-open");
}

function openSettings() {
  document.querySelector("#settings-modal").hidden = false;
  document.body.classList.add("modal-open");
  setTimeout(() => document.querySelector("#close-settings").focus(), 40);
}

function closeSettings() {
  document.querySelector("#settings-modal").hidden = true;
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
      imageUrl: "", barcode: "", dataSource: product.dataSource,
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
  const sortedDays = Object.keys(dateCounts).sort();
  let longestStreak = 0;
  let currentStreak = 0;
  let previousOrdinal = null;
  sortedDays.forEach((key) => {
    const [year, month, day] = key.split("-").map(Number);
    const ordinal = Math.floor(Date.UTC(year, month - 1, day) / 86400000);
    currentStreak = previousOrdinal !== null && ordinal === previousOrdinal + 1 ? currentStreak + 1 : 1;
    longestStreak = Math.max(longestStreak, currentStreak);
    previousOrdinal = ordinal;
  });
  const hourCounts = countBy(entries.filter((entry) => entry.time), (entry) => String(entry.time).slice(0, 2));
  const peakHour = topKey(hourCounts);
  const firstEntry = [...entries].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))[0] || null;
  return {
    total: entries.length, totalMl, totalCalories, zeroCount, icedCount, favorite,
    brandCounts, varietyCounts, containerCounts, sizeCounts, dateCounts, monthly,
    favoriteCount: brandCounts[favorite] || 0, longestStreak, peakHour, firstEntry,
  };
}

function populateYears() {
  const years = new Set(state.entries.map((entry) => dateFromKey(entry.date).getFullYear()));
  years.add(new Date().getFullYear());
  const sorted = [...years].sort((a, b) => b - a);
  if (!sorted.includes(Number(state.statsYear))) state.statsYear = sorted[0];
  document.querySelector("#stats-year-value").textContent = state.statsYear;
  document.querySelector("#stats-year-down").disabled = Number(state.statsYear) <= Math.min(...sorted);
  document.querySelector("#stats-year-up").disabled = Number(state.statsYear) >= Math.max(...sorted);
}

function stepStatsYear(direction) {
  const years = [...new Set([...state.entries.map((entry) => dateFromKey(entry.date).getFullYear()), new Date().getFullYear()])].sort((a, b) => b - a);
  const index = Math.max(0, years.indexOf(Number(state.statsYear)));
  const nextIndex = Math.min(years.length - 1, Math.max(0, index + direction));
  state.statsYear = years[nextIndex];
  renderStats();
}

function formatStudyNumber(value) {
  if (!Number.isFinite(value) || value === 0) return "0";
  if (Math.abs(value) >= 100) return formatNumber(Math.round(value));
  if (Math.abs(value) >= 10) return value.toFixed(1);
  if (Math.abs(value) >= .01) return value.toFixed(2);
  return value.toExponential(2);
}

function renderVolumeStudy(stats) {
  const reference = VOLUME_REFERENCES[state.volumeMode] || VOLUME_REFERENCES.crate;
  const ratio = stats.totalMl / reference.ml;
  const whole = Math.floor(ratio);
  const remainder = ratio - whole;
  const oneName = reference.name;
  const pluralName = reference.short;

  document.querySelector("#volume-litres").textContent = (stats.totalMl / 1000).toFixed(1);
  document.querySelector("#volume-kicker").textContent = pluralName;
  document.querySelector("#volume-value").textContent = `${formatStudyNumber(ratio)}×`;
  document.querySelector("#volume-detail").textContent = `One ${oneName} holds ${reference.ml < 1000 ? `${reference.ml} ml` : `${formatStudyNumber(reference.ml / 1000)} litres`}.`;
  document.querySelector("#volume-caption").textContent = stats.totalMl
    ? ratio < 1
      ? `${Math.round(ratio * 100)}% of one ${oneName}.`
      : `${formatNumber(whole)} complete ${whole === 1 ? oneName : pluralName}${remainder >= .002 ? `, plus ${Math.round(remainder * 100)}% of the next.` : "."}`
    : "Your first pour will begin the study.";

  document.querySelectorAll("#volume-bars .volume-bar").forEach((button) => {
    const item = VOLUME_REFERENCES[button.dataset.volumeMode];
    const itemRatio = stats.totalMl / item.ml;
    const itemWhole = Math.floor(itemRatio);
    const itemRemainder = itemRatio - itemWhole;
    const progress = !stats.totalMl ? 0 : itemRatio < 1 ? itemRatio * 100 : itemRemainder * 100;
    button.style.setProperty("--bar-fill", `${Math.max(progress ? 2 : 0, Math.min(100, progress))}%`);
    button.lastElementChild.textContent = `${formatStudyNumber(itemRatio)}×`;
    button.classList.toggle("has-coverage", itemWhole >= 1);
    button.classList.toggle("is-active", button.dataset.volumeMode === state.volumeMode);
  });
}

function renderRhythmStory(entries, monthIndex) {
  const monthEntries = entries.filter((entry) => dateFromKey(entry.date).getMonth() === monthIndex);
  const monthName = new Date(Number(state.statsYear), monthIndex, 1).toLocaleDateString("en", { month: "long" });
  const litres = monthEntries.reduce((sum, entry) => sum + Number(entry.sizeMl || 0), 0) / 1000;
  const favorite = topKey(countBy(monthEntries, (entry) => entry.brand));
  document.querySelector("#rhythm-detail").innerHTML = monthEntries.length
    ? `<b>${monthName}</b><span>${monthEntries.length} pours · ${litres.toFixed(1)} L · ${escapeHTML(favorite)} led the month.</span>`
    : `<b>${monthName}</b><span>A quiet month. No pours recorded.</span>`;
  document.querySelectorAll("#monthly-chart .month-bar-wrap").forEach((button) => button.classList.toggle("is-active", Number(button.dataset.month) === monthIndex));
}

function renderWeaveStory(name, count, total) {
  document.querySelector("#weave-detail").innerHTML = name
    ? `<b>${escapeHTML(name)}</b><span>${count} ${count === 1 ? "pour" : "pours"} · ${total ? Math.round(count / total * 100) : 0}% of this study.</span>`
    : "Each colored band is a label. Width shows its share.";
  document.querySelectorAll("#brand-ranking .weave-band").forEach((button) => button.classList.toggle("is-active", button.dataset.brand === name));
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
  document.querySelector("#favorite-detail").textContent = stats.total ? `${stats.favoriteCount} of ${stats.total} pours — ${Math.round(stats.favoriteCount / stats.total * 100)}% of your ${state.season === "all" ? "year" : state.season}.` : "Log your first cola to begin the study.";
  document.querySelector("#distinct-types").textContent = Object.keys(stats.varietyCounts).length;
  renderVolumeStudy(stats);

  const maxMonth = Math.max(...stats.monthly, 1);
  const monthNames = ["J","F","M","A","M","J","J","A","S","O","N","D"];
  const seasonMonths = SEASON_MONTHS[state.season];
  const busiestSeasonMonth = seasonMonths.reduce((best, month) => stats.monthly[month] > stats.monthly[best] ? month : best, seasonMonths[0]);
  const activeMonth = state.activeMonth === null || !seasonMonths.includes(state.activeMonth) ? busiestSeasonMonth : state.activeMonth;
  state.activeMonth = activeMonth;
  document.querySelector("#monthly-chart").innerHTML = stats.monthly.map((count, index) => `<button class="month-bar-wrap${index === activeMonth ? " is-active" : ""}" data-month="${index}" type="button" aria-label="${new Date(2000, index, 1).toLocaleDateString("en", { month: "long" })}: ${count} pours"><span class="month-bar" style="height:${Math.max(count ? 8 : 2, count / maxMonth * 100)}%">${count ? `<b>${count}</b>` : ""}</span><small>${monthNames[index]}</small></button>`).join("");
  document.querySelectorAll("#monthly-chart .month-bar-wrap").forEach((button) => button.addEventListener("click", () => {
    state.activeMonth = Number(button.dataset.month);
    renderRhythmStory(entries, state.activeMonth);
  }));
  renderRhythmStory(entries, activeMonth);

  const brands = Object.entries(stats.brandCounts).sort((a,b) => b[1] - a[1]).slice(0, 7);
  document.querySelector("#brand-ranking").innerHTML = brands.length ? brands.map(([name, count]) => {
    const brand = byName(name);
    const share = stats.total ? count / stats.total * 100 : 0;
    return `<button class="weave-band${name === state.activeBrand ? " is-active" : ""}" data-brand="${escapeHTML(name)}" data-count="${count}" type="button" style="--share:${share};--brand-color:${brand.color};--brand-ink:${brand.ink}"><i>${escapeHTML(brandMark(name))}</i><span>${escapeHTML(shortBrand(name))}</span><b>${count}</b></button>`;
  }).join("") : `<p class="empty-ranking">Your first label will begin the weave.</p>`;
  document.querySelectorAll("#brand-ranking .weave-band").forEach((button) => button.addEventListener("click", () => {
    state.activeBrand = button.dataset.brand;
    renderWeaveStory(state.activeBrand, Number(button.dataset.count), stats.total);
  }));
  const initialBrand = brands.some(([name]) => name === state.activeBrand) ? state.activeBrand : brands[0]?.[0] || "";
  state.activeBrand = initialBrand;
  renderWeaveStory(initialBrand, stats.brandCounts[initialBrand] || 0, stats.total);

  const containers = Object.entries(stats.containerCounts).sort((a,b) => b[1] - a[1]);
  let cursor = 0;
  const segments = containers.map(([, count], index) => { const start = cursor; cursor += stats.total ? count / stats.total * 100 : 0; return `${FORMAT_COLORS[index % FORMAT_COLORS.length]} ${start}% ${cursor}%`; });
  document.querySelector("#mix-ring").style.background = segments.length ? `conic-gradient(${segments.join(",")})` : "#29313c";
  document.querySelector("#mix-legend").innerHTML = containers.length ? containers.slice(0, 6).map(([name, count], index) => `<div class="mix-legend-row" style="--legend-color:${FORMAT_COLORS[index % FORMAT_COLORS.length]}"><i></i><span>${name}</span><b>${Math.round(count / stats.total * 100)}%</b></div>`).join("") : `<div class="mix-legend-row"><span>No formats yet.</span></div>`;

  const zeroShare = stats.total ? Math.round(stats.zeroCount / stats.total * 100) : 0;
  const caloricShare = stats.total ? 100 - zeroShare : 0;
  document.querySelector("#balance-zero").textContent = `${zeroShare}%`;
  document.querySelector("#balance-caloric").textContent = `${caloricShare}%`;
  document.querySelector("#zero-block").style.flexBasis = `${stats.total ? zeroShare : 50}%`;
  document.querySelector("#sugar-block").style.flexBasis = `${stats.total ? caloricShare : 50}%`;
  document.querySelector("#balance-line").style.left = `${zeroShare}%`;
  document.querySelector("#balance-detail").innerHTML = stats.total
    ? `<b>${zeroShare >= caloricShare ? "Zero-led" : "Caloric-led"}</b><span>${stats.zeroCount} zero-calorie and ${stats.total - stats.zeroCount} caloric pours.</span>`
    : "Your recipe split appears here.";

  document.querySelector("#go-to-variety").textContent = topKey(stats.varietyCounts);
  document.querySelector("#go-to-container").textContent = topKey(stats.containerCounts);
  document.querySelector("#go-to-size").textContent = topKey(stats.sizeCounts);
  const busy = topKey(stats.dateCounts);
  document.querySelector("#busiest-day").textContent = busy === "—" ? "—" : `${dateFromKey(busy).toLocaleDateString("en", { month: "short", day: "numeric" })} · ${stats.dateCounts[busy]} ${stats.dateCounts[busy] === 1 ? "pour" : "pours"}`;
  document.querySelector("#longest-streak").textContent = `${stats.longestStreak} ${stats.longestStreak === 1 ? "day" : "days"}`;
  document.querySelector("#peak-hour").textContent = stats.peakHour === "—" ? "—" : new Date(2000, 0, 1, Number(stats.peakHour)).toLocaleTimeString("en", { hour: "numeric" });
  document.querySelector("#first-pour").textContent = stats.firstEntry ? dateFromKey(stats.firstEntry.date).toLocaleDateString("en", { month: "short", day: "numeric" }) : "—";
  document.querySelector("#day-record").textContent = busy === "—" ? "—" : `${stats.dateCounts[busy]} ${stats.dateCounts[busy] === 1 ? "pour" : "pours"}`;
  const streakSlots = 12;
  document.querySelector("#streak-bars").innerHTML = Array.from({ length: streakSlots }, (_, index) => `<i class="${index < Math.min(stats.longestStreak, streakSlots) ? "is-active" : ""}"></i>`).join("");
  const peakMarker = document.querySelector("#peak-hour-marker");
  peakMarker.classList.toggle("is-empty", stats.peakHour === "—");
  peakMarker.style.left = `${stats.peakHour === "—" ? 0 : Number(stats.peakHour) / 24 * 100}%`;
  const busyCount = busy === "—" ? 0 : stats.dateCounts[busy];
  document.querySelector("#day-record-bars").innerHTML = Array.from({ length: 8 }, (_, index) => `<i class="${index < Math.min(busyCount, 8) ? "is-active" : ""}"></i>`).join("");

  const referenceWeight = state.referenceWeight;
  const runDistance = stats.totalCalories / referenceWeight;
  document.querySelector("#run-distance").textContent = `${runDistance >= 100 ? formatNumber(Math.round(runDistance)) : runDistance.toFixed(1)} km`;
  document.querySelector("#run-detail").textContent = `${referenceWeight} kg reference · approximately 1 kcal/kg/km. Individual energy use varies.`;

  const zeroVolumeByDay = entries.filter((entry) => Number(entry.calories || 0) === 0).reduce((days, entry) => {
    days[entry.date] = (days[entry.date] || 0) + Number(entry.sizeMl || 0);
    return days;
  }, {});
  const peakZeroMl = Math.max(0, ...Object.values(zeroVolumeByDay));
  const screeningAspartameMg = peakZeroMl / 330 * HEALTH_REFERENCES.aspartameMgPer330Ml;
  const aspartameAdiMg = referenceWeight * HEALTH_REFERENCES.aspartameAdiMgPerKg;
  const aspartameShare = aspartameAdiMg ? screeningAspartameMg / aspartameAdiMg * 100 : 0;
  document.querySelector("#aspartame-share").textContent = `${aspartameShare ? Math.max(1, Math.round(aspartameShare)) : 0}%`;
  const aspartameMeter = document.querySelector("#aspartame-meter");
  aspartameMeter.style.width = `${Math.min(100, aspartameShare)}%`;
  aspartameMeter.classList.toggle("is-over", aspartameShare >= 100);
  document.querySelector("#aspartame-detail").textContent = peakZeroMl
    ? `Aspartame scenario: ${formatNumber(Math.round(screeningAspartameMg))} mg from logged zero/diet volume, assuming ${HEALTH_REFERENCES.aspartameMgPer330Ml} mg per 330 ml. JECFA reference: ${formatNumber(aspartameAdiMg)} mg/day at ${referenceWeight} kg, before other foods.`
    : "No zero-calorie pours in this edition.";

  const volumeByDay = entries.reduce((days, entry) => {
    days[entry.date] = (days[entry.date] || 0) + Number(entry.sizeMl || 0);
    return days;
  }, {});
  const peakColaMl = Math.max(0, ...Object.values(volumeByDay));
  const screeningPhosphorusMg = peakColaMl / 1000 * HEALTH_REFERENCES.phosphorusMgPerL;
  const phosphateAdiMg = referenceWeight * HEALTH_REFERENCES.phosphateAdiMgPerKg;
  const phosphateShare = phosphateAdiMg ? screeningPhosphorusMg / phosphateAdiMg * 100 : 0;
  document.querySelector("#phosphate-share").textContent = `${phosphateShare ? Math.max(1, Math.round(phosphateShare)) : 0}%`;
  document.querySelector("#phosphate-detail").textContent = peakColaMl
    ? `About ${formatNumber(Math.round(screeningPhosphorusMg))} mg phosphorus at ${HEALTH_REFERENCES.phosphorusMgPerL} mg/L. EFSA reference: ${formatNumber(phosphateAdiMg)} mg/day at ${referenceWeight} kg; food from the rest of the day also counts.`
    : "No pours in this edition.";

  const peakCarbonationGrams = peakColaMl / 1000 * HEALTH_REFERENCES.dissolvedCo2GPerL;
  const carbonationGrams = stats.totalMl / 1000 * HEALTH_REFERENCES.dissolvedCo2GPerL;
  document.querySelector("#carbonation-status").textContent = "No numeric ADI";
  document.querySelector("#carbonation-detail").textContent = stats.totalMl
    ? `JECFA does not expect a toxicological hazard at normal food-use levels. Peak logged day: about ${formatStudyNumber(peakCarbonationGrams)} g dissolved CO₂; ${formatStudyNumber(carbonationGrams)} g in this edition. This is not an unlimited-intake or symptom-free claim.`
    : "JECFA does not expect a toxicological hazard at normal food-use levels. Log a pour to add your peak-day estimate; “not specified” does not mean unlimited.";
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
  downloadBlob(JSON.stringify({ app: "COLA / INDEX", version: 3, exportedAt: new Date().toISOString(), referenceWeight: state.referenceWeight, entries: state.entries }, null, 2), "application/json", `cola-index-backup-${dateKey(new Date())}.json`);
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
      return { ...entry, id: entry.id || uid(), container, fountainProfile, imageUrl: "", dataSource: entry.dataSource || "Curated catalogue estimate" };
    });
    if (!window.confirm(`Import ${valid.length} pours? This replaces the archive currently on this device.`)) return;
    state.entries = valid;
    state.referenceWeight = Math.min(250, Math.max(35, Number(data.referenceWeight) || state.referenceWeight));
    state.demo = false; saveStore(); renderAll(); showToast(`${valid.length} pours imported.`);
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
  const reference = VOLUME_REFERENCES[state.volumeMode] || VOLUME_REFERENCES.crate;
  const ratio = stats.totalMl / reference.ml;
  const posterRunDistance = stats.totalCalories / state.referenceWeight;
  const posterZeroByDay = entries.filter((entry) => Number(entry.calories || 0) === 0).reduce((days, entry) => { days[entry.date] = (days[entry.date] || 0) + Number(entry.sizeMl || 0); return days; }, {});
  const posterPeakZeroMl = Math.max(0, ...Object.values(posterZeroByDay));
  const posterAspartameShare = posterPeakZeroMl / 330 * 300 / (state.referenceWeight * 40) * 100;
  const canvas = document.createElement("canvas");
  canvas.width = 1400; canvas.height = 1800;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f4f1ea"; ctx.fillRect(0, 0, 1400, 1800);
  ctx.fillStyle = "#ee3a31"; ctx.fillRect(0, 0, 1400, 720);
  ctx.fillStyle = "#d5ee75"; ctx.fillRect(0, 0, 34, 720);
  ctx.fillStyle = "#bad9ea"; ctx.beginPath(); ctx.arc(1180, 80, 310, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f4f1ea"; ctx.fillRect(80, 45, 470, 4);
  ctx.fillStyle = "#10151f"; ctx.font = "800 22px Arial"; ctx.fillText("COLA / INDEX · ANNUAL POUR STUDY", 80, 95);
  ctx.textAlign = "right"; ctx.font = "900 54px Arial"; ctx.fillText(String(state.statsYear), 1320, 96); ctx.font = "700 14px Arial"; ctx.fillText(state.season.toUpperCase(), 1320, 124); ctx.textAlign = "left";
  ctx.fillStyle = "#10151f"; ctx.font = "900 112px Arial";
  let titleY = wrapCanvasText(ctx, stats.total ? stats.favorite : "NO POURS", 80, 235, 730, 104, 2);
  ctx.fillStyle = "#f4f1ea"; ctx.fillText("DEFINED", 80, titleY + 5); ctx.fillText(state.season === "all" ? "THE YEAR." : `${state.season.toUpperCase()}.`, 80, titleY + 115);
  ctx.font = "700 23px Arial"; ctx.fillText(stats.total ? `${stats.favoriteCount} OF ${stats.total} POURS · ${Math.round(stats.favoriteCount / stats.total * 100)}% OF THIS STUDY` : "LOG YOUR FIRST COLA TO BEGIN THE STUDY", 82, 645);

  const boardX = 850, boardY = 165, boardW = 480, boardH = 500;
  ctx.save(); ctx.shadowColor = "rgba(16,21,31,.26)"; ctx.shadowBlur = 34; ctx.shadowOffsetY = 24; ctx.fillStyle = "#10151f"; ctx.fillRect(boardX, boardY, boardW, boardH); ctx.restore();
  ctx.fillStyle = "rgba(255,255,255,.56)"; ctx.font = "800 13px Arial"; ctx.fillText("RECORDED VOLUME", boardX + 32, boardY + 42);
  ctx.fillStyle = "#d5ee75"; ctx.font = "900 78px Arial"; ctx.fillText((stats.totalMl / 1000).toFixed(1), boardX + 30, boardY + 120); ctx.fillStyle = "rgba(255,255,255,.52)"; ctx.font = "900 17px Arial"; ctx.fillText("L", boardX + 232, boardY + 79);
  const referenceRows = Object.entries(VOLUME_REFERENCES);
  const referenceColors = ["#a82522","#527f94","#697443","#8a7020","#914944"];
  const referenceCoverageColors = ["#f4a7a2","#cfe6f0","#e6f3ae","#f7e49b","#f5c6c2"];
  referenceRows.forEach(([key,item], index) => {
    const itemRatio = stats.totalMl / item.ml;
    const whole = Math.floor(itemRatio);
    const remainder = itemRatio - whole;
    const progress = !stats.totalMl ? 0 : itemRatio < 1 ? itemRatio : remainder;
    const y = boardY + 174 + index * 57;
    if (key === state.volumeMode) { ctx.fillStyle = "rgba(255,255,255,.065)"; ctx.fillRect(boardX + 14,y - 24,boardW - 28,48); ctx.fillStyle = "#d5ee75"; ctx.fillRect(boardX + 14,y - 13,4,26); }
    ctx.fillStyle = "rgba(255,255,255,.78)"; ctx.font = "800 12px Arial"; ctx.fillText(item.name.toUpperCase(), boardX + 30, y - 7);
    ctx.fillStyle = whole >= 1 ? referenceCoverageColors[index] : "rgba(255,255,255,.12)"; ctx.fillRect(boardX + 30,y + 6,260,10); ctx.fillStyle = referenceColors[index]; ctx.fillRect(boardX + 30,y + 6,Math.max(progress ? 5 : 0,260 * progress),10);
    ctx.fillStyle = "#ffffff"; ctx.font = "900 18px Arial"; ctx.textAlign = "right"; ctx.fillText(`${formatStudyNumber(itemRatio)}×`, boardX + boardW - 28, y + 12); ctx.textAlign = "left";
  });
  ctx.fillStyle = "rgba(255,255,255,.48)"; ctx.font = "700 11px Arial"; ctx.fillText(`${formatStudyNumber(ratio)} ${reference.short.toUpperCase()}`, boardX + 30, boardY + boardH - 25);

  const metricY = 720; const metricW = 350;
  const metrics = [["TOTAL POURS", stats.total], ["VOLUME", `${(stats.totalMl/1000).toFixed(1)} L`], ["EST. ENERGY", `${formatNumber(stats.totalCalories)} KCAL`], ["ZERO SHARE", `${stats.total ? Math.round(stats.zeroCount/stats.total*100) : 0}%`]];
  metrics.forEach(([label, value], index) => {
    const x = index * metricW; ctx.strokeStyle = "#c9c3b7"; ctx.strokeRect(x, metricY, metricW, 225);
    ctx.fillStyle = "#6d726f"; ctx.font = "700 16px Arial"; ctx.fillText(label, x + 40, metricY + 52);
    ctx.fillStyle = "#10151f"; ctx.font = "900 48px Arial"; ctx.fillText(String(value), x + 40, metricY + 150);
  });

  ctx.fillStyle = "#10151f"; ctx.font = "900 32px Arial"; ctx.fillText("POUR RHYTHM", 80, 1025);
  ctx.fillStyle = "#6d726f"; ctx.font = "700 14px Arial"; ctx.fillText("MONTH BY MONTH", 80, 1055);
  const chartX = 80, chartY = 1120, chartW = 760, chartH = 330, gap = 13;
  const barW = (chartW - gap * 11) / 12; const maxMonth = Math.max(...stats.monthly, 1);
  const monthNames = ["J","F","M","A","M","J","J","A","S","O","N","D"];
  stats.monthly.forEach((count, index) => {
    const h = Math.max(4, count / maxMonth * chartH); const x = chartX + index * (barW + gap);
    ctx.fillStyle = "#ee3a31"; ctx.fillRect(x, chartY + chartH - h, barW, h);
    ctx.fillStyle = "#6d726f"; ctx.font = "700 14px Arial"; ctx.textAlign = "center"; ctx.fillText(monthNames[index], x + barW/2, chartY + chartH + 30);
    if (count) { ctx.fillStyle = "#10151f"; ctx.fillText(String(count), x + barW/2, chartY + chartH - h - 12); }
  });
  ctx.textAlign = "left";

  ctx.fillStyle = "#10151f"; ctx.font = "900 32px Arial"; ctx.fillText("TASTE WEAVE", 910, 1025);
  ctx.fillStyle = "#6d726f"; ctx.font = "700 14px Arial"; ctx.fillText("LABEL SHARE", 910, 1055);
  const topBrands = Object.entries(stats.brandCounts).sort((a,b) => b[1]-a[1]).slice(0,5); const maxBrand = topBrands[0]?.[1] || 1;
  topBrands.forEach(([name,count], index) => {
    const y = 1120 + index * 70; ctx.fillStyle = "#10151f"; ctx.font = "700 18px Arial"; ctx.fillText(name.slice(0,26), 910, y);
    ctx.fillStyle = "#ded8cd"; ctx.fillRect(910, y + 15, 370, 22); ctx.fillStyle = byName(name).color; ctx.fillRect(910, y + 15, 370 * count/maxBrand, 22);
    ctx.fillStyle = "#10151f"; ctx.font = "800 18px Arial"; ctx.fillText(String(count), 1300, y + 31);
  });

  ctx.fillStyle = "#bad9ea"; ctx.fillRect(0, 1560, 1400, 240);
  ctx.fillStyle = "#d5ee75"; ctx.fillRect(1010, 1560, 390, 240);
  ctx.fillStyle = "#10151f"; ctx.font = "900 34px Arial"; ctx.fillText("SIGNATURES", 80, 1630);
  ctx.font = "700 17px Arial"; ctx.fillText(`GO-TO: ${topKey(stats.varietyCounts)}`, 80, 1685); ctx.fillText(`FORMAT: ${topKey(stats.containerCounts)}`, 80, 1725);
  ctx.font = "700 12px Arial"; ctx.fillText(`RUN EQUIVALENT: ${posterRunDistance >= 100 ? formatNumber(Math.round(posterRunDistance)) : posterRunDistance.toFixed(1)} KM AT ${state.referenceWeight} KG · ASPARTAME SCREEN: ${posterAspartameShare ? Math.max(1,Math.round(posterAspartameShare)) : 0}% OF DAILY ADI ON PEAK ZERO/DIET DAY`, 80, 1764);
  ctx.textAlign = "right"; ctx.font = "900 28px Arial"; ctx.fillText("ANNUAL POUR STUDY", 1320, 1695); ctx.font = "700 14px Arial"; ctx.fillText("COLA / INDEX", 1320, 1725); ctx.textAlign = "left";
  canvas.toBlob((blob) => { if (!blob) return; const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = `cola-index-pour-study-${state.statsYear}-${state.season}.png`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); showToast("Your Annual Pour Study is ready."); }, "image/png");
}

function renderAll() {
  document.querySelector("#reference-weight").value = state.referenceWeight;
  renderDemoBanner(); renderCalendar(); renderDay(); renderStats();
}

document.querySelectorAll(".view-tab").forEach((tab) => tab.addEventListener("click", () => switchView(tab.dataset.view)));
document.querySelector("#previous-month").addEventListener("click", () => { state.cursor = new Date(state.cursor.getFullYear(), state.cursor.getMonth() - 1, 1); renderCalendar(); });
document.querySelector("#next-month").addEventListener("click", () => { state.cursor = new Date(state.cursor.getFullYear(), state.cursor.getMonth() + 1, 1); renderCalendar(); });
document.querySelector("#today-button").addEventListener("click", () => selectDate(new Date()));
document.querySelector("#open-entry").addEventListener("click", openEntry);
document.querySelector("#add-selected-day").addEventListener("click", openEntry);
document.querySelector("#open-settings").addEventListener("click", openSettings);
document.querySelector("#close-entry").addEventListener("click", closeEntry);
document.querySelector("#close-settings").addEventListener("click", closeSettings);
document.querySelector("#entry-modal").addEventListener("click", (event) => { if (event.target.id === "entry-modal") closeEntry(); });
document.querySelector("#settings-modal").addEventListener("click", (event) => { if (event.target.id === "settings-modal") closeSettings(); });
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!document.querySelector("#entry-modal").hidden) closeEntry();
  if (!document.querySelector("#settings-modal").hidden) closeSettings();
});
document.querySelector("#entry-custom-name").addEventListener("input", updateEstimate);
document.querySelector("#entry-custom-size").addEventListener("input", updateEstimate);
document.querySelectorAll("#ice-options button").forEach((button) => button.addEventListener("click", () => {
  state.ice = button.dataset.ice;
  document.querySelectorAll("#ice-options button").forEach((item) => item.classList.toggle("is-active", item === button));
  updateEstimate();
  autoAdvance("review-step", 5);
}));
document.querySelector("#quantity-down").addEventListener("click", () => { const input = document.querySelector("#entry-quantity"); input.value = Math.max(1, Number(input.value) - 1); updateEstimate(); });
document.querySelector("#quantity-up").addEventListener("click", () => { const input = document.querySelector("#entry-quantity"); input.value = Math.min(12, Number(input.value) + 1); updateEstimate(); });
document.querySelector("#entry-form").addEventListener("submit", submitEntry);
document.querySelector("#stats-year-down").addEventListener("click", () => stepStatsYear(1));
document.querySelector("#stats-year-up").addEventListener("click", () => stepStatsYear(-1));
document.querySelectorAll("#volume-bars .volume-bar").forEach((button) => button.addEventListener("click", () => {
  state.volumeMode = button.dataset.volumeMode;
  renderVolumeStudy(buildStats(filteredEntries()));
}));
document.querySelectorAll(".season-tab").forEach((button) => button.addEventListener("click", () => {
  state.season = button.dataset.season;
  document.querySelectorAll(".season-tab").forEach((item) => item.classList.toggle("is-active", item === button));
  renderStats();
}));
document.querySelector("#download-poster").addEventListener("click", downloadPoster);
document.querySelector("#reference-weight").addEventListener("change", (event) => {
  state.referenceWeight = Math.min(250, Math.max(35, Number(event.target.value) || 70));
  event.target.value = state.referenceWeight;
  saveStore(); renderStats();
});
document.querySelector("#export-json").addEventListener("click", exportJson);
document.querySelector("#export-csv").addEventListener("click", exportCsv);
document.querySelector("#import-json").addEventListener("change", importJson);
document.querySelector("#clear-data").addEventListener("click", clearData);
document.querySelector("#start-fresh").addEventListener("click", () => { state.entries = []; state.demo = false; saveStore(); renderAll(); showToast("A clean calendar is ready."); });

renderBrands();
renderVarieties();
renderContainers();
renderSizes();
renderAll();

if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js").catch(() => {}));
