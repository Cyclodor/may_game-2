const STRATEGY_LABELS = {
  value: "Ценность",
  difficulty: "Сложность",
  cost: "Затратность",
  necessity: "Необходимость",
};

const CATEGORY_STRATEGY_SCORES = {
  Планета: {
    value: "Системообразующая",
    difficulty: "Высокая",
    cost: "Колоссальная",
    necessity: "Стратегическая",
  },
  "Внутренняя система": {
    value: "Логистическая",
    difficulty: "Средняя",
    cost: "Высокая",
    necessity: "Опорная",
  },
  "Планеты-гиганты": {
    value: "Научная",
    difficulty: "Очень высокая",
    cost: "Колоссальная",
    necessity: "Долгосрочная",
  },
  "Планеты земной группы": {
    value: "Высокая",
    difficulty: "Высокая",
    cost: "Очень высокая",
    necessity: "Долгосрочная",
  },
  "Спутники гигантов": {
    value: "Научно-ресурсная",
    difficulty: "Высокая",
    cost: "Высокая",
    necessity: "Подготовительный этап",
  },
  "Спутники земных планет": {
    value: "Логистическая",
    difficulty: "Средняя",
    cost: "Средняя",
    necessity: "Тактическая",
  },
  "Ресурсные объекты": {
    value: "Ресурсная",
    difficulty: "Средняя",
    cost: "Умеренная",
    necessity: "Высокая",
  },
  "Карликовые планеты": {
    value: "Фундаментальная",
    difficulty: "Очень высокая",
    cost: "Высокая",
    necessity: "Исследовательская",
  },
  "Ледяной гигант": {
    value: "Научная",
    difficulty: "Экстремальная",
    cost: "Колоссальная",
    necessity: "Будущее поколение",
  },
};

const DEFAULT_ENTRY_SCORES = {
  value: "Контекстная",
  difficulty: "Средняя",
  cost: "Средняя",
  necessity: "Исследовательская",
};

const DEFAULT_SECTION_SCORE = {
  value: "Высокая",
  difficulty: "Средняя",
  cost: "Высокая",
  necessity: "Контекстная",
};

const MAP_LOG_FACTOR = 360; // Увеличено в 3 раза (120 * 3)
const MAP_SCALE_MIN = 0.5;
const MAP_SCALE_MAX = 5; // Увеличено максимальное масштабирование
const MAP_PADDING = 220;
const MAP_MIN_DRAG = 220;
const IS_FILE_PROTOCOL =
  typeof window !== "undefined" ? window.location.protocol === "file:" : false;
const HTTP_URL_PATTERN = /^https?:\/\//i;
const MIN_ORBIT_DURATION = 12;
const SATELLITE_DISTANCE_SCALE = 0.00015; // Увеличено в 3 раза (0.00005 * 3)
const BODY_OVERRIDES = {
  earth: { radiusKm: 6371, orbitDays: 365.25 },
  mercury: { radiusKm: 2440, orbitDays: 88 },
  venus: { radiusKm: 6052, orbitDays: 225 },
  moon: { radiusKm: 1737, orbitDays: 27.3, parentId: "earth" },
  mars: { radiusKm: 3390, orbitDays: 687 },
  ceres: { radiusKm: 473, orbitDays: 1680 },
  jupiter: { radiusKm: 69911, orbitDays: 4333 },
  saturn: { radiusKm: 58232, orbitDays: 10759 },
  uranus: { radiusKm: 25362, orbitDays: 30687 },
  neptune: { radiusKm: 24622, orbitDays: 60190 },
  pluto: { radiusKm: 1188, orbitDays: 90560 },
  haumea: { radiusKm: 816, orbitDays: 103410 },
  makemake: { radiusKm: 715, orbitDays: 112897 },
  eris: { radiusKm: 1163, orbitDays: 203600 },
  phobos: {
    parentId: "mars",
    radiusKm: 11.3,
    parentDistanceKm: 9378,
    orbitDays: 0.318,
  },
  deimos: {
    parentId: "mars",
    radiusKm: 6.2,
    parentDistanceKm: 23460,
    orbitDays: 1.26,
  },
  io: {
    parentId: "jupiter",
    radiusKm: 1821,
    parentDistanceKm: 421700,
    orbitDays: 1.77,
  },
  europa: {
    parentId: "jupiter",
    radiusKm: 1560,
    parentDistanceKm: 671100,
    orbitDays: 3.55,
  },
  ganymede: {
    parentId: "jupiter",
    radiusKm: 2634,
    parentDistanceKm: 1070400,
    orbitDays: 7.15,
  },
  callisto: {
    parentId: "jupiter",
    radiusKm: 2410,
    parentDistanceKm: 1882700,
    orbitDays: 16.69,
  },
  titan: {
    parentId: "saturn",
    radiusKm: 2574,
    parentDistanceKm: 1221870,
    orbitDays: 15.95,
  },
  enceladus: {
    parentId: "saturn",
    radiusKm: 252,
    parentDistanceKm: 237948,
    orbitDays: 1.37,
  },
  titania: {
    parentId: "uranus",
    radiusKm: 789,
    parentDistanceKm: 436000,
    orbitDays: 8.71,
  },
  oberon: {
    parentId: "uranus",
    radiusKm: 761,
    parentDistanceKm: 583500,
    orbitDays: 13.46,
  },
  ariel: {
    parentId: "uranus",
    radiusKm: 579,
    parentDistanceKm: 191000,
    orbitDays: 2.52,
  },
  umbriel: {
    parentId: "uranus",
    radiusKm: 585,
    parentDistanceKm: 266000,
    orbitDays: 4.14,
  },
  miranda: {
    parentId: "uranus",
    radiusKm: 236,
    parentDistanceKm: 129900,
    orbitDays: 1.41,
  },
  triton: {
    parentId: "neptune",
    radiusKm: 1353,
    parentDistanceKm: 354760,
    orbitDays: 5.88,
  },
  proteus: {
    parentId: "neptune",
    radiusKm: 210,
    parentDistanceKm: 117600,
    orbitDays: 1.12,
  },
  nereid: {
    parentId: "neptune",
    radiusKm: 170,
    parentDistanceKm: 5513400,
    orbitDays: 360,
  },
  charon: {
    parentId: "pluto",
    radiusKm: 606,
    parentDistanceKm: 19640,
    orbitDays: 6.4,
  },
};

// Local logger functions
function logInfo(message) {
  const loggerEl = document.getElementById("loggerContent");
  if (loggerEl) {
    const entry = document.createElement("div");
    entry.className = "log-entry log-info";
    entry.textContent = `[INFO] ${message}`;
    loggerEl.appendChild(entry);
    loggerEl.scrollTop = loggerEl.scrollHeight;
  }
  console.log(message);
}

function logWarn(message) {
  const loggerEl = document.getElementById("loggerContent");
  if (loggerEl) {
    const entry = document.createElement("div");
    entry.className = "log-entry log-warn";
    entry.textContent = `[WARN] ${message}`;
    loggerEl.appendChild(entry);
    loggerEl.scrollTop = loggerEl.scrollHeight;
  }
  console.warn(message);
}

function logError(message) {
  const loggerEl = document.getElementById("loggerContent");
  if (loggerEl) {
    const entry = document.createElement("div");
    entry.className = "log-entry log-error";
    entry.textContent = `[ERROR] ${message}`;
    loggerEl.appendChild(entry);
    loggerEl.scrollTop = loggerEl.scrollHeight;
  }
  console.error(message);
}

function logSuccess(message) {
  const loggerEl = document.getElementById("loggerContent");
  if (loggerEl) {
    const entry = document.createElement("div");
    entry.className = "log-entry log-success";
    entry.textContent = `[OK] ${message}`;
    loggerEl.appendChild(entry);
    loggerEl.scrollTop = loggerEl.scrollHeight;
  }
  console.log(message);
}

prepareData();
// CRITICAL: Deduplicate BEFORE creating state to ensure no duplicates
const canonicalCatalog = dedupeById(catalogEntries);
logInfo(`Catalog entries: ${catalogEntries.length} total, ${canonicalCatalog.length} unique after deduplication`);
const glossaryData =
  typeof glossaryEntries !== "undefined" && Array.isArray(glossaryEntries)
    ? glossaryEntries
    : [];

const state = {
  sections: spaceSections,
  filtered: [...spaceSections],
  currentIndex: 0,
  catalog: canonicalCatalog,
  catalogFiltered: [...canonicalCatalog],
  catalogIndex: 0,
  activeView: "scenarios",
  mapSelection: null,
  mapSpinPaused: false,
  glossary: glossaryData,
  glossaryFiltered: [...glossaryData],
};

const els = {
  viewButtons: document.querySelectorAll(".view-nav__btn"),
  views: document.querySelectorAll(".view"),
  sectionList: document.getElementById("sectionList"),
  searchInput: document.getElementById("searchInput"),
  randomBtn: document.getElementById("randomBtn"),
  sectionIndex: document.getElementById("sectionIndex"),
  sectionTitle: document.getElementById("sectionTitle"),
  sectionIntro: document.getElementById("sectionIntro"),
  metrics: document.getElementById("metrics"),
  scenarioStrategy: document.getElementById("scenarioStrategy"),
  sectionBody: document.getElementById("sectionBody"),
  navButtons: document.querySelectorAll(".toolbar__actions button"),
  tabButtons: document.querySelectorAll(".tab-btn"),
  tabBlocks: document.getElementById("tab-blocks"),
  tabFacts: document.getElementById("tab-facts"),
  catalogList: document.getElementById("catalogList"),
  catalogSearch: document.getElementById("catalogSearch"),
  catalogCategory: document.getElementById("catalogCategory"),
  catalogName: document.getElementById("catalogName"),
  catalogSummary: document.getElementById("catalogSummary"),
  catalogDescription: document.getElementById("catalogDescription"),
  catalogCharacteristics: document.getElementById("catalogCharacteristics"),
  catalogStrategy: document.getElementById("catalogStrategy"),
  catalogLogistics: document.getElementById("catalogLogistics"),
  catalogExternal: document.getElementById("catalogExternal"),
  catalogResources: document.getElementById("catalogResources"),
  catalogFacts: document.getElementById("catalogFacts"),
  catalogTags: document.getElementById("catalogTags"),
  catalogStats: document.getElementById("catalogStats"),
  catalogFloat: document.getElementById("catalogFloat"),
  catalogDetail: document.getElementById("catalogDetail"),
  catalogSegmentButtons: document.querySelectorAll(".segment-btn"),
  catalogOverlay: document.getElementById("catalogOverlay"),
  catalogOverlayTitle: document.getElementById("catalogOverlayTitle"),
  catalogOverlayBody: document.getElementById("catalogOverlayBody"),
  catalogOverlayBack: document.getElementById("catalogOverlayBack"),
  solarCanvas: document.getElementById("solarCanvas"),
  mapLegend: document.getElementById("mapLegend"),
  mapTooltip: document.getElementById("mapTooltip"),
  mapCategory: document.getElementById("mapCategory"),
  mapName: document.getElementById("mapName"),
  mapSummary: document.getElementById("mapSummary"),
  mapToCatalog: document.getElementById("mapToCatalog"),
  mapZoom: document.getElementById("mapZoom"),
  mapToggleSpin: document.getElementById("mapToggleSpin"),
  mapResumeSpin: document.getElementById("mapResumeSpin"),
  mapResetSpin: document.getElementById("mapResetSpin"),
  solarStage: document.querySelector(".solar__stage"),
  glossaryList: document.getElementById("glossaryList"),
  glossarySearch: document.getElementById("glossarySearch"),
  loggerContent: document.getElementById("loggerContent"),
  clearLogger: document.getElementById("clearLogger"),
};

const TAB_IDS = ["blocks", "facts"];
const SEGMENT_TITLES = {
  description: "Общее описание",
  characteristics: "Характеристики",
  strategy: "Стратегическая ценность",
  logistics: "Логистика и риски",
  external: "Внешняя логистика",
  resources: "Ключевые ресурсы",
  facts: "Факты и наблюдения",
};
let mapNodes = [];
const failedTextureIds = new Set();
let localTextureWarningShown = false;
const mapBounds = {
  radius: 600,
  padding: MAP_PADDING,
};
const mapTransform = {
  scale: 1,
  translateX: 0,
  translateY: 0,
  isPanning: false,
  pointerId: null,
  startX: 0,
  startY: 0,
};

function renderList() {
  if (!state.filtered.length) {
    els.sectionList.innerHTML =
      '<li class="empty">Ничего не найдено. Измените поисковый запрос.</li>';
    return;
  }
  els.sectionList.innerHTML = "";
  state.filtered.forEach((section, index) => {
    const li = document.createElement("li");
    li.dataset.id = section.id;
    li.classList.toggle("active", index === state.currentIndex);
    li.innerHTML = `<strong>${section.title}</strong><span>${section.subtitle}</span>`;
    li.addEventListener("click", () => selectSectionById(section.id));
    els.sectionList.appendChild(li);
  });
}

function renderMetrics(section) {
  els.metrics.innerHTML = "";
  section.metrics.forEach((metric) => {
    const chip = document.createElement("div");
    chip.className = "metric-chip";
    chip.innerHTML = `<strong>${metric.label}</strong>${metric.value}`;
    els.metrics.appendChild(chip);
  });
}

function renderScenarioStrategyProfile(profile) {
  if (!els.scenarioStrategy) return;
  els.scenarioStrategy.innerHTML = renderStrategyCards(
    profile || DEFAULT_SECTION_SCORE
  );
}

function renderStrategyCards(profile) {
  return Object.entries(STRATEGY_LABELS)
    .map(
      ([key, label]) =>
        `<div class="strategy-card"><span>${label}</span><strong>${
          profile?.[key] ?? "—"
        }</strong></div>`
    )
    .join("");
}

function renderCatalogStats(stats) {
  if (!els.catalogStats) return;
  els.catalogStats.innerHTML = renderStrategyCards(
    stats || DEFAULT_ENTRY_SCORES
  );
}

function renderGlossaryList() {
  if (!els.glossaryList) return;
  if (!state.glossaryFiltered.length) {
    els.glossaryList.innerHTML =
      '<div class="glossary__empty">Совпадений не найдено. Измените запрос.</div>';
    return;
  }
  els.glossaryList.innerHTML = state.glossaryFiltered
    .map((entry) => createGlossaryCard(entry))
    .join("");
}

function createGlossaryCard(entry) {
  const subtitle = [entry.category, entry.expansion].filter(Boolean).join(" • ");
  const notes = entry.notes?.length
    ? `<ul>${entry.notes.map((note) => `<li>${note}</li>`).join("")}</ul>`
    : "";
  return `<article class="glossary-item">
    <span>${subtitle}</span>
    <h3>${entry.term}</h3>
    <p>${entry.definition}</p>
    ${notes}
  </article>`;
}

function appendListPanel(title, items) {
  if (!items || !items.length) return;
  const panel = document.createElement("article");
  panel.className = "panel";
  const listItems = items.map((item) => `<li>${item}</li>`).join("");
  panel.innerHTML = `<h3>${title}</h3><ul>${listItems}</ul>`;
  els.sectionBody.appendChild(panel);
}

function renderNarrative(section) {
  els.sectionBody.innerHTML = "";
  section.narrative.forEach((item) => {
    const panel = document.createElement("article");
    panel.className = "panel";
    panel.innerHTML = `<h3>${item.title}</h3><p>${item.text}</p>`;
    els.sectionBody.appendChild(panel);
  });
  appendListPanel("Стратегическая картина", section.strategy);
  appendListPanel("Логистика и риски", section.logistics);
}

function renderBlocks(section) {
  els.tabBlocks.innerHTML = "";
  section.blocks.forEach((block) => {
    const card = document.createElement("div");
    card.className = "block-card";
    const list = block.items.map((item) => `<li>${item}</li>`).join("");
    card.innerHTML = `<h4>${block.title}</h4><ul>${list}</ul>`;
    els.tabBlocks.appendChild(card);
  });
}

function renderFacts(section) {
  els.tabFacts.innerHTML = "";
  section.facts.forEach((fact) => {
    const factCard = document.createElement("div");
    factCard.className = "fact-card";
    factCard.textContent = fact;
    els.tabFacts.appendChild(factCard);
  });
}

function updateMainView() {
  if (!state.filtered.length) {
    els.sectionIndex.textContent = "0 / 0";
    els.sectionTitle.textContent = "Разделы не найдены";
    els.sectionIntro.textContent =
      "Измените поисковый запрос, чтобы увидеть данные.";
    els.metrics.innerHTML = "";
    els.sectionBody.innerHTML = "";
    els.tabBlocks.innerHTML = "";
    els.tabFacts.innerHTML = "";
    return;
  }

  const section = state.filtered[state.currentIndex];
  els.sectionIndex.textContent = `${state.currentIndex + 1} / ${state.filtered.length}`;
  els.sectionTitle.textContent = section.title;
  els.sectionIntro.textContent = section.intro;

  renderMetrics(section);
  renderScenarioStrategyProfile(section.strategyScores);
  renderNarrative(section);
  renderBlocks(section);
  renderFacts(section);
}

function selectSectionById(id) {
  const index = state.filtered.findIndex((section) => section.id === id);
  if (index === -1) return;
  state.currentIndex = index;
  renderList();
  updateMainView();
}

function navigate(direction) {
  if (!state.filtered.length) return;
  if (direction === "next") {
    state.currentIndex = (state.currentIndex + 1) % state.filtered.length;
  } else {
    state.currentIndex =
      (state.currentIndex - 1 + state.filtered.length) % state.filtered.length;
  }
  renderList();
  updateMainView();
}

function handleSearch(event) {
  const query = event.target.value.trim().toLowerCase();
  state.filtered = state.sections.filter(
    (section) =>
      section.title.toLowerCase().includes(query) ||
      section.subtitle.toLowerCase().includes(query)
  );
  state.currentIndex = 0;
  renderList();
  updateMainView();
}

function selectRandomSection() {
  if (!state.filtered.length) return;
  state.currentIndex = Math.floor(Math.random() * state.filtered.length);
  renderList();
  updateMainView();
}

function switchTab(targetId) {
  TAB_IDS.forEach((id) => {
    const isActive = id === targetId;
    document
      .querySelector(`[data-tab="${id}"]`)
      .classList.toggle("active", isActive);
    document
      .getElementById(`tab-${id}`)
      .classList.toggle("hidden", !isActive);
  });
}

function fillList(element, items, emptyText) {
  if (!items || !items.length) {
    element.innerHTML = `<li>${emptyText}</li>`;
    return;
  }
  element.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderCatalogList() {
  if (!state.catalogFiltered.length) {
    els.catalogList.innerHTML =
      '<li class="empty">Объектов не найдено. Попробуйте другой запрос.</li>';
    return;
  }
  els.catalogList.innerHTML = "";
  state.catalogFiltered.forEach((entry, index) => {
    const li = document.createElement("li");
    li.dataset.id = entry.id;
    li.classList.toggle("active", index === state.catalogIndex);
    li.innerHTML = `<strong>${entry.name}</strong><span>${entry.category}</span>`;
    li.addEventListener("click", () => selectCatalogById(entry.id));
    els.catalogList.appendChild(li);
  });
}

function updateCatalogDetail() {
  closeCatalogOverlay();
  if (!state.catalogFiltered.length) {
    els.catalogCategory.textContent = "Справочник пуст";
    els.catalogName.textContent = "Нет данных";
    els.catalogSummary.textContent =
      "Смените фильтр, чтобы увидеть описание объектов.";
    [
      "Description",
      "Characteristics",
      "Strategy",
      "Logistics",
      "External",
      "Resources",
      "Facts",
    ].forEach(
      (suffix) => {
        const el = els[`catalog${suffix}`];
        if (el) el.innerHTML = "";
      }
    );
    if (els.catalogStats) els.catalogStats.innerHTML = "";
    els.catalogTags.innerHTML = "";
    return;
  }

  const entry = state.catalogFiltered[state.catalogIndex];
  els.catalogCategory.textContent = entry.group;
  els.catalogName.textContent = entry.name;
  els.catalogSummary.textContent = entry.summary;
  renderCatalogStats(entry.strategyScores);
  els.catalogDescription.textContent = entry.description;
  fillList(
    els.catalogCharacteristics,
    entry.characteristics,
    "Характеристики будут добавлены позже."
  );
  fillList(
    els.catalogStrategy,
    entry.strategy,
    "Стратегические пункты ещё не добавлены."
  );
  fillList(
    els.catalogLogistics,
    entry.logistics,
    "Логистические заметки отсутствуют."
  );
  fillList(
    els.catalogExternal,
    entry.externalLogistics,
    "Нет данных о внешней логистике."
  );
  fillList(
    els.catalogResources,
    entry.resources,
    "Ресурсы не указаны."
  );
  fillList(els.catalogFacts, entry.facts, "Пока без фактов.");
  els.catalogTags.innerHTML = entry.tags
    .map((tag) => `<span>${tag}</span>`)
    .join("");

  const base = entry.colors?.base ?? "#5dd0ff";
  const highlight = entry.colors?.highlight ?? "#ffffff";
  els.catalogDetail.style.setProperty("--planet-base", base);
  els.catalogDetail.style.setProperty("--planet-highlight", highlight);
  els.catalogFloat.classList.toggle("has-ring", !!entry.colors?.ring);
  
  // Update planet image in catalog (skip for asteroid belt - show as ring instead)
  if (entry.belt) {
    // For asteroid belt, hide the sphere and show ring visualization
    const sphere = els.catalogFloat?.querySelector('.planet-float__sphere');
    const ring = els.catalogFloat?.querySelector('.planet-float__ring');
    if (sphere) {
      sphere.style.display = 'none';
    }
    if (ring) {
      ring.style.display = 'block';
      ring.style.width = '200%';
      ring.style.height = '200%';
      ring.style.borderWidth = '2px';
      ring.style.borderColor = 'rgba(255, 255, 255, 0.4)';
      ring.style.borderStyle = 'dashed';
    }
  } else {
    const imageUrl = entry.image || entry.texture || getPlanetImageUrl(entry.id);
    const sphere = els.catalogFloat?.querySelector('.planet-float__sphere');
    const ring = els.catalogFloat?.querySelector('.planet-float__ring');
    if (sphere) {
      sphere.style.display = 'block';
      if (imageUrl) {
        sphere.style.backgroundImage = `url('${imageUrl}'), radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3), transparent 60%)`;
        sphere.style.backgroundSize = 'cover, auto';
        sphere.style.backgroundPosition = 'center, center';
        sphere.style.backgroundRepeat = 'no-repeat, no-repeat';
      } else {
        sphere.style.backgroundImage = '';
        sphere.style.backgroundColor = base;
      }
    }
    if (ring && !entry.colors?.ring) {
      ring.style.display = 'none';
    }
  }
}

function getListMarkup(list, emptyText) {
  if (!list || !list.length) {
    return `<p>${emptyText}</p>`;
  }
  const items = list.map((item) => `<li>${item}</li>`).join("");
  return `<ul>${items}</ul>`;
}

function getSegmentContent(entry, segment) {
  if (segment === "description") {
    return `<p class="overlay-lead">${entry.summary}</p><p>${entry.description}</p>`;
  }
  if (segment === "characteristics") {
    return getListMarkup(entry.characteristics, "Характеристики пока не указаны.");
  }
  if (segment === "external") {
    return getListMarkup(
      entry.externalLogistics,
      "Информация о внешней логистике отсутствует."
    );
  }
  return getListMarkup(entry[segment], "Для этого раздела пока нет данных.");
}

function openCatalogOverlay(segment) {
  const entry = state.catalogFiltered[state.catalogIndex];
  if (!entry) return;
  const title = SEGMENT_TITLES[segment] || "Данные";
  els.catalogOverlayTitle.textContent = `${title} — ${entry.name}`;
  els.catalogOverlayBody.innerHTML = getSegmentContent(entry, segment);
  els.catalogOverlay.classList.remove("hidden");
}

function closeCatalogOverlay() {
  els.catalogOverlay.classList.add("hidden");
}

function selectCatalogById(id) {
  const index = state.catalogFiltered.findIndex((entry) => entry.id === id);
  if (index === -1) return;
  state.catalogIndex = index;
  renderCatalogList();
  updateCatalogDetail();
}

function handleCatalogSearch(event) {
  const query = event.target.value.trim().toLowerCase();
  state.catalogFiltered = state.catalog.filter((entry) => {
    const haystack = [
      entry.name,
      entry.category,
      entry.summary,
      ...(entry.tags || []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
  state.catalogIndex = 0;
  renderCatalogList();
  updateCatalogDetail();
}

function switchView(viewId) {
  // If leaving map view, save current animation state
  if (state.activeView === "map" && viewId !== "map") {
    // Animation state is already saved in state.mapSpinPaused
    // Just ensure controls are updated
    updateSpinControls();
  }
  
  state.activeView = viewId;
  els.viewButtons.forEach((btn) =>
    btn.classList.toggle("active", btn.dataset.view === viewId)
  );
  els.views.forEach((view) => {
    const target = `view-${viewId}`;
    view.classList.toggle("current-view", view.id === target);
  });
  if (viewId !== "catalog") {
    closeCatalogOverlay();
  }
  
  // When switching to map view, restore spin state
  if (viewId === "map") {
    // Use requestAnimationFrame to ensure DOM is fully rendered
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        updateSpinControls();
      });
    });
  }
}

function getOrbitRadius(orbitAU) {
  if (!orbitAU) return 120; // Увеличено в 3 раза (40 * 3)
  return 120 + Math.log10(orbitAU + 1) * MAP_LOG_FACTOR; // Базовый радиус увеличен в 3 раза
}

function getOrbitDuration(entry) {
  const days = entry.orbitDays || inferOrbitDays(entry);
  const duration = Math.max(
    MIN_ORBIT_DURATION,
    Math.log10(days + 10) * 14
  );
  return Number(duration.toFixed(2));
}

function getNodeSize(entry) {
  const radius = entry.radiusKm || inferRadius(entry);
  // Smaller base size to prevent overlap, with better scaling
  const baseSize = Math.max(6, Math.min(28, Math.cbrt(radius) * 0.7));
  // Apply microscope effect - scale with map zoom, but more controlled
  const zoomFactor = mapTransform.scale || 1;
  // Use square root for smoother scaling (less aggressive)
  const size = baseSize * Math.sqrt(zoomFactor);
  return Number(size.toFixed(2));
}

function getSatelliteRadius(entry) {
  if (!entry.parentId) return 0;
  const distance = entry.parentDistanceKm || 50000;
  const px = Math.max(
    18,
    Math.min(110, distance * SATELLITE_DISTANCE_SCALE)
  );
  return Number(px.toFixed(2));
}

function trackMapRadius(value) {
  const numeric = Number(value);
  if (Number.isFinite(numeric)) {
    mapBounds.radius = Math.max(mapBounds.radius || 0, numeric);
  }
}

function buildSolarMap() {
  if (!els.solarCanvas) return;
  // Save current spin state before rebuilding
  const wasPaused = state.mapSpinPaused;
  mapNodes = [];
  mapBounds.radius = 0;
  failedTextureIds.clear();
  // Reset translation to center initially
  mapTransform.translateX = 0;
  mapTransform.translateY = 0;
  els.solarCanvas.innerHTML = '<div class="sun-node">Солнце</div>';
  const parentRefs = {};
  
  // CRITICAL: state.catalog should already be deduplicated, but double-check
  const uniqueEntries = getUniqueEntries(state.catalog);
  logInfo(`Building map: ${state.catalog.length} catalog entries, ${uniqueEntries.length} unique entries`);
  
  // Track all processed IDs to prevent ANY duplicates
  const processedIds = new Set();
  const createdNodeIds = new Set();
  
  // Apply overrides first to ensure parentId is set correctly
  uniqueEntries.forEach((entry) => {
    if (!entry?.id) return;
    applyBodyOverrides(entry);
  });
  
  // Step 1: Create primaries (planets, not satellites)
  const primaries = uniqueEntries
    .filter((entry) => {
      if (!entry?.id) return false;
      if (processedIds.has(entry.id)) return false;
      // Must NOT be a satellite (no parentId)
      if (entry.parentId) return false;
      // Must have orbitAU or belt
      if (!entry.orbitAU && !entry.belt) return false;
      return true;
    })
    .sort((a, b) => (a.orbitAU || 0) - (b.orbitAU || 0));

  primaries.forEach((entry) => {
    if (!entry?.id) return;
    if (processedIds.has(entry.id)) {
      logWarn(`Skipping duplicate primary: ${entry.id}`);
      return;
    }
    if (createdNodeIds.has(entry.id)) {
      logWarn(`Skipping already created primary: ${entry.id}`);
      return;
    }
    
    processedIds.add(entry.id);
    createdNodeIds.add(entry.id);
    
    if (entry.belt) {
      createBelt(entry);
      return;
    }
    const radius = getOrbitRadius(entry.orbitAU);
    const orbitPath = createOrbitPath(radius);
    els.solarCanvas.appendChild(orbitPath);
    const track = createOrbitTrack(entry, radius);
    parentRefs[entry.id] = track;
  });
  
  logInfo(`Created ${primaries.length} primaries, ${createdNodeIds.size} unique nodes`);

  // Step 2: Create satellites (objects with parentId)
  const satellites = uniqueEntries.filter((entry) => {
    if (!entry?.id) return false;
    if (processedIds.has(entry.id)) return false;
    if (createdNodeIds.has(entry.id)) return false;
    return entry.parentId != null;
  });
  
  satellites.forEach((entry) => {
    if (!entry?.id) return;
    if (processedIds.has(entry.id)) {
      logWarn(`Skipping duplicate satellite: ${entry.id}`);
      return;
    }
    if (createdNodeIds.has(entry.id)) {
      logWarn(`Skipping already created satellite: ${entry.id}`);
      return;
    }
    
    processedIds.add(entry.id);
    createdNodeIds.add(entry.id);
    
    const host = parentRefs[entry.parentId];
    if (!host?.shell) {
      logWarn(`No host shell found for satellite ${entry.id} with parent ${entry.parentId}`);
      return;
    }
    attachSatellite(entry, host.shell);
  });
  
  logInfo(`Created ${satellites.length} satellites, total unique nodes: ${createdNodeIds.size}`);
  logInfo(`Final mapNodes array length: ${mapNodes.length}`);
  
  // CRITICAL: Check for duplicates in DOM after building
  const allMapNodes = els.solarCanvas?.querySelectorAll('.map-node') || [];
  const domNodeIds = {};
  allMapNodes.forEach(node => {
    const id = node.dataset.id || 'no-id';
    if (!domNodeIds[id]) domNodeIds[id] = [];
    domNodeIds[id].push({
      node: node,
      className: node.className,
      parentClass: node.parentElement?.className || 'none',
      parentParentClass: node.parentElement?.parentElement?.className || 'none',
      computedStyle: window.getComputedStyle(node).display,
      position: window.getComputedStyle(node).position,
      transform: window.getComputedStyle(node).transform,
    });
  });
  
  const duplicatesInDOM = Object.entries(domNodeIds).filter(([, nodes]) => nodes.length > 1);
  if (duplicatesInDOM.length > 0) {
    logError(`Found ${duplicatesInDOM.length} duplicate nodes in DOM:`);
    duplicatesInDOM.forEach(([id, nodes]) => {
      logError(`  ${id}: ${nodes.length} instances`);
      nodes.forEach((info, idx) => {
        logError(`    Instance ${idx + 1}: class="${info.className}", parent="${info.parentClass}", parentParent="${info.parentParentClass}"`);
        logError(`      display=${info.computedStyle}, position=${info.position}`);
      });
    });
  } else {
    logSuccess(`No duplicates found in DOM - all ${allMapNodes.length} map nodes are unique`);
  }
  
  logInfo(`Total .map-node elements in DOM: ${allMapNodes.length}`);
  if (allMapNodes.length !== mapNodes.length) {
    logWarn(`mapNodes array (${mapNodes.length}) и DOM (${allMapNodes.length}) отличаются — обновляю ссылки`);
    // Re-sync internal cache to prevent stale references
    mapNodes = Array.from(allMapNodes);
  }
  const nodesWithoutId = Array.from(allMapNodes).filter(n => !n.dataset.id);
  if (nodesWithoutId.length > 0) {
    logError(`Found ${nodesWithoutId.length} .map-node elements without data-id`);
  }
  
  // Check DOM structure for duplicates
  logInfo(`Checking DOM structure...`);
  const nodeStructure = {};
  allMapNodes.forEach(node => {
    const id = node.dataset.id || 'no-id';
    if (!nodeStructure[id]) nodeStructure[id] = [];
    const path = [];
    let current = node;
    while (current && current !== els.solarCanvas) {
      path.unshift({
        tag: current.tagName.toLowerCase(),
        class: current.className || '',
        id: current.id || '',
      });
      current = current.parentElement;
    }
    nodeStructure[id].push({
      node: node,
      domPath: path.map(p => `${p.tag}${p.class ? '.' + p.class.split(' ').join('.') : ''}${p.id ? '#' + p.id : ''}`).join(' > '),
    });
  });
  
  const structuralDuplicates = Object.entries(nodeStructure).filter(([, entries]) => entries.length > 1);
  if (structuralDuplicates.length > 0) {
    logError(`Found ${structuralDuplicates.length} structural duplicates in DOM:`);
    structuralDuplicates.forEach(([id, entries]) => {
      logError(`  ${id}: ${entries.length} instances`);
      entries.forEach((entry, idx) => {
        logError(`    Instance ${idx + 1}: ${entry.domPath}`);
      });
    });
  } else {
    logSuccess(`No structural duplicates - each node appears once in DOM`);
  }
  
  // Check if nodes have duplicate labels/text
  const nodeLabels = {};
  allMapNodes.forEach(node => {
    const label = node.textContent.trim();
    const id = node.dataset.id || 'no-id';
    if (!nodeLabels[label]) nodeLabels[label] = [];
    nodeLabels[label].push(id);
  });
  const labelDuplicates = Object.entries(nodeLabels).filter(([, ids]) => ids.length > 1);
  if (labelDuplicates.length > 0) {
    logWarn(`Found ${labelDuplicates.length} nodes with duplicate labels:`);
    labelDuplicates.forEach(([label, ids]) => {
      logWarn(`  "${label}": ${ids.join(', ')}`);
    });
  }

  // Restore spin state after building
  state.mapSpinPaused = wasPaused;
  updateSpinControls();
  applyMapTransform();
}

function createOrbitPath(radius) {
  const orbit = document.createElement("div");
  orbit.className = "orbit";
  orbit.style.setProperty("--radius", `${radius}px`);
  trackMapRadius(radius);
  return orbit;
}

function createOrbitTrack(entry, radius) {
  const track = document.createElement("div");
  track.className = "orbit-track";
  track.style.setProperty("--radius", `${radius}px`);
  track.style.setProperty("--orbit-duration", `${getOrbitDuration(entry)}s`);
  // Set initial animation state
  const playState = state.mapSpinPaused ? 'paused' : 'running';
  track.style.setProperty('--animation-state', playState);
  track.style.animationPlayState = playState;
  const body = document.createElement("div");
  body.className = "orbit-track__body";
  const node = createMapNode(entry);
  body.appendChild(node);
  const shell = document.createElement("div");
  shell.className = "satellite-shell";
  body.appendChild(shell);
  track.appendChild(body);
  els.solarCanvas.appendChild(track);
  return { node, shell };
}

function createMapNode(entry, options = {}) {
  if (!entry?.id) {
    console.error("createMapNode called with entry without id", entry);
    return null;
  }
  
  // CRITICAL: Check if node with this ID already exists in DOM
  const existingInDOM = els.solarCanvas?.querySelector(`.map-node[data-id="${entry.id}"]`);
  if (existingInDOM) {
    logError(`DUPLICATE DETECTED: Node for ${entry.id} already exists in DOM!`);
    return existingInDOM;
  }
  
  // Also check in mapNodes array
  const existingNode = mapNodes.find(n => n && n.dataset.id === entry.id);
  if (existingNode) {
    logError(`DUPLICATE DETECTED: Node for ${entry.id} already in mapNodes array!`);
    return existingNode;
  }
  
  logInfo(`Creating node for ${entry.id} (${options.isSatellite ? 'satellite' : 'primary'})`);
  const node = document.createElement("button");
  node.className = "map-node";
  if (options.isSatellite) {
    node.classList.add("map-node--satellite");
  }
  node.dataset.id = entry.id;
  node.style.setProperty("--node-color", entry.colors?.base ?? "#5dd0ff");
  node.style.setProperty("--node-size", `${getNodeSize(entry)}px`);
  
  const spanElement = document.createElement("span");
  applyNodeTexture(spanElement, entry);
  const labelSpan = document.createElement("span");
  labelSpan.className = "map-node__label";
  labelSpan.textContent = entry.mapLabel || entry.name;
  node.appendChild(spanElement);
  node.appendChild(labelSpan);
  node.addEventListener("pointerdown", handleNodePointerDown, { passive: false });
  node.addEventListener("pointerup", handleNodePointerUp);
  node.addEventListener("click", handleNodeClick);
  registerMapNode(node);
  return node;
}

function getPlanetImageUrl(id) {
  // Map planet IDs to image URLs - using NASA and alternative sources
  const imageMap = {
    'earth': 'https://eoimages.gsfc.nasa.gov/images/imagerecords/73000/73963/earth_lights_lrg.jpg',
    'mercury': 'https://solarsystem.nasa.gov/system/resources/detail_files/1738_Mercury_Globe.jpg',
    'venus': 'https://solarsystem.nasa.gov/system/resources/detail_files/1740_Venus_Globe.jpg',
    'moon': 'https://solarsystem.nasa.gov/system/resources/detail_files/1742_Earth_Moon.jpg',
    'mars': 'https://solarsystem.nasa.gov/system/resources/detail_files/1744_Mars_Globe.jpg',
    'jupiter': 'https://solarsystem.nasa.gov/system/resources/detail_files/1746_Jupiter_Globe.jpg',
    'saturn': 'https://solarsystem.nasa.gov/system/resources/detail_files/1748_Saturn_Globe.jpg',
    'uranus': 'https://solarsystem.nasa.gov/system/resources/detail_files/1750_Uranus_Globe.jpg',
    'neptune': 'https://solarsystem.nasa.gov/system/resources/detail_files/1752_Neptune_Globe.jpg',
    'pluto': 'https://solarsystem.nasa.gov/system/resources/detail_files/1754_Pluto_Globe.jpg',
    'ceres': 'https://solarsystem.nasa.gov/system/resources/detail_files/1756_Ceres_Globe.jpg',
    'haumea': 'https://solarsystem.nasa.gov/system/resources/detail_files/1758_Haumea_Globe.jpg',
    'makemake': 'https://solarsystem.nasa.gov/system/resources/detail_files/1760_Makemake_Globe.jpg',
    'eris': 'https://solarsystem.nasa.gov/system/resources/detail_files/1762_Eris_Globe.jpg',
    'vesta': 'https://solarsystem.nasa.gov/system/resources/detail_files/1764_Vesta_Globe.jpg',
    'psyche': 'https://solarsystem.nasa.gov/system/resources/detail_files/1766_Psyche_Globe.jpg',
    'io': 'https://solarsystem.nasa.gov/system/resources/detail_files/1758_Io_Globe.jpg',
    'europa': 'https://solarsystem.nasa.gov/system/resources/detail_files/1760_Europa_Globe.jpg',
    'ganymede': 'https://solarsystem.nasa.gov/system/resources/detail_files/1762_Ganymede_Globe.jpg',
    'callisto': 'https://solarsystem.nasa.gov/system/resources/detail_files/1764_Callisto_Globe.jpg',
    'titan': 'https://solarsystem.nasa.gov/system/resources/detail_files/1766_Titan_Globe.jpg',
    'enceladus': 'https://solarsystem.nasa.gov/system/resources/detail_files/1768_Enceladus_Globe.jpg',
    'phobos': 'https://solarsystem.nasa.gov/system/resources/detail_files/1770_Phobos_Globe.jpg',
    'deimos': 'https://solarsystem.nasa.gov/system/resources/detail_files/1772_Deimos_Globe.jpg',
    'triton': 'https://solarsystem.nasa.gov/system/resources/detail_files/1774_Triton_Globe.jpg',
    'proteus': 'https://solarsystem.nasa.gov/system/resources/detail_files/1776_Proteus_Globe.jpg',
    'nereid': 'https://solarsystem.nasa.gov/system/resources/detail_files/1778_Nereid_Globe.jpg',
    'titania': 'https://solarsystem.nasa.gov/system/resources/detail_files/1780_Titania_Globe.jpg',
    'oberon': 'https://solarsystem.nasa.gov/system/resources/detail_files/1782_Oberon_Globe.jpg',
    'ariel': 'https://solarsystem.nasa.gov/system/resources/detail_files/1784_Ariel_Globe.jpg',
    'umbriel': 'https://solarsystem.nasa.gov/system/resources/detail_files/1786_Umbriel_Globe.jpg',
    'miranda': 'https://solarsystem.nasa.gov/system/resources/detail_files/1788_Miranda_Globe.jpg',
    'charon': 'https://solarsystem.nasa.gov/system/resources/detail_files/1790_Charon_Globe.jpg',
  };
  return imageMap[id] || null;
}

function getNodeTexture(entry) {
  if (entry.image) {
    return { url: entry.image, isRemote: HTTP_URL_PATTERN.test(entry.image) };
  }
  if (entry.texture) {
    return { url: entry.texture, isRemote: false };
  }
  const fallbackUrl = getPlanetImageUrl(entry.id);
  return fallbackUrl ? { url: fallbackUrl, isRemote: true } : null;
}

function applyNodeTexture(element, entry) {
  if (!element) return;
  const baseColor = entry.colors?.base ?? "#5dd0ff";
  element.style.backgroundColor = baseColor;
  element.style.backgroundImage = "";
  element.style.backgroundSize = "cover";
  element.style.backgroundPosition = "center";
  element.style.backgroundRepeat = "no-repeat";

  const textureInfo = getNodeTexture(entry);
  if (!textureInfo?.url) {
    return;
  }

  element.style.backgroundImage = `url('${textureInfo.url}')`;

  if (textureInfo.isRemote) {
    if (IS_FILE_PROTOCOL && !localTextureWarningShown) {
      localTextureWarningShown = true;
      logWarn(
        "Вы открыли проект напрямую через file://. Браузер может блокировать текстуры планет. Запустите index.html через локальный http-сервер, чтобы гарантированно увидеть изображения."
      );
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      failedTextureIds.delete(entry.id);
    };
    img.onerror = () => {
      if (!failedTextureIds.has(entry.id)) {
        failedTextureIds.add(entry.id);
        logWarn(`Не удалось загрузить текстуру для ${entry.id}. Использую цветовую заливку.`);
      }
      element.style.backgroundImage = "";
    };
    img.src = textureInfo.url;
  }
}

function registerMapNode(node) {
  if (!node) {
    logError("registerMapNode called with null/undefined node!");
    return;
  }
  if (!node.dataset.id) {
    logError("registerMapNode called with node without data-id!");
    return;
  }
  const existing = mapNodes.find(n => n && n.dataset.id === node.dataset.id);
  if (existing) {
    logError(`registerMapNode: Node ${node.dataset.id} already in mapNodes array!`);
    return;
  }
  mapNodes.push(node);
  logInfo(`Registered node ${node.dataset.id} in mapNodes (total: ${mapNodes.length})`);
}

function attachSatellite(entry, shell) {
  const orbit = document.createElement("div");
  orbit.className = "satellite-orbit";
  orbit.style.setProperty("--sat-radius", `${getSatelliteRadius(entry)}px`);
  orbit.style.setProperty("--orbit-duration", `${getOrbitDuration(entry)}s`);
  // Set initial animation state
  const playState = state.mapSpinPaused ? 'paused' : 'running';
  orbit.style.setProperty('--animation-state', playState);
  orbit.style.animationPlayState = playState;
  const node = createMapNode(entry, { isSatellite: true });
  orbit.appendChild(node);
  shell.appendChild(orbit);
}

function createBelt(entry) {
  // Calculate belt dimensions - ensure it's between Mars (1.52) and Jupiter (5.2)
  const inner = getOrbitRadius(entry.belt.innerAU);
  const outer = getOrbitRadius(entry.belt.outerAU);
  trackMapRadius(outer);
  const belt = document.createElement("div");
  belt.className = "belt-zone";
  belt.dataset.id = entry.id;
  belt.style.setProperty("--inner", `${inner}px`);
  belt.style.setProperty("--outer", `${outer}px`);
  belt.title = entry.name || "Пояс астероидов";
  
  // Don't create clickable ring area - belt is visual only
  // Planets should be clickable through the belt
  els.solarCanvas.appendChild(belt);
}

function buildMapLegend() {
  const legend = {};
  getUniqueEntries(state.catalog).forEach((entry) => {
    if (!entry.orbitAU && !entry.belt) return;
    if (!legend[entry.group]) {
      legend[entry.group] = entry.colors?.base ?? "#5dd0ff";
    }
  });
  els.mapLegend.innerHTML = Object.entries(legend)
    .map(
      ([label, color]) =>
        `<span><span class="dot" style="background:${color}"></span>${label}</span>`
    )
    .join("");
}

function updateSpinControls() {
  if (!els.solarStage) return;
  
  // Apply paused state to stage
  els.solarStage.classList.toggle("solar__stage--paused", state.mapSpinPaused);
  
  // Set CSS variable on stage for all children
  const playState = state.mapSpinPaused ? 'paused' : 'running';
  if (els.solarStage) {
    els.solarStage.style.setProperty('--animation-state', playState);
  }
  
  // Also directly control animation-play-state on all orbit elements
  const orbitTracks = els.solarCanvas?.querySelectorAll('.orbit-track') || [];
  const satelliteOrbits = els.solarCanvas?.querySelectorAll('.satellite-orbit') || [];
  
  orbitTracks.forEach(track => {
    track.style.setProperty('--animation-state', playState);
    track.style.animationPlayState = playState;
  });
  satelliteOrbits.forEach(orbit => {
    orbit.style.setProperty('--animation-state', playState);
    orbit.style.animationPlayState = playState;
  });
  
  // Show/hide buttons based on state
  if (els.mapToggleSpin) {
    els.mapToggleSpin.style.display = state.mapSpinPaused ? "none" : "block";
  }
  if (els.mapResumeSpin) {
    els.mapResumeSpin.style.display = state.mapSpinPaused ? "block" : "none";
  }
}

function toggleMapSpin() {
  state.mapSpinPaused = true;
  updateSpinControls();
}

function resumeMapSpin() {
  state.mapSpinPaused = false;
  updateSpinControls();
}

function resetMapSpin() {
  // Reset all orbit animations to initial state
  const orbitTracks = els.solarCanvas?.querySelectorAll('.orbit-track') || [];
  const satelliteOrbits = els.solarCanvas?.querySelectorAll('.satellite-orbit') || [];
  
  orbitTracks.forEach(track => {
    // Get current animation
    const animation = window.getComputedStyle(track).animation;
    // Reset by removing and re-adding
    track.style.animation = 'none';
    // Force reflow
    void track.offsetHeight;
    // Restore animation from CSS
    track.style.animation = '';
  });
  
  satelliteOrbits.forEach(orbit => {
    orbit.style.animation = 'none';
    void orbit.offsetHeight;
    orbit.style.animation = '';
  });
  
  // Ensure spin is not paused after reset
  state.mapSpinPaused = false;
  updateSpinControls();
  
  logInfo("Вращение сброшено - все орбиты возвращены в начальное положение");
}

function selectMapObject(id, options = {}) {
  state.mapSelection = id;
  mapNodes.forEach((node) =>
    node.classList.toggle("active", node.dataset.id === id)
  );
  const entry = state.catalog.find((item) => item.id === id);
  if (!entry) {
    els.mapTooltip.classList.add("hidden");
    return;
  }
  els.mapTooltip.classList.remove("hidden");
  els.mapCategory.textContent = entry.group;
  els.mapName.textContent = entry.name;
  els.mapSummary.textContent = entry.summary;
  if (options.openCatalog) {
    focusCatalogFromMap();
  }
}

function handleMapZoom(event) {
  const value = Number(event.target.value) || 1;
  setMapScale(value);
}

function clampValue(value, min, max) {
  if (value == null) return min;
  if (min == null || max == null) return value;
  return Math.min(max, Math.max(min, value));
}

function getMapContentExtents(scale = 1) {
  const effectiveRadius = (mapBounds.radius || 600) + (mapBounds.padding || MAP_PADDING);
  const diameter = effectiveRadius * 2 * scale;
  return {
    width: diameter,
    height: diameter,
  };
}

function applyMapTransform() {
  if (!els.solarCanvas || !els.solarStage) return;
  const scale = mapTransform.scale || 1;
  const translateX = mapTransform.translateX || 0;
  const translateY = mapTransform.translateY || 0;

  const stageRect = els.solarStage.getBoundingClientRect();
  const stageWidth = stageRect.width;
  const stageHeight = stageRect.height;
  const { width: contentWidth, height: contentHeight } = getMapContentExtents(scale);
  const diffX = (contentWidth - stageWidth) / 2;
  const diffY = (contentHeight - stageHeight) / 2;
  const stageAllowanceX = Math.max(MAP_MIN_DRAG, stageWidth * 0.25);
  const stageAllowanceY = Math.max(MAP_MIN_DRAG, stageHeight * 0.25);
  const maxTranslateX =
    Math.max(0, diffX) + (scale <= 1 ? stageAllowanceX : 0);
  const maxTranslateY =
    Math.max(0, diffY) + (scale <= 1 ? stageAllowanceY : 0);

  const clampedX = clampValue(translateX, -maxTranslateX, maxTranslateX);
  const clampedY = clampValue(translateY, -maxTranslateY, maxTranslateY);

  mapTransform.translateX = clampedX;
  mapTransform.translateY = clampedY;

  els.solarCanvas.style.transform = `translate(${clampedX}px, ${clampedY}px) scale(${scale})`;

  // Microscope effect: nodes scale independently for better zoom
  updateNodeSizes();
}

function setMapScale(value) {
  const clamped = Math.min(MAP_SCALE_MAX, Math.max(MAP_SCALE_MIN, value));
  mapTransform.scale = clamped;
  if (els.mapZoom) {
    els.mapZoom.value = clamped.toFixed(2);
  }
  applyMapTransform();
  // Update node sizes for microscope effect
  updateNodeSizes();
}

function updateNodeSizes() {
  mapNodes.forEach(node => {
    const entryId = node.dataset.id;
    const entry = state.catalog.find(e => e.id === entryId);
    if (entry) {
      const newSize = getNodeSize(entry);
      node.style.setProperty("--node-size", `${newSize}px`);
    }
  });
}

function focusCatalogFromMap() {
  if (!state.mapSelection) {
    logWarn("Не выбрано ни одного объекта карты для перехода в справочник");
    return;
  }
  const entry = state.catalog.find((item) => item.id === state.mapSelection);
  if (!entry) {
    logWarn(`Объект ${state.mapSelection} не найден в справочнике`);
    return;
  }

  if (els.catalogSearch) {
    els.catalogSearch.value = "";
  }

  state.catalogFiltered = [...state.catalog];
  const targetIndex = state.catalogFiltered.findIndex(
    (item) => item.id === state.mapSelection
  );
  if (targetIndex === -1) {
    logWarn(`Не удалось найти объект ${state.mapSelection} после сброса фильтра`);
    return;
  }

  state.catalogIndex = targetIndex;
  renderCatalogList();
  updateCatalogDetail();
  switchView("catalog");

  requestAnimationFrame(() => {
    const activeItem = els.catalogList?.querySelector(
      `[data-id="${state.mapSelection}"]`
    );
    activeItem?.scrollIntoView({ block: "center", behavior: "smooth" });
  });
}

function clearMapSelection() {
  state.mapSelection = null;
  mapNodes.forEach((node) => node.classList.remove("active"));
  els.mapTooltip.classList.add("hidden");
}

function resetMapPanningState(pointerId) {
  if (!mapTransform.isPanning) return;
  mapTransform.isPanning = false;
  if (mapTransform.pointerId != null) {
    try {
      els.solarStage?.releasePointerCapture(
        pointerId ?? mapTransform.pointerId
      );
    } catch (error) {
      // ignore release errors
    }
  }
  mapTransform.pointerId = null;
  els.solarStage?.classList.remove("grabbing");
}

function handleNodePointerDown(event) {
  event.stopPropagation();
  if (event.pointerType === "touch" || event.pointerType === "pen") {
    event.preventDefault();
  }
  resetMapPanningState(event.pointerId);
}

function handleNodePointerUp(event) {
  event.stopPropagation();
  selectMapObject(event.currentTarget.dataset.id);
}

function handleNodeClick(event) {
  event.stopPropagation();
  selectMapObject(event.currentTarget.dataset.id);
}

function resolveEventElement(target) {
  if (target instanceof Element) return target;
  if (target && "parentElement" in target) {
    return target.parentElement;
  }
  return null;
}

function isWithinSelector(target, selector) {
  const element = resolveEventElement(target);
  return element ? Boolean(element.closest(selector)) : false;
}

function handleMapWheel(event) {
  event.preventDefault();
  const factor = event.deltaY < 0 ? 1.05 : 0.95;
  setMapScale(mapTransform.scale * factor);
}

function handleMapPointerDown(event) {
  // Don't start panning if clicking on nodes
  if (
    isWithinSelector(event.target, ".map-node") ||
    isWithinSelector(event.target, ".solar__tooltip")
  ) {
    return;
  }
  mapTransform.isPanning = true;
  mapTransform.pointerId = event.pointerId;
  mapTransform.startX = event.clientX - mapTransform.translateX;
  mapTransform.startY = event.clientY - mapTransform.translateY;
  els.solarStage.classList.add("grabbing");
  if (els.solarStage.setPointerCapture) {
    els.solarStage.setPointerCapture(event.pointerId);
  }
}

function handleMapPointerMove(event) {
  if (!mapTransform.isPanning || mapTransform.pointerId !== event.pointerId)
    return;
  mapTransform.translateX = event.clientX - mapTransform.startX;
  mapTransform.translateY = event.clientY - mapTransform.startY;
  applyMapTransform();
}

function handleMapPointerUp(event) {
  if (mapTransform.pointerId !== event.pointerId) return;
  resetMapPanningState(event.pointerId);
}

function initEvents() {
  els.searchInput.addEventListener("input", handleSearch);
  els.randomBtn.addEventListener("click", selectRandomSection);
  els.navButtons.forEach((btn) =>
    btn.addEventListener("click", () => navigate(btn.dataset.dir))
  );
  els.tabButtons.forEach((btn) =>
    btn.addEventListener("click", () => switchTab(btn.dataset.tab))
  );
  els.catalogSearch.addEventListener("input", handleCatalogSearch);
  els.catalogSegmentButtons.forEach((btn) =>
    btn.addEventListener("click", () => openCatalogOverlay(btn.dataset.segment))
  );
  els.catalogOverlayBack.addEventListener("click", closeCatalogOverlay);
  els.viewButtons.forEach((btn) =>
    btn.addEventListener("click", () => switchView(btn.dataset.view))
  );
  if (els.glossarySearch) {
    els.glossarySearch.addEventListener("input", handleGlossarySearch);
  }
  if (els.mapZoom) {
    els.mapZoom.addEventListener("input", handleMapZoom);
  }
  if (els.mapToCatalog) {
    els.mapToCatalog.addEventListener("click", focusCatalogFromMap);
  }
  if (els.mapToggleSpin) {
    els.mapToggleSpin.addEventListener("click", toggleMapSpin);
  }
  if (els.mapResumeSpin) {
    els.mapResumeSpin.addEventListener("click", resumeMapSpin);
  }
  if (els.mapResetSpin) {
    els.mapResetSpin.addEventListener("click", resetMapSpin);
  }
  if (els.clearLogger) {
    els.clearLogger.addEventListener("click", () => {
      if (els.loggerContent) {
        els.loggerContent.innerHTML = "";
      }
    });
  }
  if (els.solarStage) {
    els.solarStage.addEventListener("wheel", handleMapWheel, { passive: false });
    els.solarStage.addEventListener("click", (event) => {
      if (
        isWithinSelector(event.target, ".map-node") ||
        isWithinSelector(event.target, ".solar__tooltip")
      ) {
        return;
      }
      clearMapSelection();
    });
    // Move pointer events to stage for better panning
    els.solarStage.addEventListener("pointerdown", handleMapPointerDown);
    els.solarStage.addEventListener("pointermove", handleMapPointerMove);
    els.solarStage.addEventListener("pointerup", handleMapPointerUp);
    els.solarStage.addEventListener("pointercancel", handleMapPointerUp);
    els.solarStage.addEventListener("pointerleave", (event) => {
      if (mapTransform.isPanning) {
        handleMapPointerUp(event);
      }
    });
  }
}

function handleGlossarySearch(event) {
  const query = event.target.value.trim().toLowerCase();
  if (!query) {
    state.glossaryFiltered = [...state.glossary];
  } else {
    state.glossaryFiltered = state.glossary.filter((entry) => {
      const haystack = [
        entry.term,
        entry.expansion,
        entry.category,
        entry.definition,
        ...(entry.notes || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }
  renderGlossaryList();
}

function init() {
  initEvents();
  renderList();
  updateMainView();
  renderCatalogList();
  updateCatalogDetail();
  buildSolarMap();
  buildMapLegend();
  setMapScale(mapTransform.scale);
  renderGlossaryList();
  switchTab("blocks");
  switchView("scenarios");
}

document.addEventListener("DOMContentLoaded", init);

function prepareData() {
  spaceSections.forEach((section) => {
    section.strategyScores = section.strategyScores || DEFAULT_SECTION_SCORE;
    section.strategy = ensureList(section.strategy);
    section.logistics = ensureList(section.logistics);
  });

  catalogEntries.forEach((entry) => {
    applyBodyOverrides(entry);
    entry.strategyScores =
      entry.strategyScores ||
      CATEGORY_STRATEGY_SCORES[entry.group] ||
      CATEGORY_STRATEGY_SCORES[entry.category] ||
      DEFAULT_ENTRY_SCORES;
    entry.characteristics = ensureList(entry.characteristics);
    entry.strategy = ensureList(entry.strategy);
    entry.logistics = ensureList(entry.logistics);
    entry.externalLogistics = ensureList(entry.externalLogistics);
    entry.resources = ensureList(entry.resources);
    entry.facts = ensureList(entry.facts);
    entry.orbitDays = entry.orbitDays || inferOrbitDays(entry);
    entry.radiusKm = entry.radiusKm || inferRadius(entry);
    enrichEntryLists(entry);
  });
}

function dedupeById(list) {
  const seen = new Set();
  return list.filter((item) => {
    if (!item?.id) return true;
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

function getUniqueEntries(list) {
  const seen = new Set();
  return list.filter((entry) => {
    const key = entry?.id || entry?.name;
    if (!key) return true;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function applyBodyOverrides(entry) {
  const overrides = BODY_OVERRIDES[entry.id];
  if (!overrides) return;
  // Apply overrides (this sets parentId for satellites)
  Object.assign(entry, overrides);
  // CRITICAL: If this is a satellite, remove orbitAU to prevent it from being treated as a primary
  if (entry.parentId) {
    delete entry.orbitAU;
  }
}

function inferOrbitDays(entry) {
  if (entry.orbitDays) return entry.orbitDays;
  if (entry.parentId) {
    if (entry.parentDistanceKm) {
      return Math.max(0.5, Math.sqrt(entry.parentDistanceKm / 1000));
    }
    return 7;
  }
  if (entry.orbitAU) {
    return Math.pow(entry.orbitAU, 1.5) * 365;
  }
  return 365;
}

function inferRadius(entry) {
  if (entry.radiusKm) return entry.radiusKm;
  if (entry.category?.includes("Планета-гигант")) return 30000;
  if (entry.category?.includes("Планета")) return 2500;
  if (entry.category?.includes("Карликовая")) return 1200;
  if (entry.category?.includes("Спутник")) return 600;
  return 800;
}

function ensureList(value) {
  return Array.isArray(value) ? value : [];
}

function pushUnique(list, text) {
  if (!text) return;
  if (!list.includes(text)) {
    list.push(text);
  }
}

function getOrbitDescriptor(entry) {
  if (entry.orbitAU) return `${entry.orbitAU} а.е.`;
  if (entry.belt) return `${entry.belt.innerAU}–${entry.belt.outerAU} а.е.`;
  return "динамическая орбита";
}

function padList(list, min, builder) {
  let counter = 1;
  while (list.length < min) {
    const text =
      typeof builder === "function" ? builder(counter) : `${builder} ${counter}`;
    pushUnique(list, text);
    counter += 1;
  }
}

function enrichEntryLists(entry) {
  const orbitDesc = getOrbitDescriptor(entry);
  pushUnique(
    entry.characteristics,
    `Орбитальное положение: ${orbitDesc}; категория — ${entry.category}, группа — ${entry.group}.`
  );
  pushUnique(
    entry.characteristics,
    `${entry.name} служит как ${entry.summary.toLowerCase()}.`
  );
  pushUnique(
    entry.strategy,
    `Ключевая роль: ${entry.summary}. Необходимость: ${entry.strategyScores.necessity}.`
  );
  pushUnique(
    entry.logistics,
    `Основные ограничения — ${entry.strategyScores.difficulty.toLowerCase()} сложность освоения и задержки связи.`
  );
  pushUnique(
    entry.externalLogistics,
    `Связь и маршруты снабжения проходят через сеть объектов группы «${entry.group}».`
  );
  pushUnique(
    entry.resources,
    `Потенциал использования: ${entry.summary} с ценностью ${entry.strategyScores.value.toLowerCase()}.`
  );
  pushUnique(
    entry.facts,
    `${entry.name} служит репером для миссий к ${entry.group === "Спутники гигантов" ? "газовым гигантам" : "соседним регионам"} (орбита ${orbitDesc}).`
  );
  padList(entry.characteristics, 4, (i) => `${entry.name}: расширенный параметр №${i}.`);
  padList(entry.strategy, 4, (i) => `Дополнительный стратегический сценарий №${i} для ${entry.name}.`);
  padList(entry.logistics, 4, (i) => `Логистическое замечание №${i}: учесть стыковку и окна запуска.`);
  padList(
    entry.externalLogistics,
    4,
    (i) => `Внешняя логистика №${i}: взаимодействие с базами Марса, Луны и Цереры.`
  );
  padList(
    entry.resources,
    4,
    (i) => `Ресурсный комментарий №${i}: использование местных запасов ${entry.resources[0] || "сырья"}.`
  );
  padList(
    entry.facts,
    4,
    (i) => `Дополнительный факт №${i}: ${entry.name} входит в долгосрочные планы освоения.`
  );
}

