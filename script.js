(() => {
  const TELEGRAM_USERNAME = "BUNVEASNA168";
  const FACEBOOK_PAGE_URL = "https://www.facebook.com/profile.php?id=100063744175092";

  function buildTelegramUrl(message) {
    return `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(message)}`;
  }

  async function openFacebookWithCopy(message) {
    try {
      await navigator.clipboard.writeText(message);
      showToast("បានចម្លងព័ត៌មានបញ្ជាទិញ! សូម Paste ផ្ញើក្នុងឆាត Facebook Page");
    } catch {
      showToast("កំពុងបើក Facebook Page ដើម្បីបញ្ជាទិញ...");
    }
    window.open(FACEBOOK_PAGE_URL, "_blank", "noopener,noreferrer");
  }

  const CATEGORY_LABELS = {
    insecticide: "ថ្នាំសម្លាប់សត្វល្អិត",
    fungicide: "ថ្នាំការពារជំងឺផ្សិត",
    herbicide: "ថ្នាំកំចាត់ស្មៅ",
    fertilizer: "ជីបំប៉នស្លឹក",
  };

  const PRODUCTS = [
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
      summary: "ថ្នាំឃុំគ្រាប់ស្មៅចង្រៃក្នុងចម្ការបន្លែ និងស្រែ ជ្រាបចូលដីបានល្អ ការពារស្មៅបានយូររហូតដល់ ១ ខែ ប្រើបានទាំងដីស្ងួត និងដីមានសំណើម។",
      crops: "ចម្ការបន្លែ, ដំណាំស្រូវ និងដំណាំចម្ការសមស្រប",
      targets: "ឃុំគ្រាប់ស្មៅចង្រៃមុនដុះ (ស្មៅស្លឹកវែង និងស្មៅស្លឹកធំ)",
      dosage: "ត្រូវអានស្លាកសញ្ញាមុននឹងប្រើប្រាស់ ឬពិគ្រោះជាមួយអ្នកបច្ចេកទេស agrotechvita តាមប្រភេទដំណាំ។",
      safety: "អនុញ្ញាតដោយក្រសួងកសិកម្ម។ ត្រូវចាក់សោរ និងរក្សាទុកឱ្យផុតពីដៃក្មេង ព្រមទាំងពាក់ឧបករណ៍ការពារពេលប្រើប្រាស់។",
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
      summary: "ថ្នាំកម្ចាត់សត្វល្អិតជំនាន់ថ្មីពី Bayer (Group 28) មានប្រសិទ្ធភាពខ្ពស់ក្នុងការកម្ចាត់ដង្កូវហ្វូង ដង្កូវមូរស្លឹក ដង្កូវស៊ីរូងដើម និងដង្កូវស៊ីផ្លែ។",
      crops: "ស្រូវ, ពោត, បន្លែ និងដំណាំហូបផ្លែ",
      targets: "ដង្កូវហ្វូង, ដង្កូវមូរស្លឹក, ដង្កូវស៊ីរូងដើម, ដង្កូវស៊ីផ្លែ",
      dosage: "ក្រឡុកឱ្យសព្វមុនប្រើ។ សូមអនុវត្តតាមកម្រិតណែនាំលើស្លាកដប ឬទាក់ទងអ្នកបច្ចេកទេស agrotechvita តាមប្រភេទដំណាំ។",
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
      summary: "ថ្នាំកម្ចាត់សត្វល្អិតប្រសិទ្ធភាពយូរអង្វែងពី FMC (Rynaxypyr®) ជំនាញកម្ចាត់ដង្កូវមូរស្លឹក ដង្កូវស៊ីរូងដើម និងដង្កូវហ្វូង។",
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
      summary: "ថ្នាំកម្ចាត់សត្វល្អិតផលិតផលជប៉ុន (Mitsui Chemicals Agro) កម្ចាត់មមាចត្នោត មមាចខៀវ ស្រឹង ទ្រីប រុយស និងមមាចផ្កាស្វាយ។",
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
      summary: "ថ្នាំកម្ចាត់ស្មៅជ្រើសរើសប្រភេទស្លឹកធំ មានប្រសិទ្ធភាពខ្ពស់សម្រាប់ដំណាំសណ្តែកសៀង សណ្តែកបាយ និងដំណាំសណ្តែកផ្សេងៗ។",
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
      summary: "ថ្នាំកម្ចាត់ស្មៅស្លឹកវែងជ្រើសរើសក្នុងចម្ការដំណាំស្លឹកធំ កម្ចាត់ស្មៅត្រាំញជ្រូក ស្មៅជើងក្រាស់ ស្មៅតុកកែ និងស្មៅបែកក្បាល។",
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
      summary: "ថ្នាំកម្ចាត់ស្មៅក្នុងស្រែប្រសិទ្ធភាពខ្ពស់ កម្ចាត់បានទាំងស្មៅបែកក្បាល កក់ភ្នែកក្តាម កក់ជ្រុង និងជន្ទល់ភ្នំ។",
      crops: "ដំណាំស្រូវ",
      targets: "ស្មៅបែកក្បាល, កក់ភ្នែកក្តាម, កក់ជ្រុង, ជន្ទល់ភ្នំ",
      dosage: "ត្រូវអានព័ត៌មាននៅក្នុងស្លាកសញ្ញាមុននឹងប្រើ ឬសួរអ្នកបច្ចេកទេស agrotechvita តាមអាយុស្រូវ។",
      safety: "អនុញ្ញាតដោយក្រសួងកសិកម្ម។ គ្រោះថ្នាក់ចំពោះមនុស្ស និងបរិស្ថាន — ទុកដាក់ឱ្យឆ្ងាយពីដៃក្មេង និងចាក់សោឱ្យបានត្រឹមត្រូវ។",
    },
  ];

  // State
  let activeCategory = "all";
  let searchQuery = "";
  let orderList = loadOrderList();

  // DOM Elements
  const productGrid = document.getElementById("productGrid");
  const productCount = document.getElementById("productCount");
  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const tabButtons = document.querySelectorAll(".tab-btn");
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

  let deferredInstallPrompt = null;

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function formatRiel(amount) {
    return `${amount.toLocaleString("en-US")} ៛`;
  }

  function formatPriceDisplay(product) {
    return typeof product.price === "number" ? formatRiel(product.price) : "ទាក់ទងសួរតម្លៃ";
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
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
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
        CATEGORY_LABELS[product.category],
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
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
          </div>
          <span class="category-badge">${CATEGORY_LABELS[item.category]}</span>
          <span class="brand-pill">${item.brand}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${item.name}</h3>
          <p class="product-ingredient">${item.ingredient}</p>
          <p class="product-summary">${item.summary}</p>
          <div class="product-price-row">
            <span class="product-price">${formatPriceDisplay(item)}</span>
            <span class="product-unit">${item.unit}</span>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-secondary" data-view-id="${item.id}">ព័ត៌មានលម្អិត</button>
            <button type="button" class="btn btn-primary" data-add-id="${item.id}">+ សួរតម្លៃ / ទិញ</button>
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

    modalBody.innerHTML = `
      <div class="modal-grid">
        <div class="modal-img-wrap">
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <div class="modal-details">
          <span class="section-eyebrow">${CATEGORY_LABELS[item.category]} • ${item.brand}</span>
          <h3 id="modalTitle">${item.name}</h3>
          <p class="product-ingredient">ធាតុសកម្ម៖ ${item.ingredient}</p>
          <div class="modal-price">${formatPriceDisplay(item)} <span class="product-unit">• ${item.unit}</span></div>
          <div class="spec-list">
            <div class="spec-item"><strong>លេខបញ្ជីកា / ស្តង់ដារ៖</strong> ${item.registration}</div>
            <div class="spec-item"><strong>ដំណាំគោលដៅ៖</strong> ${item.crops}</div>
            <div class="spec-item"><strong>ប្រសិទ្ធភាពលើ៖</strong> ${item.targets}</div>
            <div class="spec-item"><strong>ការណែនាំប្រើប្រាស់៖</strong> ${item.dosage}</div>
          </div>
          <div class="safety-note">
            ${item.safety}
          </div>
          <div class="modal-cta-group">
            <button type="button" class="btn btn-primary btn-full" id="modalAddBtn" data-id="${item.id}">
              បន្ថែមចូលបញ្ជីបញ្ជាទិញ
            </button>
            ${
              item.videoUrl
                ? `<a href="${item.videoUrl}" class="btn btn-video-hero btn-full">▶ ទស្សនាវីដេអូផលិតផលនេះ</a>`
                : ""
            }
            <a href="${buildTelegramUrl(`សួស្តី agrotechvita! ខ្ញុំចង់សួរតម្លៃ និងព័ត៌មានលម្អិតអំពីផលិតផល៖\n- ${item.name} (${item.unit})\n- ធាតុសកម្ម៖ ${item.ingredient}`)}" target="_blank" rel="noopener noreferrer" class="btn btn-telegram btn-full">
              សួរតម្លៃតាម Telegram (@${TELEGRAM_USERNAME})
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
          `សួស្តី agrotechvita! ខ្ញុំចង់សួរតម្លៃ និងបញ្ជាទិញផលិតផល៖\n- ${item.name} (${item.unit})\n- ធាតុសកម្ម៖ ${item.ingredient}`
        );
      });
    }

    productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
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
    const lines = ["សួស្តី agrotechvita! ខ្ញុំចង់សួរតម្លៃ និងបញ្ជាទិញផលិតផលដូចខាងក្រោម៖"];
    orderList.forEach((entry, idx) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return;
      if (typeof product.price === "number") {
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
    const totalCount = orderList.reduce((sum, item) => sum + item.qty, 0);
    orderBadge.textContent = String(totalCount);
    if (mobileOrderBadge) mobileOrderBadge.textContent = String(totalCount);

    if (orderList.length === 0) {
      drawerItems.innerHTML = `<div class="drawer-empty">មិនទាន់មានផលិតផលក្នុងបញ្ជីបញ្ជាទិញទេ។ សូមជ្រើសរើសផលិតផលដែលអ្នកត្រូវការ។</div>`;
      drawerTotalLabel.textContent = "ចំនួនសរុប៖";
      drawerTotal.textContent = "0 មុខ";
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
        let metaLine = `${product.unit} • ទាក់ទងសួរតម្លៃ`;
        if (typeof product.price === "number") {
          const lineTotal = product.price * entry.qty;
          totalPrice += lineTotal;
          metaLine = `${formatRiel(product.price)} / ${product.unit} • សរុប ${formatRiel(lineTotal)}`;
        } else {
          allPriced = false;
        }
        return `
          <div class="cart-item">
            <img src="${product.image}" alt="${product.name}" />
            <div>
              <div class="cart-item-title">${product.name}</div>
              <div class="cart-item-meta">${metaLine}</div>
              <div class="cart-item-controls">
                <div class="qty-control">
                  <button type="button" class="qty-btn" data-qty-dec="${product.id}" aria-label="បន្ថយចំនួន">−</button>
                  <span class="qty-val">${entry.qty}</span>
                  <button type="button" class="qty-btn" data-qty-inc="${product.id}" aria-label="បង្កើនចំនួន">+</button>
                </div>
                <button type="button" class="remove-btn" data-remove-id="${product.id}">លុបចេញ</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    if (allPriced && totalPrice > 0) {
      drawerTotalLabel.textContent = "តម្លៃប៉ាន់ស្មានសរុប៖";
      drawerTotal.textContent = formatRiel(totalPrice);
    } else {
      drawerTotalLabel.textContent = "ចំនួនសរុប៖";
      drawerTotal.textContent = `${totalCount} ឯកតា (សួរតម្លៃ)`;
    }
  }

  function openOrderDrawer() {
    orderDrawer.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeOrderDrawer() {
    orderDrawer.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function setActiveCategory(cat) {
    activeCategory = cat;
    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.category === cat;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    renderProducts();
  }

  // Event Listeners
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveCategory(btn.dataset.category);
    });
  });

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

  openOrderBtn.addEventListener("click", openOrderDrawer);
  if (mobileOrderBtn) mobileOrderBtn.addEventListener("click", openOrderDrawer);
  closeDrawerBtn.addEventListener("click", closeOrderDrawer);
  orderDrawer.addEventListener("click", (event) => {
    if (event.target === orderDrawer) closeOrderDrawer();
  });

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

  if (sendTelegramOrderBtn) {
    sendTelegramOrderBtn.addEventListener("click", () => {
      if (orderList.length === 0) return;
      const url = buildTelegramUrl(getOrderSummaryText());
      window.open(url, "_blank", "noopener,noreferrer");
      showToast(`កំពុងបើក Telegram @${TELEGRAM_USERNAME} ជាមួយបញ្ជីបញ្ជាទិញ...`);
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

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "127.0.0.1" || location.hostname === "localhost")) {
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

  // Initial render
  renderProducts();
  renderOrderDrawer();
})();
