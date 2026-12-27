(() => {
  const CATEGORY_LABELS = {
    insecticide: "ថ្នាំសម្លាប់សត្វល្អិត",
    herbicide: "ថ្នាំកំចាត់ស្មៅ",
    fungicide: "ថ្នាំការពារជំងឺផ្សិត",
    fertilizer: "ជីបំប៉នស្លឹក",
  };

  const DEFAULT_SITE = {
    brandName: "agrotechvita",
    heroPill: "ផលិតផលមានការចុះបញ្ជី និងស្តង់ដារគុណភាព",
    heroTitle: "ដំណោះស្រាយការពារដំណាំ និងបង្កើនទិន្នផលប្រកបដោយប្រសិទ្ធភាព",
    heroDesc:
      "ផ្គត់ផ្គង់ថ្នាំសម្លាប់សត្វល្អិត ថ្នាំការពារជំងឺផ្សិត ថ្នាំកំចាត់ស្មៅ និងជីបំប៉នស្លឹកគុណភាពខ្ពស់ សម្រាប់ដំណាំស្រូវ បន្លែ និងដំណាំហូបផ្លែ ដោយមានការណែនាំបច្ចេកទេសត្រឹមត្រូវ។",
    aboutYears: "១០+ ឆ្នាំ",
    aboutTitle: "ដៃគូទុកចិត្តរបស់កសិករគ្រប់រដូវកាល",
    aboutDesc:
      "«agrotechvita» បង្កើតឡើងក្នុងគោលបំណងជួយកសិករកម្ពុជាទទួលបានផលិតផលថ្នាំការពារដំណាំ និងជីបំប៉នដែលមានគុណភាពពិតប្រាកដ តម្លៃសមរម្យ ព្រមទាំងការណែនាំបច្ចេកទេសត្រឹមត្រូវ ដើម្បីកាត់បន្ថយការចំណាយ និងបង្កើនទិន្នផលប្រកបដោយនិរន្តរភាព។",
    telegramUsername: "BUNVEASNA168",
    facebookUrl: "https://www.facebook.com/profile.php?id=100063744175092",
    phone: "",
    location: "ផ្លូវជាតិលេខ ៦ រាជធានីភ្នំពេញ (ដឹកជញ្ជូនទូទាំងប្រទេស)",
    workingHours: "ច័ន្ទ - សុក្រ៖ 8:00 ព្រឹក – 5:00 ល្ងាច",
  };

  const DEFAULT_PRODUCTS = [
    {
      id: "bull-star-25ec",
      name: "ប៊ូលស្តារ 25EC (BULL STAR 25EC)",
      category: "herbicide",
      brand: "គោខ្មែរ",
      ingredient: "Oxadiazon 25% EC (អុកសាឌីយ៉ាហ្សូន 25% EC)",
      unit: "ដប",
      registration: "FR01 11911/0825 AVC-GDA",
      price: null,
      image: "assets/products/bull-star-25ec.png",
      videoUrl: "videos.html",
      summary:
        "ថ្នាំឃុំគ្រាប់ស្មៅចង្រៃក្នុងចម្ការបន្លែ និងស្រែ ជ្រាបចូលដីបានល្អ ការពារស្មៅបានយូររហូតដល់ ១ ខែ ប្រើបានទាំងដីស្ងួត និងដីមានសំណើម។",
      crops: "ចម្ការបន្លែ, ដំណាំស្រូវ និងដំណាំចម្ការសមស្រប",
      targets: "ឃុំគ្រាប់ស្មៅចង្រៃមុនដុះ (ស្មៅស្លឹកវែង និងស្មៅស្លឹកធំ)",
      dosage: "ត្រូវអានស្លាកសញ្ញាមុននឹងប្រើប្រាស់ ឬពិគ្រោះជាមួយអ្នកបច្ចេកទេស agrotechvita តាមប្រភេទដំណាំ។",
      safety:
        "អនុញ្ញាតដោយក្រសួងកសិកម្ម។ ត្រូវចាក់សោរ និងរក្សាទុកឱ្យផុតពីដៃក្មេង ព្រមទាំងពាក់ឧបករណ៍ការពារពេលប្រើប្រាស់។",
    },
    {
      id: "vayego-200sc",
      name: "វ៉ាយីកូ 200SC (Vayego® 200SC)",
      category: "insecticide",
      brand: "Bayer",
      ingredient: "Tetraniliprole 200 g/L (Group 28)",
      unit: "ដប 50 ml",
      registration: "FR01 11907/0825 AVC-GDA",
      price: null,
      image: "assets/products/vayego-200sc.png",
      videoUrl: "",
      summary:
        "ថ្នាំកម្ចាត់សត្វល្អិតជំនាន់ថ្មីពី Bayer (Group 28) មានប្រសិទ្ធភាពខ្ពស់ក្នុងការកម្ចាត់ដង្កូវហ្វូង ដង្កូវមូរស្លឹក ដង្កូវស៊ីរូងដើម និងដង្កូវស៊ីផ្លែ។",
      crops: "ស្រូវ, ពោត, បន្លែ និងដំណាំហូបផ្លែ",
      targets: "ដង្កូវហ្វូង, ដង្កូវមូរស្លឹក, ដង្កូវស៊ីរូងដើម, ដង្កូវស៊ីផ្លែ",
      dosage:
        "ក្រឡុកឱ្យសព្វមុនប្រើ។ សូមអនុវត្តតាមកម្រិតណែនាំលើស្លាកដប ឬទាក់ទងអ្នកបច្ចេកទេស agrotechvita តាមប្រភេទដំណាំ។",
      safety: "គ្រោះថ្នាក់ — អនុញ្ញាតដោយក្រសួងកសិកម្ម។ សូមពាក់សម្ភារៈការពារខ្លួន និងទុកដាក់ឱ្យផុតពីដៃក្មេង។",
    },
    {
      id: "prevathon-5sc",
      name: "ព្រីវ៉ាថន ៥SC (Prevathon™ 5SC)",
      category: "insecticide",
      brand: "FMC",
      ingredient: "Chlorantraniliprole 5% SC (Rynaxypyr® • Group 28)",
      unit: "ដប 100 ml",
      registration: "Group 28 Anthranilic diamide (FMC)",
      price: null,
      image: "assets/products/prevathon-5sc.png",
      videoUrl: "",
      summary:
        "ថ្នាំកម្ចាត់សត្វល្អិតប្រសិទ្ធភាពយូរអង្វែងពី FMC (Rynaxypyr®) ជំនាញកម្ចាត់ដង្កូវមូរស្លឹក ដង្កូវស៊ីរូងដើម និងដង្កូវហ្វូង។",
      crops: "ស្រូវ, ពោត, បន្លែ, អំពៅ និងដំណាំហូបផ្លែ",
      targets: "ដង្កូវមូរស្លឹក, ដង្កូវស៊ីរូងដើម, ដង្កូវហ្វូង, ដង្កូវស៊ីត្រួយ និងផ្លែ",
      dosage: "សូមអានកម្រិតប្រើប្រាស់លើស្លាកដប ឬពិគ្រោះជាមួយក្រុមបច្ចេកទេស agrotechvita តាមអាយុដំណាំ។",
      safety: "ត្រូវចាក់សោ និងរក្សាទុកឱ្យផុតពីដៃក្មេង ព្រមទាំងពាក់ឧបករណ៍ការពារពេលប្រើប្រាស់។",
    },
    {
      id: "oshin-20wp",
      name: "អូស៊ីន 20WP (Oshin® 20WP)",
      category: "insecticide",
      brand: "គោខ្មែរ • Japan",
      ingredient: "Dinotefuran 200 g/kg (20WP)",
      unit: "កញ្ចប់ 15 g",
      registration: "R1-FR01 0765/0118 AVC-DAL",
      price: null,
      image: "assets/products/oshin-20wp.png",
      videoUrl: "",
      summary:
        "ថ្នាំកម្ចាត់សត្វល្អិតផលិតផលជប៉ុន (Mitsui Chemicals Agro) កម្ចាត់មមាចត្នោត មមាចខៀវ ស្រឹង ទ្រីប រុយស និងមមាចផ្កាស្វាយ។",
      crops: "ស្រូវ, ស្វាយ, បន្លែ និងដំណាំហូបផ្លែ",
      targets: "មមាចត្នោត, មមាចខៀវ, ស្រឹង, ទ្រីប, ទាកគូ, ចៃម្សៅ, រុយស, រុយចុចផ្លែ និងមមាចជញ្ជក់ផ្កាស្វាយ",
      dosage: "សូមអានតាមការណែនាំលើកញ្ចប់ ឬទាក់ទងអ្នកបច្ចេកទេស agrotechvita ដើម្បីណែនាំកម្រិតសមស្រប។",
      safety: "អនុញ្ញាតដោយក្រសួងកសិកម្ម។ សូមរក្សាទុកដាក់ឱ្យបានផុតពីដៃក្មេង។",
    },
    {
      id: "mona-25sl",
      name: "ម៉ូណា 25SL (Mona 25SL)",
      category: "herbicide",
      brand: "agrotechvita",
      ingredient: "Fomesafen 25% SL",
      unit: "ដប",
      registration: "ថ្នាំកម្ចាត់ស្មៅជ្រើសរើស",
      price: null,
      image: "assets/products/mona-25sl.jpg",
      videoUrl: "",
      summary:
        "ថ្នាំកម្ចាត់ស្មៅជ្រើសរើសប្រភេទស្លឹកធំ មានប្រសិទ្ធភាពខ្ពស់សម្រាប់ដំណាំសណ្តែកសៀង សណ្តែកបាយ និងដំណាំសណ្តែកផ្សេងៗ។",
      crops: "សណ្តែកសៀង, សណ្តែកបាយ, សណ្តែកដី និងដំណាំចម្ការសមស្រប",
      targets: "ស្មៅស្លឹកធំគ្រប់ប្រភេទក្នុងចម្ការសណ្តែក",
      dosage: "សូមអានកម្រិតប្រើប្រាស់លើស្លាកដប ឬទាក់ទងអ្នកបច្ចេកទេស agrotechvita មុនប្រើប្រាស់។",
      safety: "សូមពាក់ម៉ាស់ ស្រោមដៃការពារ និងទុកដាក់ឱ្យផុតពីដៃក្មេង។",
    },
    {
      id: "monok-5ec",
      name: "ម៉ូណុក 5EC (Monok® 5EC)",
      category: "herbicide",
      brand: "គោខ្មែរ",
      ingredient: "Quizalofop-P-ethyl 5% EC",
      unit: "ដប",
      registration: "R-FR01 1056/0815 AVC-DAL",
      price: null,
      image: "assets/products/monok-5ec.png",
      videoUrl: "",
      summary:
        "ថ្នាំកម្ចាត់ស្មៅស្លឹកវែងជ្រើសរើសក្នុងចម្ការដំណាំស្លឹកធំ កម្ចាត់ស្មៅត្រាំញជ្រូក ស្មៅជើងក្រាស់ ស្មៅតុកកែ និងស្មៅបែកក្បាល។",
      crops: "ដំឡូងមី, សណ្តែក, បន្លែ និងដំណាំចម្ការស្លឹកធំ",
      targets: "ស្មៅត្រាំញជ្រូក, ស្មៅជើងក្រាស់, ស្មៅតុកកែ, ស្មៅបែកក្បាលគ្មានកន្ទុយ, ដើមស្រូវដុះក្នុងចម្ការ",
      dosage: "សូមអានកម្រិតប្រើប្រាស់លើស្លាកដប ឬពិគ្រោះជាមួយក្រុមបច្ចេកទេស agrotechvita។",
      safety: "អនុញ្ញាតដោយក្រសួងកសិកម្ម។ សូមរក្សាទុកដាក់ឱ្យផុតពីដៃក្មេង និងកុំបាញ់លើដំណាំស្រូវ ឬពោត។",
    },
    {
      id: "power-50wp",
      name: "ផាវវ័រ 50WP (Power® 50WP)",
      category: "herbicide",
      brand: "គោខ្មែរ",
      ingredient: "Quinclorac 47% + Pyrazosulfuron-ethyl 3%",
      unit: "កញ្ចប់",
      registration: "R1-FR01 0781/0118 AVC-DAL",
      price: null,
      image: "assets/products/power-50wp.png",
      videoUrl: "",
      summary:
        "ថ្នាំកម្ចាត់ស្មៅក្នុងស្រែប្រសិទ្ធភាពខ្ពស់ កម្ចាត់បានទាំងស្មៅបែកក្បាល កក់ភ្នែកក្តាម កក់ជ្រុង និងជន្ទល់ភ្នំ។",
      crops: "ដំណាំស្រូវ",
      targets: "ស្មៅបែកក្បាល, កក់ភ្នែកក្តាម, កក់ជ្រុង, ជន្ទល់ភ្នំ",
      dosage: "ត្រូវអានព័ត៌មាននៅក្នុងស្លាកសញ្ញាមុននឹងប្រើ ឬសួរអ្នកបច្ចេកទេស agrotechvita តាមអាយុស្រូវ។",
      safety:
        "អនុញ្ញាតដោយក្រសួងកសិកម្ម។ គ្រោះថ្នាក់ចំពោះមនុស្ស និងបរិស្ថាន — ទុកដាក់ឱ្យឆ្ងាយពីដៃក្មេង និងចាក់សោឱ្យបានត្រឹមត្រូវ។",
    },
  ];

  // Active runtime data (updated dynamically from data/site-data.json or local Admin draft)
  let SITE = { ...DEFAULT_SITE };
  let PRODUCTS = DEFAULT_PRODUCTS.slice();

  function cleanTelegramUsername(raw) {
    return String(raw || "BUNVEASNA168").trim().replace(/^@+/, "");
  }

  function buildTelegramUrl(message) {
    const user = cleanTelegramUsername(SITE.telegramUsername);
    return `https://t.me/${user}?text=${encodeURIComponent(message)}`;
  }

  async function openFacebookWithCopy(message) {
    const fbUrl = SITE.facebookUrl || DEFAULT_SITE.facebookUrl;
    try {
      await navigator.clipboard.writeText(message);
      showToast("បានចម្លងព័ត៌មានបញ្ជាទិញ! សូម Paste ផ្ញើក្នុងឆាត Facebook Page");
    } catch {
      showToast("កំពុងបើក Facebook Page ដើម្បីបញ្ជាទិញ...");
    }
    window.open(fbUrl, "_blank", "noopener,noreferrer");
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // State
  let activeCategory = "all";
  let searchQuery = "";
  let orderList = [];

  // DOM Elements
  const productGrid = document.getElementById("productGrid");
  const productCount = document.getElementById("productCount");
  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const categoryTabsEl = document.getElementById("categoryTabs");
  const resetFilterBtn = document.getElementById("resetFilterBtn");

  const productModal = document.getElementById("productModal");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  const orderDrawer = document.getElementById("orderDrawer");
  const openOrderBtn = document.getElementById("openOrderBtn");
  const mobileOrderBtn = document.getElementById("mobileOrderBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const orderBadge = document.getElementById("orderBadge");
  const mobileOrderBadge = document.getElementById("mobileOrderBadge");
  const drawerItems = document.getElementById("drawerItems");
  const drawerTotalLabel = document.getElementById("drawerTotalLabel");
  const drawerTotal = document.getElementById("drawerTotal");
  const sendTelegramOrderBtn = document.getElementById("sendTelegramOrderBtn");
  const sendFacebookOrderBtn = document.getElementById("sendFacebookOrderBtn");
  const copyOrderBtn = document.getElementById("copyOrderBtn");

  const installAppBtn = document.getElementById("installAppBtn");
  const installModal = document.getElementById("installModal");
  const closeInstallModalBtn = document.getElementById("closeInstallModalBtn");
  const triggerNativeInstallBtn = document.getElementById("triggerNativeInstallBtn");
  const offlineBanner = document.getElementById("offlineBanner");
  const appTabs = document.querySelectorAll(".app-tab[data-app-tab]");

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const toastEl = document.getElementById("toast");

  let deferredInstallPrompt = null;
  let toastTimer = null;

  function formatRiel(amount) {
    return `${amount.toLocaleString("en-US")} ៛`;
  }

  function formatPriceDisplay(product) {
    return typeof product.price === "number" && !Number.isNaN(product.price) && product.price > 0
      ? formatRiel(product.price)
      : "ទាក់ទងសួរតម្លៃ";
  }

  function loadOrderList() {
    try {
      const saved = localStorage.getItem("agrotechvita_order_list_v2");
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      const validIds = new Set(PRODUCTS.map((p) => p.id));
      return Array.isArray(parsed) ? parsed.filter((item) => validIds.has(item.id)) : [];
    } catch {
      return [];
    }
  }

  function saveOrderList() {
    try {
      localStorage.setItem("agrotechvita_order_list_v2", JSON.stringify(orderList));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  function applySiteInfo() {
    document.querySelectorAll("[data-site-text]").forEach((el) => {
      const key = el.dataset.siteText;
      if (SITE[key] !== undefined && SITE[key] !== null) {
        el.textContent = SITE[key];
      }
    });

    const phoneRow = document.getElementById("phoneContactRow");
    if (phoneRow) {
      phoneRow.classList.toggle("hidden", !SITE.phone || !String(SITE.phone).trim());
    }

    const tgUser = cleanTelegramUsername(SITE.telegramUsername);
    const tgProfileUrl = `https://t.me/${tgUser}`;
    const tgGreetingUrl = buildTelegramUrl(
      `សួស្តី ${SITE.brandName || "agrotechvita"}! ខ្ញុំចង់សួរព័ត៌មានផលិតផលថ្នាំកសិកម្ម។`
    );

    document.querySelectorAll("[data-telegram-handle]").forEach((el) => {
      el.textContent = `@${tgUser}`;
    });

    document.querySelectorAll("[data-telegram-btn-text]").forEach((el) => {
      el.textContent = `ឆាតតាម Telegram (@${tgUser})`;
    });

    document.querySelectorAll("[data-telegram-link]").forEach((link) => {
      const mode = link.dataset.telegramLink;
      if (mode === "greeting") {
        link.href = tgGreetingUrl;
      } else {
        link.href = tgProfileUrl;
      }
      if (mode === "profile") {
        link.textContent = `@${tgUser} (ចុចដើម្បីឆាតផ្ទាល់ →)`;
      }
    });

    const fbUrl = SITE.facebookUrl || DEFAULT_SITE.facebookUrl;
    document.querySelectorAll("[data-facebook-link]").forEach((link) => {
      link.href = fbUrl;
    });
  }

  function renderCategoryTabs() {
    if (!categoryTabsEl) return;
    const presentCats = [];
    ["insecticide", "herbicide", "fungicide", "fertilizer"].forEach((cat) => {
      if (PRODUCTS.some((p) => p.category === cat)) {
        presentCats.push(cat);
      }
    });

    if (activeCategory !== "all" && !presentCats.includes(activeCategory)) {
      activeCategory = "all";
    }

    const buttons = [
      `<button type="button" class="tab-btn ${activeCategory === "all" ? "active" : ""}" data-category="all" role="tab" aria-selected="${activeCategory === "all"}">ទាំងអស់</button>`,
      ...presentCats.map(
        (cat) =>
          `<button type="button" class="tab-btn ${activeCategory === cat ? "active" : ""}" data-category="${cat}" role="tab" aria-selected="${activeCategory === cat}">${CATEGORY_LABELS[cat] || cat}</button>`
      ),
    ];

    categoryTabsEl.innerHTML = buttons.join("");
  }

  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchCategory = activeCategory === "all" || product.category === activeCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      const haystack = [
        product.name,
        product.brand,
        product.ingredient,
        product.registration,
        product.summary,
        product.crops,
        product.targets,
        CATEGORY_LABELS[product.category] || product.category,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderProducts() {
    if (!productGrid || !productCount || !emptyState) return;
    const list = getFilteredProducts();
    productCount.textContent = `បង្ហាញ ${list.length} ផលិតផល`;

    if (list.length === 0) {
      productGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    productGrid.innerHTML = list
      .map(
        (item) => `
      <article class="product-card">
        <div class="product-thumb">
          <div class="product-circle">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
          </div>
          <span class="category-badge">${escapeHtml(CATEGORY_LABELS[item.category] || item.category)}</span>
          ${item.brand ? `<span class="brand-pill">${escapeHtml(item.brand)}</span>` : ""}
        </div>
        <div class="product-body">
          <h3 class="product-title">${escapeHtml(item.name)}</h3>
          <p class="product-ingredient">${escapeHtml(item.ingredient)}</p>
          <p class="product-summary">${escapeHtml(item.summary)}</p>
          <div class="product-price-row">
            <span class="product-price">${formatPriceDisplay(item)}</span>
            <span class="product-unit">${escapeHtml(item.unit)}</span>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-secondary" data-view-id="${escapeHtml(item.id)}">ព័ត៌មានលម្អិត</button>
            <button type="button" class="btn btn-primary" data-add-id="${escapeHtml(item.id)}">+ សួរតម្លៃ / ទិញ</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function openProductModal(productId) {
    if (!productModal || !modalBody) return;
    const item = PRODUCTS.find((p) => p.id === productId);
    if (!item) return;

    const tgUser = cleanTelegramUsername(SITE.telegramUsername);
    const tgQuery = buildTelegramUrl(
      `សួស្តី ${SITE.brandName || "agrotechvita"}! ខ្ញុំចង់សួរតម្លៃ និងព័ត៌មានលម្អិតអំពីផលិតផល៖\n- ${item.name} (${item.unit})\n- ធាតុសកម្ម៖ ${item.ingredient}`
    );

    modalBody.innerHTML = `
      <div class="modal-grid">
        <div class="modal-img-wrap">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
        </div>
        <div class="modal-details">
          <span class="section-eyebrow">${escapeHtml(CATEGORY_LABELS[item.category] || item.category)}${item.brand ? ` • ${escapeHtml(item.brand)}` : ""}</span>
          <h3 id="modalTitle">${escapeHtml(item.name)}</h3>
          <p class="product-ingredient">ធាតុសកម្ម៖ ${escapeHtml(item.ingredient)}</p>
          <div class="modal-price">${formatPriceDisplay(item)} <span class="product-unit">• ${escapeHtml(item.unit)}</span></div>
          <div class="spec-list">
            ${item.registration ? `<div class="spec-item"><strong>លេខបញ្ជីកា / ស្តង់ដារ៖</strong> ${escapeHtml(item.registration)}</div>` : ""}
            ${item.crops ? `<div class="spec-item"><strong>ដំណាំគោលដៅ៖</strong> ${escapeHtml(item.crops)}</div>` : ""}
            ${item.targets ? `<div class="spec-item"><strong>ប្រសិទ្ធភាពលើ៖</strong> ${escapeHtml(item.targets)}</div>` : ""}
            ${item.dosage ? `<div class="spec-item"><strong>ការណែនាំប្រើប្រាស់៖</strong> ${escapeHtml(item.dosage)}</div>` : ""}
          </div>
          ${item.safety ? `<div class="safety-note">${escapeHtml(item.safety)}</div>` : ""}
          <div class="modal-cta-group">
            <button type="button" class="btn btn-primary btn-full" id="modalAddBtn" data-id="${escapeHtml(item.id)}">
              បន្ថែមចូលបញ្ជីបញ្ជាទិញ
            </button>
            ${item.videoUrl ? `<a href="${escapeHtml(item.videoUrl)}" class="btn btn-video-hero btn-full">▶ ទស្សនាវីដេអូផលិតផលនេះ</a>` : ""}
            <a href="${tgQuery}" target="_blank" rel="noopener noreferrer" class="btn btn-telegram btn-full">
              សួរតម្លៃតាម Telegram (@${escapeHtml(tgUser)})
            </a>
            <button type="button" class="btn btn-facebook btn-full" id="modalFacebookBtn">
              សួរតម្លៃ / បញ្ជាទិញតាម Facebook Page
            </button>
          </div>
        </div>
      </div>
    `;

    const modalAddBtn = document.getElementById("modalAddBtn");
    modalAddBtn.addEventListener("click", () => {
      addToOrder(item.id);
      closeProductModal();
    });

    const modalFacebookBtn = document.getElementById("modalFacebookBtn");
    if (modalFacebookBtn) {
      modalFacebookBtn.addEventListener("click", () => {
        openFacebookWithCopy(
          `សួស្តី ${SITE.brandName || "agrotechvita"}! ខ្ញុំចង់សួរតម្លៃ និងបញ្ជាទិញផលិតផល៖\n- ${item.name} (${item.unit})\n- ធាតុសកម្ម៖ ${item.ingredient}`
        );
      });
    }

    productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    if (!productModal) return;
    productModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function addToOrder(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = orderList.find((entry) => entry.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      orderList.push({ id: productId, qty: 1 });
    }

    saveOrderList();
    renderOrderDrawer();
    showToast(`បានបន្ថែម «${product.name}» ចូលបញ្ជីបញ្ជាទិញ`);
  }

  function updateOrderQty(productId, delta) {
    const existing = orderList.find((entry) => entry.id === productId);
    if (!existing) return;
    existing.qty += delta;
    if (existing.qty <= 0) {
      orderList = orderList.filter((entry) => entry.id !== productId);
    }
    saveOrderList();
    renderOrderDrawer();
  }

  function removeOrderItem(productId) {
    orderList = orderList.filter((entry) => entry.id !== productId);
    saveOrderList();
    renderOrderDrawer();
  }

  function getOrderSummaryText() {
    let total = 0;
    let allPriced = true;
    const lines = [`សួស្តី ${SITE.brandName || "agrotechvita"}! ខ្ញុំចង់សួរតម្លៃ និងបញ្ជាទិញផលិតផលដូចខាងក្រោម៖`];
    orderList.forEach((entry, idx) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return;
      if (typeof product.price === "number" && product.price > 0) {
        const subtotal = product.price * entry.qty;
        total += subtotal;
        lines.push(`${idx + 1}. ${product.name} (${product.unit}) x ${entry.qty} = ${formatRiel(subtotal)}`);
      } else {
        allPriced = false;
        lines.push(`${idx + 1}. ${product.name} (${product.unit}) x ${entry.qty}`);
      }
    });
    if (allPriced && total > 0) {
      lines.push(`សរុបប៉ាន់ស្មាន៖ ${formatRiel(total)}`);
    } else {
      lines.push("សូមជួយបញ្ជាក់តម្លៃ និងការដឹកជញ្ជូនផងបង!");
    }
    return lines.join("\n");
  }

  function renderOrderDrawer() {
    if (!drawerItems || !orderBadge) return;
    const totalCount = orderList.reduce((sum, item) => sum + item.qty, 0);
    orderBadge.textContent = String(totalCount);
    if (mobileOrderBadge) mobileOrderBadge.textContent = String(totalCount);

    if (orderList.length === 0) {
      drawerItems.innerHTML = `<div class="drawer-empty">មិនទាន់មានផលិតផលក្នុងបញ្ជីបញ្ជាទិញទេ។ សូមជ្រើសរើសផលិតផលដែលអ្នកត្រូវការ។</div>`;
      if (drawerTotalLabel) drawerTotalLabel.textContent = "ចំនួនសរុប៖";
      if (drawerTotal) drawerTotal.textContent = "0 មុខ";
      if (sendTelegramOrderBtn) sendTelegramOrderBtn.disabled = true;
      if (sendFacebookOrderBtn) sendFacebookOrderBtn.disabled = true;
      if (copyOrderBtn) copyOrderBtn.disabled = true;
      return;
    }

    if (sendTelegramOrderBtn) sendTelegramOrderBtn.disabled = false;
    if (sendFacebookOrderBtn) sendFacebookOrderBtn.disabled = false;
    if (copyOrderBtn) copyOrderBtn.disabled = false;

    let totalPrice = 0;
    let allPriced = true;
    drawerItems.innerHTML = orderList
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return "";
        let metaLine = `${escapeHtml(product.unit)} • ទាក់ទងសួរតម្លៃ`;
        if (typeof product.price === "number" && product.price > 0) {
          const lineTotal = product.price * entry.qty;
          totalPrice += lineTotal;
          metaLine = `${formatRiel(product.price)} / ${escapeHtml(product.unit)} • សរុប ${formatRiel(lineTotal)}`;
        } else {
          allPriced = false;
        }
        return `
          <div class="cart-item">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
            <div>
              <div class="cart-item-title">${escapeHtml(product.name)}</div>
              <div class="cart-item-meta">${metaLine}</div>
              <div class="cart-item-controls">
                <div class="qty-control">
                  <button type="button" class="qty-btn" data-qty-dec="${escapeHtml(product.id)}" aria-label="បន្ថយចំនួន">−</button>
                  <span class="qty-val">${entry.qty}</span>
                  <button type="button" class="qty-btn" data-qty-inc="${escapeHtml(product.id)}" aria-label="បង្កើនចំនួន">+</button>
                </div>
                <button type="button" class="remove-btn" data-remove-id="${escapeHtml(product.id)}">លុបចេញ</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    if (allPriced && totalPrice > 0) {
      if (drawerTotalLabel) drawerTotalLabel.textContent = "តម្លៃប៉ាន់ស្មានសរុប៖";
      if (drawerTotal) drawerTotal.textContent = formatRiel(totalPrice);
    } else {
      if (drawerTotalLabel) drawerTotalLabel.textContent = "ចំនួនសរុប៖";
      if (drawerTotal) drawerTotal.textContent = `${totalCount} ឯកតា (សួរតម្លៃ)`;
    }
  }

  function openOrderDrawer() {
    if (!orderDrawer) return;
    orderDrawer.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeOrderDrawer() {
    if (!orderDrawer) return;
    orderDrawer.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function setActiveCategory(cat) {
    activeCategory = cat;
    if (categoryTabsEl) {
      categoryTabsEl.querySelectorAll(".tab-btn").forEach((btn) => {
        const isMatch = btn.dataset.category === cat;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-selected", String(isMatch));
      });
    }
    renderProducts();
  }

  async function loadDynamicSiteData() {
    // 1. Load published data/site-data.json when served over HTTP/HTTPS
    if (location.protocol === "http:" || location.protocol === "https:") {
      try {
        const res = await fetch(`./data/site-data.json?t=${Date.now()}`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data === "object") {
            if (data.site && typeof data.site === "object") {
              SITE = { ...DEFAULT_SITE, ...data.site };
            }
            if (Array.isArray(data.products) && data.products.length > 0) {
              PRODUCTS = data.products;
            }
          }
        }
      } catch {
        // Fallback smoothly to bundled defaults
      }
    }

    // 2. If admin saved a local preview draft on this browser, show it immediately
    try {
      const draftRaw = localStorage.getItem("agrotechvita_admin_draft");
      if (draftRaw) {
        const draft = JSON.parse(draftRaw);
        if (draft && typeof draft === "object") {
          if (draft.site) SITE = { ...SITE, ...draft.site };
          if (Array.isArray(draft.products)) PRODUCTS = draft.products;
        }
      }
    } catch {
      // Ignore malformed draft
    }

    orderList = loadOrderList();
    applySiteInfo();
    renderCategoryTabs();
    renderProducts();
    renderOrderDrawer();
  }

  // Event Listeners
  if (categoryTabsEl) {
    categoryTabsEl.addEventListener("click", (event) => {
      const btn = event.target.closest(".tab-btn[data-category]");
      if (!btn) return;
      setActiveCategory(btn.dataset.category);
    });
  }

  document.querySelectorAll("[data-footer-cat]").forEach((link) => {
    link.addEventListener("click", () => {
      setActiveCategory(link.dataset.footerCat);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      renderProducts();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", () => {
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      setActiveCategory("all");
    });
  }

  if (productGrid) {
    productGrid.addEventListener("click", (event) => {
      const viewBtn = event.target.closest("[data-view-id]");
      if (viewBtn) {
        openProductModal(viewBtn.dataset.viewId);
        return;
      }
      const addBtn = event.target.closest("[data-add-id]");
      if (addBtn) {
        addToOrder(addBtn.dataset.addId);
      }
    });
  }

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeProductModal);
  if (productModal) {
    productModal.addEventListener("click", (event) => {
      if (event.target === productModal) closeProductModal();
    });
  }

  if (openOrderBtn) openOrderBtn.addEventListener("click", openOrderDrawer);
  if (mobileOrderBtn) mobileOrderBtn.addEventListener("click", openOrderDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeOrderDrawer);
  if (orderDrawer) {
    orderDrawer.addEventListener("click", (event) => {
      if (event.target === orderDrawer) closeOrderDrawer();
    });
  }

  if (drawerItems) {
    drawerItems.addEventListener("click", (event) => {
      const incBtn = event.target.closest("[data-qty-inc]");
      if (incBtn) {
        updateOrderQty(incBtn.dataset.qtyInc, 1);
        return;
      }
      const decBtn = event.target.closest("[data-qty-dec]");
      if (decBtn) {
        updateOrderQty(decBtn.dataset.qtyDec, -1);
        return;
      }
      const removeBtn = event.target.closest("[data-remove-id]");
      if (removeBtn) {
        removeOrderItem(removeBtn.dataset.removeId);
      }
    });
  }

  if (sendTelegramOrderBtn) {
    sendTelegramOrderBtn.addEventListener("click", () => {
      if (orderList.length === 0) return;
      const url = buildTelegramUrl(getOrderSummaryText());
      window.open(url, "_blank", "noopener,noreferrer");
      showToast(`កំពុងបើក Telegram @${cleanTelegramUsername(SITE.telegramUsername)} ជាមួយបញ្ជីបញ្ជាទិញ...`);
    });
  }

  if (sendFacebookOrderBtn) {
    sendFacebookOrderBtn.addEventListener("click", () => {
      if (orderList.length === 0) return;
      openFacebookWithCopy(getOrderSummaryText());
    });
  }

  if (copyOrderBtn) {
    copyOrderBtn.addEventListener("click", async () => {
      if (orderList.length === 0) return;
      const text = getOrderSummaryText();
      try {
        await navigator.clipboard.writeText(text);
        showToast("បានចម្លងបញ្ជីបញ្ជាទិញរួចរាល់!");
      } catch {
        showToast("មិនអាចចម្លងស្វ័យប្រវត្តិបានទេ សូមប្រើប៊ូតុង Telegram ឬ Facebook");
      }
    });
  }

  function openInstallModal() {
    if (!installModal) return;
    if (triggerNativeInstallBtn) {
      triggerNativeInstallBtn.classList.toggle("hidden", !deferredInstallPrompt);
    }
    installModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeInstallModal() {
    if (!installModal) return;
    installModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  async function runNativeInstall() {
    if (!deferredInstallPrompt) {
      openInstallModal();
      return;
    }
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (triggerNativeInstallBtn) triggerNativeInstallBtn.classList.add("hidden");
    closeInstallModal();
    if (choice && choice.outcome === "accepted") {
      showToast("កំពុងដំឡើង App agrotechvita លើឧបករណ៍របស់អ្នក!");
    }
  }

  const isStandaloneApp =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandaloneApp && installAppBtn) {
    installAppBtn.classList.add("hidden");
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (installAppBtn) installAppBtn.classList.remove("hidden");
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (installAppBtn) installAppBtn.classList.add("hidden");
    closeInstallModal();
    showToast("បានដំឡើង App agrotechvita ដោយជោគជ័យ!");
  });

  if (installAppBtn) {
    installAppBtn.addEventListener("click", () => {
      if (deferredInstallPrompt) {
        runNativeInstall();
      } else {
        openInstallModal();
      }
    });
  }

  if (triggerNativeInstallBtn) {
    triggerNativeInstallBtn.addEventListener("click", runNativeInstall);
  }

  if (closeInstallModalBtn) {
    closeInstallModalBtn.addEventListener("click", closeInstallModal);
  }

  if (installModal) {
    installModal.addEventListener("click", (event) => {
      if (event.target === installModal) closeInstallModal();
    });
  }

  appTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      appTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });

  function updateOnlineStatus() {
    if (!offlineBanner) return;
    offlineBanner.classList.toggle("hidden", navigator.onLine);
  }

  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);
  updateOnlineStatus();

  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" || location.hostname === "127.0.0.1" || location.hostname === "localhost")
  ) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Ignore registration errors in restricted contexts
      });
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (productModal && !productModal.classList.contains("hidden")) closeProductModal();
      if (orderDrawer && !orderDrawer.classList.contains("hidden")) closeOrderDrawer();
      if (installModal && !installModal.classList.contains("hidden")) closeInstallModal();
    }
  });

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Initial synchronous render with bundled defaults, then hydrate with live JSON / admin draft
  orderList = loadOrderList();
  applySiteInfo();
  renderCategoryTabs();
  renderProducts();
  renderOrderDrawer();
  loadDynamicSiteData();
})();
