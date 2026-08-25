const STORAGE_KEY = "cola-index-v1";

const CATALOG = [
  { name: "Coca-Cola", color: "#ee3a31", ink: "#ffffff", varieties: [
    ["Original Taste", 42], ["Zero Sugar", 0], ["Diet Coke / Light", 0], ["Cherry", 42],
    ["Vanilla", 42], ["Cherry Vanilla", 42], ["Caffeine Free", 42], ["Life", 27],
  ] },
  { name: "Pepsi", color: "#147bb1", ink: "#ffffff", varieties: [
    ["Regular", 43], ["Zero Sugar / Max", 0], ["Diet Pepsi", 0], ["Wild Cherry", 43],
    ["Lime", 43], ["Nitro", 42],
  ] },
  { name: "Dr Pepper", color: "#74151a", ink: "#ffffff", varieties: [
    ["Original", 42], ["Zero Sugar", 0], ["Diet", 0], ["Cherry", 42], ["Cream Soda", 42],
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
  { id: "fountain-cup", name: "Fountain cup", sizes: [[250, "Small · ≈250 ml"], [400, "Medium · ≈400 ml"], [600, "Large · ≈600 ml"], [900, "XL · ≈900 ml"]] },
  { id: "mcdonalds-cup", name: "McDonald's cup", sizes: [[250, "Small · ≈250 ml"], [400, "Medium · ≈400 ml"], [600, "Large · ≈600 ml"]] },
  { id: "restaurant-glass", name: "Restaurant glass", sizes: [[250, "250 ml"], [300, "300 ml"], [400, "400 ml"], [500, "500 ml"]] },
  { id: "edition", name: "World Cup / edition", sizes: [[250, "250 ml"], [330, "330 ml"], [350, "350 ml"], [355, "355 ml"], [500, "500 ml"], [600, "600 ml"]] },
  { id: "japan-mini", name: "Japan mini", sizes: [[160, "160 ml"], [190, "190 ml"], [250, "250 ml"], [280, "280 ml"], [300, "300 ml"]] },
  { id: "custom", name: "Custom", sizes: [[350, "Custom size"]] },
];

const ICE_LABELS = { none: "No ice", light: "Light ice", regular: "Regular ice", extra: "Extra ice" };
const ICE_FACTORS = { none: 1, light: .92, regular: .82, extra: .70 };
const SEASON_MONTHS = { all: [0,1,2,3,4,5,6,7,8,9,10,11], winter: [11,0,1], spring: [2,3,4], summer: [5,6,7], autumn: [8,9,10] };
const FORMAT_COLORS = ["#ee3a31", "#bad9ea", "#d5ee75", "#fbaf40", "#9b6cc0", "#5cc3a5", "#f181b1", "#d7d7d2", "#6574b8"];

const pad = (value) => String(value).padStart(2, "0");
const dateKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const dateFromKey = (key) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d); };
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const byName = (name) => CATALOG.find((brand) => brand.name === name) || CATALOG[CATALOG.length - 1];
const byContainer = (id) => CONTAINERS.find((container) => container.id === id) || CONTAINERS[0];
const countBy = (items, getter) => items.reduce((counts, item) => { const key = getter(item); counts[key] = (counts[key] || 0) + 1; return counts; }, {});
const topKey = (counts) => Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] || "—";
const formatNumber = (value) => Number(value || 0).toLocaleString();

function makeEntry({ date, time = "12:00", brand, variety, container, sizeMl, sizeLabel, ice = "none" }) {
  const brandData = byName(brand);
  const density = brandData.varieties.find((item) => item[0] === variety)?.[1] ?? 42;
  return {
    id: uid(), date, time, brand, variety, container, sizeMl, sizeLabel,
    ice, calories: Math.round(density * sizeMl / 100 * ICE_FACTORS[ice]), createdAt: new Date().toISOString(),
  };
}

function demoEntries() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const specs = [
    [0, 1, "Coca-Cola", "Zero Sugar", "can", 350, "350 ml · Japan", "none"],
    [0, 3, "Pepsi", "Regular", "pet-bottle", 500, "500 ml", "none"],
    [0, 5, "Coca-Cola", "Original Taste", "mcdonalds-cup", 400, "Medium · ≈400 ml", "regular"],
    [0, 5, "Coca-Cola", "Zero Sugar", "can", 190, "190 ml · mini", "none"],
    [0, 8, "Dr Pepper", "Cherry", "can", 355, "355 ml · 12 oz", "none"],
    [0, 11, "Coca-Cola", "Vanilla", "edition", 330, "330 ml", "light"],
    [0, 14, "Pepsi", "Zero Sugar / Max", "can", 330, "330 ml", "none"],
    [0, 16, "Coca-Cola", "Original Taste", "glass-bottle", 200, "200 ml", "none"],
    [0, 18, "Coca-Cola", "Original Taste", "can", 350, "350 ml · Japan", "none"],
    [0, 18, "Coca-Cola", "Zero Sugar", "fountain-cup", 600, "Large · ≈600 ml", "regular"],
    [0, 21, "Fritz-Kola", "Original", "glass-bottle", 330, "330 ml", "none"],
    [0, Math.min(now.getDate(), 24), "Coca-Cola", "Original Taste", "can", 330, "330 ml", "none"],
    [1, 2, "Coca-Cola", "Zero Sugar", "pet-bottle", 500, "500 ml", "none"],
    [1, 7, "Pepsi", "Regular", "can", 355, "355 ml · 12 oz", "none"],
    [1, 12, "Coca-Cola", "Cherry", "can", 330, "330 ml", "none"],
    [1, 17, "Coca-Cola", "Original Taste", "mcdonalds-cup", 600, "Large · ≈600 ml", "extra"],
    [2, 4, "Jarritos", "Mexican Cola", "glass-bottle", 355, "355 ml", "none"],
    [2, 9, "Coca-Cola", "Zero Sugar", "can", 330, "330 ml", "none"],
    [2, 13, "Dr Pepper", "Original", "pet-bottle", 591, "591 ml · 20 oz", "none"],
    [2, 22, "Pepsi", "Zero Sugar / Max", "fountain-cup", 400, "Medium · ≈400 ml", "regular"],
    [3, 6, "Coca-Cola", "Original Taste", "japan-mini", 190, "190 ml", "none"],
    [3, 10, "Coca-Cola", "Vanilla", "can", 355, "355 ml · 12 oz", "none"],
    [4, 3, "Boylan", "Cane Cola", "glass-bottle", 355, "355 ml", "none"],
    [4, 15, "Coca-Cola", "Zero Sugar", "can", 350, "350 ml · Japan", "none"],
    [5, 8, "Pepsi", "Regular", "can", 330, "330 ml", "none"],
    [6, 12, "Coca-Cola", "Original Taste", "pet-bottle", 500, "500 ml", "none"],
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
    if (saved && Array.isArray(saved.entries)) return { entries: saved.entries, demo: Boolean(saved.demo) };
  } catch (error) { console.warn("Could not read saved cola data", error); }
  return { entries: demoEntries(), demo: true };
}

const stored = loadStore();
const state = {
  cursor: new Date(), selectedDate: new Date(), entries: stored.entries, demo: stored.demo,
  statsYear: new Date().getFullYear(), season: "all", container: "can", sizeMl: 330,
  sizeLabel: "330 ml", ice: "none", toastTimer: null,
};

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, entries: state.entries, demo: state.demo }));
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
  const today = dateKey(new Date());
  const selected = dateKey(state.selectedDate);

  document.querySelector("#month-title").textContent = first.toLocaleDateString("en", { month: "long" });
  document.querySelector("#calendar-year").textContent = year;
  grid.innerHTML = "";

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = dateKey(date);
    const pours = entriesForDate(key);
    const day = document.createElement("button");
    day.type = "button";
    day.className = `calendar-day${date.getMonth() !== month ? " is-outside" : ""}${key === today ? " is-today" : ""}${key === selected ? " is-selected" : ""}`;
    day.dataset.date = key;
    day.setAttribute("aria-label", `${date.toLocaleDateString("en", { month: "long", day: "numeric" })}, ${pours.length} ${pours.length === 1 ? "cola" : "colas"}`);
    const chips = pours.slice(0, 4).map((entry) => `<span class="pour-chip" style="${chipStyle(entry)}"><span>${shortBrand(entry.brand)}</span></span>`).join("");
    const more = pours.length > 4 ? `<span class="pour-count">+${pours.length - 4} more</span>` : "";
    const kcal = pours.reduce((sum, entry) => sum + Number(entry.calories || 0), 0);
    day.innerHTML = `<span class="day-number">${date.getDate()}</span><span class="pour-stack">${chips}${more}</span>${pours.length ? `<span class="day-kcal">${formatNumber(kcal)} kcal</span>` : ""}`;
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
        <div class="entry-mark" style="${chipStyle(entry)}">${shortBrand(entry.brand).slice(0, 2).toUpperCase()}</div>
        <div class="entry-copy"><strong>${entry.brand} · ${entry.variety}</strong><span>${entry.time} · ${entry.sizeLabel} ${byContainer(entry.container).name.toLowerCase()} · ${ICE_LABELS[entry.ice] || "No ice"}</span></div>
        <div class="entry-calories"><b>${formatNumber(entry.calories)}</b> kcal</div>
        <button class="delete-entry" data-id="${entry.id}" type="button" aria-label="Delete ${entry.brand} ${entry.variety}">×</button>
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
  root.innerHTML = CONTAINERS.map((container) => `<button class="container-option${container.id === state.container ? " is-active" : ""}" data-container="${container.id}" type="button"><span class="vessel-icon ${container.id}"></span><span>${container.name}</span></button>`).join("");
  root.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => setContainer(button.dataset.container)));
}

function setContainer(id) {
  state.container = id;
  const container = byContainer(id);
  const preferred = container.sizes.find(([ml]) => ml === 330) || container.sizes[0];
  state.sizeMl = preferred[0];
  state.sizeLabel = preferred[1];
  renderContainers();
  renderSizes();
  updateEstimate();
}

function renderSizes() {
  const container = byContainer(state.container);
  const root = document.querySelector("#size-options");
  root.innerHTML = container.sizes.map(([ml, label]) => `<button class="size-option${ml === state.sizeMl && label === state.sizeLabel ? " is-active" : ""}" data-ml="${ml}" data-label="${label}" type="button">${label}</button>`).join("");
  root.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    state.sizeMl = Number(button.dataset.ml);
    state.sizeLabel = button.dataset.label;
    renderSizes();
    updateEstimate();
  }));
  document.querySelector("#custom-size-field").hidden = state.container !== "custom";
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
  const sizeMl = state.container === "custom" ? Math.max(1, Number(document.querySelector("#entry-custom-size").value || 350)) : state.sizeMl;
  const sizeLabel = state.container === "custom" ? `${sizeMl} ml` : state.sizeLabel;
  return { brand, brandName: customName || brandName, varietyName, density, sizeMl, sizeLabel };
}

function updateEstimate() {
  if (!document.querySelector("#entry-brand").value) return;
  const product = selectedProduct();
  document.querySelector("#entry-calories").value = Math.round(product.density * product.sizeMl / 100 * ICE_FACTORS[state.ice]);
  document.querySelector("#preview-name").textContent = `${product.brandName} · ${product.varietyName}`;
  document.querySelector("#preview-format").textContent = `${product.sizeLabel} ${byContainer(state.container).name.toLowerCase()}`;
  document.querySelector("#preview-ice").textContent = ICE_LABELS[state.ice];
  const vessel = document.querySelector("#preview-vessel");
  vessel.className = `preview-vessel ${state.container}`;
  vessel.style.setProperty("--preview-color", product.brand.color);
  vessel.style.setProperty("--preview-ink", product.brand.ink);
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
      calories: Math.max(0, Number(document.querySelector("#entry-calories").value || 0)), createdAt: new Date().toISOString(),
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
    return `<div class="ranking-row"><span>${name}</span><div class="ranking-track"><div class="ranking-fill" style="width:${count / maxBrand * 100}%;--brand-color:${brand.color}"></div></div><b>${count}</b></div>`;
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
  downloadBlob(JSON.stringify({ app: "COLA / INDEX", version: 1, exportedAt: new Date().toISOString(), entries: state.entries }, null, 2), "application/json", `cola-index-backup-${dateKey(new Date())}.json`);
  showToast("Backup exported.");
}

function csvCell(value) { return `"${String(value ?? "").replaceAll('"', '""')}"`; }
function exportCsv() {
  const headers = ["date","time","brand","variety","container","size_ml","size_label","ice","calories"];
  const rows = state.entries.map((entry) => [entry.date, entry.time, entry.brand, entry.variety, byContainer(entry.container).name, entry.sizeMl, entry.sizeLabel, ICE_LABELS[entry.ice] || entry.ice, entry.calories]);
  downloadBlob([headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n"), "text/csv;charset=utf-8", `cola-index-${dateKey(new Date())}.csv`);
  showToast("CSV exported.");
}

async function importJson(event) {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.entries)) throw new Error("Missing entries");
    const valid = data.entries.filter((entry) => entry && entry.date && entry.brand && entry.variety).map((entry) => ({ ...entry, id: entry.id || uid() }));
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
document.querySelector("#entry-brand").addEventListener("change", populateVarieties);
document.querySelector("#entry-variety").addEventListener("change", () => { updateCustomField(); updateEstimate(); });
document.querySelector("#entry-custom-name").addEventListener("input", updateEstimate);
document.querySelector("#entry-custom-size").addEventListener("input", updateEstimate);
document.querySelectorAll("#ice-options button").forEach((button) => button.addEventListener("click", () => {
  state.ice = button.dataset.ice;
  document.querySelectorAll("#ice-options button").forEach((item) => item.classList.toggle("is-active", item === button));
  updateEstimate();
}));
document.querySelector("#quantity-down").addEventListener("click", () => { const input = document.querySelector("#entry-quantity"); input.value = Math.max(1, Number(input.value) - 1); updateEstimate(); });
document.querySelector("#quantity-up").addEventListener("click", () => { const input = document.querySelector("#entry-quantity"); input.value = Math.min(12, Number(input.value) + 1); updateEstimate(); });
document.querySelector("#entry-form").addEventListener("submit", submitEntry);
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
