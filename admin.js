(() => {
  const DRAFT_KEY = "agrotechvita_admin_draft";
  const GH_CONFIG_KEY = "agrotechvita_gh_config";
  const GH_TOKEN_KEY = "agrotechvita_gh_token";

  const CATEGORY_LABELS = {
    insecticide: "ថ្នាំសម្លាប់សត្វល្អិត",
    herbicide: "ថ្នាំកំចាត់ស្មៅ",
    fungicide: "ថ្នាំការពារជំងឺផ្សិត",
    fertilizer: "ជីបំប៉នស្លឹក",
  };

  let state = {
    site: {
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
    },
    products: [],
  };

  let hasUnsavedDraft = false;
  let searchFilter = "";
  let pendingUploadDataUrl = null;
  let pendingUploadExt = "jpg";

  // DOM
  const statusDot = document.getElementById("statusDot");
  const statusText = document.getElementById("statusText");
  const ghStatePill = document.getElementById("ghStatePill");
  const statTotalProducts = document.getElementById("statTotalProducts");
  const statInsecticide = document.getElementById("statInsecticide");
  const statHerbicide = document.getElementById("statHerbicide");
  const statOther = document.getElementById("statOther");

  const tabButtons = document.querySelectorAll(".admin-tab-btn");
  const panels = document.querySelectorAll(".admin-panel");

  const adminProductSearch = document.getElementById("adminProductSearch");
  const adminProductList = document.getElementById("adminProductList");
  const addProductBtn = document.getElementById("addProductBtn");

  const productEditorModal = document.getElementById("productEditorModal");
  const closeEditorModalBtn = document.getElementById("closeEditorModalBtn");
  const cancelEditorBtn = document.getElementById("cancelEditorBtn");
  const editorModalTitle = document.getElementById("editorModalTitle");
  const productEditorForm = document.getElementById("productEditorForm");
  const editProductIndex = document.getElementById("editProductIndex");
  const editorImgPreview = document.getElementById("editorImgPreview");
  const editImageFile = document.getElementById("editImageFile");
  const editImagePath = document.getElementById("editImagePath");
  const editImageNote = document.getElementById("editImageNote");
  const saveAndPublishProductBtn = document.getElementById("saveAndPublishProductBtn");

  const siteInfoForm = document.getElementById("siteInfoForm");
  const saveAndPublishSiteBtn = document.getElementById("saveAndPublishSiteBtn");
  const topPublishBtn = document.getElementById("topPublishBtn");
  const publishNowBtn = document.getElementById("publishNowBtn");
  const mobilePublishBar = document.getElementById("mobilePublishBar");
  const mobilePublishBtn = document.getElementById("mobilePublishBtn");
  const saveGhConfigBtn = document.getElementById("saveGhConfigBtn");
  const clearGhTokenBtn = document.getElementById("clearGhTokenBtn");
  const toggleTokenBtn = document.getElementById("toggleTokenBtn");
  const publishLog = document.getElementById("publishLog");

  const ghOwnerInput = document.getElementById("ghOwner");
  const ghRepoInput = document.getElementById("ghRepo");
  const ghBranchInput = document.getElementById("ghBranch");
  const ghTokenInput = document.getElementById("ghToken");

  const exportJsonBtn = document.getElementById("exportJsonBtn");
  const importJsonInput = document.getElementById("importJsonInput");
  const resetDraftBtn = document.getElementById("resetDraftBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
  }

  function escapeHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(text) {
    const ascii = String(text || "product")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return ascii || `product-${Date.now()}`;
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function saveDraft() {
    hasUnsavedDraft = true;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch {
      showToast("ទំហំទិន្នន័យធំ — សូមចុច «ផ្សាយផ្ទាល់» ដើម្បីរក្សាទុកឡើង GitHub ភ្លាម");
    }
    updateStatusUI();
  }

  function updateStatusUI() {
    const hasToken = Boolean(getGhToken());
    if (hasToken) {
      ghStatePill.textContent = "ភ្ជាប់ GitHub រួចរាល់ ✓";
      ghStatePill.classList.add("connected");
    } else {
      ghStatePill.textContent = "មិនទាន់ភ្ជាប់ GitHub";
      ghStatePill.classList.remove("connected");
    }

    if (saveAndPublishProductBtn) {
      saveAndPublishProductBtn.classList.toggle("hidden", !hasToken);
    }
    if (saveAndPublishSiteBtn) {
      saveAndPublishSiteBtn.classList.toggle("hidden", !hasToken);
    }

    if (hasUnsavedDraft) {
      statusDot.classList.add("draft");
      statusText.textContent = "មានការកែប្រែថ្មី — ចុច «ផ្សាយផ្ទាល់» ដើម្បី Update គេហទំព័រផ្លូវការ";
      if (mobilePublishBar) mobilePublishBar.classList.remove("hidden");
    } else {
      statusDot.classList.remove("draft");
      statusText.textContent = "ទិន្នន័យផ្គូផ្គងជាមួយគេហទំព័រផ្លូវការរួចរាល់";
      if (mobilePublishBar) mobilePublishBar.classList.add("hidden");
    }
  }

  function updateStats() {
    const total = state.products.length;
    const ins = state.products.filter((p) => p.category === "insecticide").length;
    const herb = state.products.filter((p) => p.category === "herbicide").length;
    const other = total - ins - herb;
    statTotalProducts.textContent = String(total);
    statInsecticide.textContent = String(ins);
    statHerbicide.textContent = String(herb);
    statOther.textContent = String(other);
  }

  function renderProductList() {
    updateStats();
    const q = searchFilter.trim().toLowerCase();
    const filtered = state.products
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (!q) return true;
        return [item.name, item.brand, item.ingredient, item.summary, CATEGORY_LABELS[item.category]]
          .join(" ")
          .toLowerCase()
          .includes(q);
      });

    if (filtered.length === 0) {
      adminProductList.innerHTML = `<div class="empty-state"><p>មិនមានផលិតផលត្រូវនឹងការស្វែងរកទេ។</p></div>`;
      return;
    }

    adminProductList.innerHTML = filtered
      .map(({ item, idx }) => {
        const priceLabel =
          typeof item.price === "number" && item.price > 0
            ? `${item.price.toLocaleString("en-US")} ៛`
            : "ទាក់ទងសួរតម្លៃ";
        return `
          <article class="admin-product-row">
            <div class="admin-order-num">#${idx + 1}</div>
            <div class="admin-prod-thumb">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
            </div>
            <div class="admin-prod-info">
              <h4>#${idx + 1} ${escapeHtml(item.name)}</h4>
              <div class="admin-prod-meta">
                <span class="admin-prod-badge">${escapeHtml(CATEGORY_LABELS[item.category] || item.category)}</span>
                ${item.brand ? `<span>${escapeHtml(item.brand)}</span>` : ""}
                <span><strong>${priceLabel}</strong>${item.unit ? ` / ${escapeHtml(item.unit)}` : ""}</span>
              </div>
            </div>
            <div class="admin-row-actions">
              <button type="button" class="icon-square-btn" data-move-up="${idx}" title="រំកិលឡើងលើ" aria-label="រំកិលឡើងលើ" ${idx === 0 ? "disabled" : ""}>↑</button>
              <button type="button" class="icon-square-btn" data-move-down="${idx}" title="រំកិលចុះក្រោម" aria-label="រំកិលចុះក្រោម" ${idx === state.products.length - 1 ? "disabled" : ""}>↓</button>
              <button type="button" class="btn btn-secondary btn-sm" data-edit-idx="${idx}">កែសម្រួល</button>
              <button type="button" class="btn btn-danger-outline btn-sm" data-delete-idx="${idx}">លុប</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function populateSiteForm() {
    document.getElementById("siteHeroPill").value = state.site.heroPill || "";
    document.getElementById("siteHeroTitle").value = state.site.heroTitle || "";
    document.getElementById("siteHeroDesc").value = state.site.heroDesc || "";
    document.getElementById("siteAboutYears").value = state.site.aboutYears || "";
    document.getElementById("siteAboutTitle").value = state.site.aboutTitle || "";
    document.getElementById("siteAboutDesc").value = state.site.aboutDesc || "";
    document.getElementById("siteTelegram").value = state.site.telegramUsername || "";
    document.getElementById("sitePhone").value = state.site.phone || "";
    document.getElementById("siteFacebook").value = state.site.facebookUrl || "";
    document.getElementById("siteLocation").value = state.site.location || "";
    document.getElementById("siteWorkingHours").value = state.site.workingHours || "";
  }

  function openProductEditor(index = -1) {
    pendingUploadDataUrl = null;
    pendingUploadExt = "jpg";
    editImageFile.value = "";
    editProductIndex.value = String(index);

    if (index >= 0 && state.products[index]) {
      const p = state.products[index];
      editorModalTitle.textContent = `កែផលិតផល៖ ${p.name}`;
      editorImgPreview.src = p.image || "assets/products/bull-star-25ec.png";
      editImagePath.value = p.image && !p.image.startsWith("data:") ? p.image : "";
      editImageNote.textContent =
        p.image && p.image.startsWith("data:")
          ? "បានជ្រើសរូបភាពថ្មីរួចរាល់ (នឹង Upload ពេលផ្សាយផ្ទាល់)"
          : "ចុចប៊ូតុងខាងលើដើម្បីប្តូររូបភាពពីទូរស័ព្ទ";
      document.getElementById("editName").value = p.name || "";
      document.getElementById("editCategory").value = p.category || "insecticide";
      document.getElementById("editBrand").value = p.brand || "";
      document.getElementById("editIngredient").value = p.ingredient || "";
      document.getElementById("editUnit").value = p.unit || "";
      document.getElementById("editPrice").value = typeof p.price === "number" && p.price > 0 ? p.price : "";
      document.getElementById("editRegistration").value = p.registration || "";
      document.getElementById("editVideoUrl").value = p.videoUrl || "";
      document.getElementById("editSummary").value = p.summary || "";
      document.getElementById("editCrops").value = p.crops || "";
      document.getElementById("editTargets").value = p.targets || "";
      document.getElementById("editDosage").value = p.dosage || "";
      document.getElementById("editSafety").value = p.safety || "";
    } else {
      editorModalTitle.textContent = "បន្ថែមផលិតផលថ្មី";
      productEditorForm.reset();
      editorImgPreview.src = "assets/icons/icon-192.png";
      editImagePath.value = "";
      editImageNote.textContent = "ជ្រើសរូប ឬថតរូបផលិតផលពីទូរស័ព្ទ (បង្រួមស្វ័យប្រវត្តិ)";
      document.getElementById("editUnit").value = "ដប";
      document.getElementById("editSafety").value =
        "អនុញ្ញាតដោយក្រសួងកសិកម្ម។ សូមរក្សាទុកដាក់ឱ្យផុតពីដៃក្មេង និងពាក់ឧបករណ៍ការពារពេលប្រើប្រាស់។";
    }

    updateStatusUI();
    productEditorModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    const scrollBox = productEditorModal.querySelector(".editor-modal-scroll");
    if (scrollBox) scrollBox.scrollTop = 0;
  }

  function closeProductEditor() {
    productEditorModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function canvasHasTransparency(ctx, w, h) {
    try {
      const step = Math.max(1, Math.floor(Math.min(w, h) / 40));
      const data = ctx.getImageData(0, 0, w, h).data;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const alpha = data[(y * w + x) * 4 + 3];
          if (alpha < 245) return true;
        }
      }
    } catch {
      return false;
    }
    return false;
  }

  function resizeImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("មិនអាចអានឯកសាររូបភាពបានទេ"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("ឯកសារមិនមែនជារូបភាពត្រឹមត្រូវទេ"));
        img.onload = () => {
          // Optimize for mobile storage & fast loading
          const maxDim = 760;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);

          // Keep PNG only when image genuinely has transparency; use compact JPEG for opaque camera photos
          const hasAlpha = canvasHasTransparency(ctx, w, h);
          let dataUrl;
          let ext;
          if (hasAlpha) {
            dataUrl = canvas.toDataURL("image/png");
            ext = "png";
          } else {
            // Paint crisp white behind opaque photos before JPEG encoding
            const jpgCanvas = document.createElement("canvas");
            jpgCanvas.width = w;
            jpgCanvas.height = h;
            const jctx = jpgCanvas.getContext("2d");
            jctx.fillStyle = "#ffffff";
            jctx.fillRect(0, 0, w, h);
            jctx.drawImage(canvas, 0, 0);
            dataUrl = jpgCanvas.toDataURL("image/jpeg", 0.82);
            ext = "jpg";
          }

          const approxKb = Math.round((dataUrl.length * 0.75) / 1024);
          resolve({ dataUrl, ext, width: w, height: h, approxKb });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function saveProductFromForm() {
    const idx = Number(editProductIndex.value);
    const name = document.getElementById("editName").value.trim();
    const summary = document.getElementById("editSummary").value.trim();
    if (!name || !summary) {
      showToast("សូមបំពេញឈ្មោះផលិតផល និងការពិពណ៌នាសង្ខេប");
      return false;
    }

    const rawPrice = document.getElementById("editPrice").value.trim();
    const parsedPrice = rawPrice ? Number(rawPrice) : null;
    const existingImage =
      idx >= 0 && state.products[idx] ? state.products[idx].image : "assets/icons/icon-192.png";
    const imageVal = pendingUploadDataUrl || editImagePath.value.trim() || existingImage;

    const record = {
      id:
        idx >= 0 && state.products[idx]
          ? state.products[idx].id
          : `${slugify(name)}-${Date.now().toString(36)}`,
      name,
      category: document.getElementById("editCategory").value,
      brand: document.getElementById("editBrand").value.trim(),
      ingredient: document.getElementById("editIngredient").value.trim(),
      unit: document.getElementById("editUnit").value.trim() || "ដប",
      registration: document.getElementById("editRegistration").value.trim(),
      price: parsedPrice && !Number.isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : null,
      image: imageVal,
      videoUrl: document.getElementById("editVideoUrl").value.trim(),
      summary,
      crops: document.getElementById("editCrops").value.trim(),
      targets: document.getElementById("editTargets").value.trim(),
      dosage: document.getElementById("editDosage").value.trim(),
      safety: document.getElementById("editSafety").value.trim(),
    };

    if (idx >= 0) {
      state.products[idx] = record;
      showToast(`បានកែសម្រួល «${record.name}»`);
    } else {
      state.products.unshift(record);
      showToast(`បានបន្ថែម «${record.name}» នៅក្រឡោនទី ១`);
    }

    saveDraft();
    renderProductList();
    closeProductEditor();
    return true;
  }

  function saveSiteInfoFromForm() {
    state.site = {
      ...state.site,
      heroPill: document.getElementById("siteHeroPill").value.trim(),
      heroTitle: document.getElementById("siteHeroTitle").value.trim(),
      heroDesc: document.getElementById("siteHeroDesc").value.trim(),
      aboutYears: document.getElementById("siteAboutYears").value.trim(),
      aboutTitle: document.getElementById("siteAboutTitle").value.trim(),
      aboutDesc: document.getElementById("siteAboutDesc").value.trim(),
      telegramUsername: document.getElementById("siteTelegram").value.trim().replace(/^@+/, ""),
      phone: document.getElementById("sitePhone").value.trim(),
      facebookUrl: document.getElementById("siteFacebook").value.trim(),
      location: document.getElementById("siteLocation").value.trim(),
      workingHours: document.getElementById("siteWorkingHours").value.trim(),
    };
    saveDraft();
    showToast("បានរក្សាទុកព័ត៌មានគេហទំព័ររួចរាល់");
  }

  // GitHub Config & Publish
  function getGhConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(GH_CONFIG_KEY) || "{}");
      return {
        owner: saved.owner || "Bunveasna",
        repo: saved.repo || "agrotechvita",
        branch: saved.branch || "main",
      };
    } catch {
      return { owner: "Bunveasna", repo: "agrotechvita", branch: "main" };
    }
  }

  function getGhToken() {
    try {
      return localStorage.getItem(GH_TOKEN_KEY) || "";
    } catch {
      return "";
    }
  }

  function loadGhInputs() {
    const cfg = getGhConfig();
    ghOwnerInput.value = cfg.owner;
    ghRepoInput.value = cfg.repo;
    ghBranchInput.value = cfg.branch;
    ghTokenInput.value = getGhToken();
    updateStatusUI();
  }

  function setPublishLog(msg, kind = "") {
    publishLog.textContent = msg;
    publishLog.className = `publish-log ${kind}`;
  }

  async function githubApi(path, method = "GET", body = null) {
    const token = getGhToken();
    if (!token) throw new Error("សូមបញ្ចូល GitHub Personal Access Token ជាមុនសិន");
    const res = await fetch(`https://api.github.com${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.message || `GitHub API error (${res.status})`);
    }
    return json;
  }

  async function getFileShaIfExists(owner, repo, branch, filePath) {
    try {
      const data = await githubApi(
        `/repos/${owner}/${repo}/contents/${filePath}?ref=${encodeURIComponent(branch)}`
      );
      return data.sha || null;
    } catch {
      return null;
    }
  }

  async function putGitHubFile(owner, repo, branch, filePath, base64Content, commitMessage) {
    const sha = await getFileShaIfExists(owner, repo, branch, filePath);
    const payload = {
      message: commitMessage,
      content: base64Content,
      branch,
      ...(sha ? { sha } : {}),
    };
    return githubApi(`/repos/${owner}/${repo}/contents/${filePath}`, "PUT", payload);
  }

  async function publishToGitHub() {
    const token = getGhToken();
    if (!token) {
      switchTab("publishPanel");
      setPublishLog(
        "សូម Paste GitHub Token លើឧបករណ៍នេះជាមុនសិន រួចចុច «រក្សាទុក & សាកល្បងភ្ជាប់» ដើម្បីផ្សាយផ្ទាល់។",
        "error"
      );
      showToast("សូមភ្ជាប់ GitHub Token លើទូរស័ព្ទនេះម្តងសិន");
      ghTokenInput.focus();
      return;
    }

    const owner = ghOwnerInput.value.trim() || "Bunveasna";
    const repo = ghRepoInput.value.trim() || "agrotechvita";
    const branch = ghBranchInput.value.trim() || "main";

    topPublishBtn.disabled = true;
    publishNowBtn.disabled = true;
    if (mobilePublishBtn) mobilePublishBtn.disabled = true;
    switchTab("publishPanel");
    setPublishLog("កំពុងផ្សាយផ្ទាល់ទិន្នន័យ និងរូបភាពថ្មីទៅ GitHub...", "");

    try {
      for (let i = 0; i < state.products.length; i++) {
        const prod = state.products[i];
        if (prod.image && prod.image.startsWith("data:image/")) {
          const match = prod.image.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/);
          if (!match) continue;
          const ext = match[1] === "jpeg" ? "jpg" : match[1];
          const base64Body = match[2];
          const filename = `${slugify(prod.id || prod.name)}-${Date.now()}.${ext}`;
          const repoImgPath = `assets/products/${filename}`;
          setPublishLog(`កំពុង Upload រូបភាព៖ ${prod.name}...`, "");
          await putGitHubFile(owner, repo, branch, repoImgPath, base64Body, `Upload product image: ${filename}`);
          prod.image = repoImgPath;
        }
      }

      setPublishLog("កំពុងរក្សាទុក data/site-data.json ទៅលើ GitHub...", "");
      const jsonText = JSON.stringify(state, null, 2) + "\n";
      await putGitHubFile(
        owner,
        repo,
        branch,
        "data/site-data.json",
        utf8ToBase64(jsonText),
        "Update agrotechvita products and site info via Admin Panel"
      );

      hasUnsavedDraft = false;
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        // ignore
      }
      renderProductList();
      updateStatusUI();

      const liveUrl = `https://${owner.toLowerCase()}.github.io/${repo}/`;
      setPublishLog(
        `ជោគជ័យ! បានផ្សាយផ្ទាល់រួចរាល់ — គេហទំព័រ ${liveUrl} នឹង Update ក្នុងរយៈពេល ៣០–៦០ វិនាទី។`,
        "success"
      );
      showToast("ផ្សាយផ្ទាល់ទៅគេហទំព័រផ្លូវការដោយជោគជ័យ!");
    } catch (err) {
      setPublishLog(`បរាជ័យក្នុងការផ្សាយផ្ទាល់៖ ${err.message}`, "error");
      showToast("ផ្សាយផ្ទាល់មិនបានសម្រេច សូមពិនិត្យ GitHub Token");
    } finally {
      topPublishBtn.disabled = false;
      publishNowBtn.disabled = false;
      if (mobilePublishBtn) mobilePublishBtn.disabled = false;
    }
  }

  function switchTab(panelId) {
    tabButtons.forEach((btn) => {
      const active = btn.dataset.panel === panelId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    panels.forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== panelId);
    });
  }

  // Events
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.panel));
  });

  if (ghStatePill) {
    ghStatePill.addEventListener("click", () => switchTab("publishPanel"));
  }

  adminProductSearch.addEventListener("input", (e) => {
    searchFilter = e.target.value;
    renderProductList();
  });

  addProductBtn.addEventListener("click", () => openProductEditor(-1));
  closeEditorModalBtn.addEventListener("click", closeProductEditor);
  cancelEditorBtn.addEventListener("click", closeProductEditor);
  productEditorModal.addEventListener("click", (e) => {
    if (e.target === productEditorModal) closeProductEditor();
  });

  adminProductList.addEventListener("click", (e) => {
    const upBtn = e.target.closest("[data-move-up]");
    if (upBtn) {
      const idx = Number(upBtn.dataset.moveUp);
      if (idx > 0) {
        [state.products[idx - 1], state.products[idx]] = [state.products[idx], state.products[idx - 1]];
        saveDraft();
        renderProductList();
        showToast("បានរំកិលលំដាប់ឡើងលើ");
      }
      return;
    }

    const downBtn = e.target.closest("[data-move-down]");
    if (downBtn) {
      const idx = Number(downBtn.dataset.moveDown);
      if (idx < state.products.length - 1) {
        [state.products[idx + 1], state.products[idx]] = [state.products[idx], state.products[idx + 1]];
        saveDraft();
        renderProductList();
        showToast("បានរំកិលលំដាប់ចុះក្រោម");
      }
      return;
    }

    const editBtn = e.target.closest("[data-edit-idx]");
    if (editBtn) {
      openProductEditor(Number(editBtn.dataset.editIdx));
      return;
    }

    const delBtn = e.target.closest("[data-delete-idx]");
    if (delBtn) {
      const idx = Number(delBtn.dataset.deleteIdx);
      const target = state.products[idx];
      if (!target) return;
      if (window.confirm(`តើអ្នកពិតជាចង់លុបផលិតផល «${target.name}» មែនទេ?`)) {
        state.products.splice(idx, 1);
        saveDraft();
        renderProductList();
        showToast(`បានលុប «${target.name}»`);
      }
    }
  });

  editImageFile.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      editImageNote.textContent = "កំពុងរៀបចំ និងបង្រួមរូបភាព...";
      const result = await resizeImageFile(file);
      pendingUploadDataUrl = result.dataUrl;
      pendingUploadExt = result.ext;
      editorImgPreview.src = result.dataUrl;
      editImageNote.textContent = `រួចរាល់ (${result.width}×${result.height}px • ~${result.approxKb} KB)`;
    } catch (err) {
      editImageNote.textContent = err.message;
      showToast(err.message);
    }
  });

  editImagePath.addEventListener("input", () => {
    const val = editImagePath.value.trim();
    if (val) {
      pendingUploadDataUrl = null;
      editorImgPreview.src = val;
    }
  });

  productEditorForm.addEventListener("submit", (e) => {
    e.preventDefault();
    saveProductFromForm();
  });

  if (saveAndPublishProductBtn) {
    saveAndPublishProductBtn.addEventListener("click", () => {
      if (saveProductFromForm()) {
        publishToGitHub();
      }
    });
  }

  siteInfoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    saveSiteInfoFromForm();
  });

  if (saveAndPublishSiteBtn) {
    saveAndPublishSiteBtn.addEventListener("click", () => {
      saveSiteInfoFromForm();
      publishToGitHub();
    });
  }

  if (toggleTokenBtn) {
    toggleTokenBtn.addEventListener("click", () => {
      const isPassword = ghTokenInput.type === "password";
      ghTokenInput.type = isPassword ? "text" : "password";
      toggleTokenBtn.textContent = isPassword ? "លាក់" : "បង្ហាញ";
    });
  }

  saveGhConfigBtn.addEventListener("click", async () => {
    const owner = ghOwnerInput.value.trim() || "Bunveasna";
    const repo = ghRepoInput.value.trim() || "agrotechvita";
    const branch = ghBranchInput.value.trim() || "main";
    const token = ghTokenInput.value.trim();

    localStorage.setItem(GH_CONFIG_KEY, JSON.stringify({ owner, repo, branch }));
    if (token) {
      localStorage.setItem(GH_TOKEN_KEY, token);
    }
    updateStatusUI();

    if (!token) {
      setPublishLog("សូមបញ្ចូល GitHub Token ដើម្បីសាកល្បងភ្ជាប់។", "error");
      return;
    }

    setPublishLog("កំពុងពិនិត្យការភ្ជាប់ទៅ GitHub Repository...", "");
    try {
      const repoInfo = await githubApi(`/repos/${owner}/${repo}`);
      const canPush = repoInfo.permissions ? repoInfo.permissions.push : true;
      setPublishLog(
        canPush
          ? `ភ្ជាប់ទៅ ${repoInfo.full_name} បានជោគជ័យ! ឥឡូវអ្នកអាចកែ និងផ្សាយផ្ទាល់ពីទូរស័ព្ទនេះបានភ្លាម។`
          : `ភ្ជាប់បាន ប៉ុន្តែ Token នេះគ្មានសិទ្ធិ Write លើ ${repoInfo.full_name} ទេ — សូមបើក Contents: Read and write។`,
        canPush ? "success" : "error"
      );
      showToast("ភ្ជាប់ GitHub បានជោគជ័យ!");
    } catch (err) {
      setPublishLog(`ភ្ជាប់មិនបានសម្រេច៖ ${err.message}`, "error");
    }
  });

  clearGhTokenBtn.addEventListener("click", () => {
    localStorage.removeItem(GH_TOKEN_KEY);
    ghTokenInput.value = "";
    updateStatusUI();
    setPublishLog("បានលុប GitHub Token ចេញពីឧបករណ៍នេះរួចរាល់។", "");
    showToast("បានលុប GitHub Token");
  });

  topPublishBtn.addEventListener("click", publishToGitHub);
  publishNowBtn.addEventListener("click", publishToGitHub);
  if (mobilePublishBtn) mobilePublishBtn.addEventListener("click", publishToGitHub);

  exportJsonBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "site-data.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("បានទាញយកឯកសារ site-data.json");
  });

  importJsonInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || !Array.isArray(parsed.products)) {
          throw new Error("ទម្រង់ JSON មិនត្រឹមត្រូវទេ");
        }
        state = {
          site: { ...state.site, ...(parsed.site || {}) },
          products: parsed.products,
        };
        saveDraft();
        populateSiteForm();
        renderProductList();
        showToast("បាននាំចូលទិន្នន័យដោយជោគជ័យ!");
      } catch (err) {
        showToast(`នាំចូលមិនបានសម្រេច៖ ${err.message}`);
      }
    };
    reader.readAsText(file);
    importJsonInput.value = "";
  });

  resetDraftBtn.addEventListener("click", async () => {
    if (!window.confirm("តើអ្នកចង់លុបការកែសាកល្បងក្នុងឧបករណ៍នេះ ហើយផ្ទុកទិន្នន័យផ្លូវការឡើងវិញទេ?")) return;
    localStorage.removeItem(DRAFT_KEY);
    hasUnsavedDraft = false;
    await initData();
    showToast("បានត្រឡប់ទៅទិន្នន័យផ្លូវការវិញរួចរាល់");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !productEditorModal.classList.contains("hidden")) {
      closeProductEditor();
    }
  });

  async function initData() {
    try {
      const res = await fetch(`./data/site-data.json?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.site) state.site = { ...state.site, ...json.site };
        if (Array.isArray(json.products)) state.products = json.products;
      }
    } catch {
      // ignore
    }

    try {
      const draftRaw = localStorage.getItem(DRAFT_KEY);
      if (draftRaw) {
        const draft = JSON.parse(draftRaw);
        if (draft && Array.isArray(draft.products)) {
          state = {
            site: { ...state.site, ...(draft.site || {}) },
            products: draft.products,
          };
          hasUnsavedDraft = true;
        }
      }
    } catch {
      // ignore
    }

    loadGhInputs();
    populateSiteForm();
    renderProductList();
    updateStatusUI();
  }

  initData();
})();
