let globalProducts=[],cart=JSON.parse(localStorage.getItem("ghma_cart")||"[]"),currentCategoryFilter="all",currentLang=localStorage.getItem("ghma_lang")||"ar",pendingWaText="",pcBuilderState={currentStep:1,selectedCpu:null,selectedGpu:null,selectedMb:null,selectedRam:null,selectedStorage:null,selectedPsu:null,selectedCase:null,selectedMouse:null,selectedHeadset:null},i18n={ar:{navHome:"الرئيسية",navProducts:"المنتجات",navBuilder:"مُجمّع البيسي 🛠️",startBuildBtn:"ابدأ تجميع البيسي ⚡",adminLoginBtn:"دخول الإدارة",heroTitle:"مرحباً بكم في Gaming Hub MA",heroSubtitle:"المتجر المتخصص الأقوى بالمغرب لتجميعات بيسي الألعاب، كروت الشاشة، المعالجات، وإكسسوارات الجيمنج الاحترافية.",heroCtaBuild:"ابدأ تجميع البيسي الخاص بك الآن | Start Build Ur PC 🛠️",heroCtaCatalog:"تصفح جميع المنتجات",builderBannerTitle:"مُجمّع البيسي التفاعلي الذكي (Custom PC Builder)",builderBannerDesc:"اختر مكونات البيسي خطوة بخطوة (CPU, GPU, RAM, PSU, Case, Peripherals). الأداة تتحقق تلقائياً من توافق القطع 100% وتحسب استهلاك الطاقة والمجموع بالدرهم (DH) مع إمكانية إرسال التجميعة للواتساب مباشرة!",catalogTitle:"كتالوج المنتجات",searchPlaceholder:"ابحث عن معالج، كارت شاشة، souris، clavier...",buyBtn:"شراء",viewBtn:"معاينة",cartTitle:"سلة المشتريات (Cart)",totalPriceLabel:"المجموع الكلي:",waOrderBtn:"إرسال الطلب عبر الواتساب (WhatsApp Order)"},fr:{navHome:"Accueil",navProducts:"Produits",navBuilder:"PC Builder 🛠️",startBuildBtn:"Configurer Votre PC ⚡",adminLoginBtn:"Connexion Admin",heroTitle:"Bienvenue chez Gaming Hub MA",heroSubtitle:"Le magasin N°1 au Maroc pour les PC Gamer sur mesure, Cartes Graphiques, Processeurs et Accessoires Gaming.",heroCtaBuild:"Commencer Votre Configuration PC | Start Build 🛠️",heroCtaCatalog:"Explorer Tous Les Produits",builderBannerTitle:"Configurateur PC Gamer Interactif (Custom PC Builder)",builderBannerDesc:"Choisissez vos composants étape par étape (CPU, GPU, RAM, Alim, Boîtier, Périphériques). L'outil vérifie la compatibilité à 100% et calcule le prix en DH avec envoi direct vers WhatsApp!",catalogTitle:"Catalogue De Produits",searchPlaceholder:"Rechercher processeur, carte graphique, souris, clavier...",buyBtn:"Acheter",viewBtn:"Aperçu",cartTitle:"Mon Panier",totalPriceLabel:"Total Global:",waOrderBtn:"Commander via WhatsApp"},en:{navHome:"Home",navProducts:"Products",navBuilder:"PC Builder 🛠️",startBuildBtn:"Start PC Build ⚡",adminLoginBtn:"Admin Login",heroTitle:"Welcome to Gaming Hub MA",heroSubtitle:"Morocco's #1 Store for Custom Gaming PCs, GPUs, CPUs, and Professional Gaming Peripherals.",heroCtaBuild:"Start Custom PC Builder | Start Build Ur PC 🛠️",heroCtaCatalog:"Browse All Products",builderBannerTitle:"Interactive Custom PC Builder",builderBannerDesc:"Choose your components step-by-step (CPU, GPU, RAM, PSU, Case, Peripherals). 100% compatibility check & live wattage calculation with 1-click WhatsApp order!",catalogTitle:"Product Catalog",searchPlaceholder:"Search CPU, GPU, mouse, keyboard...",buyBtn:"Buy Now",viewBtn:"Quick View",cartTitle:"Shopping Cart",totalPriceLabel:"Total Amount:",waOrderBtn:"Order via WhatsApp"}};function switchLanguage(e){currentLang=e,localStorage.setItem("ghma_lang",e),document.querySelectorAll(".lang-btn").forEach(e=>e.classList.remove("active")),document.getElementById("lang-btn-"+e)?.classList.add("active"),"ar"===(document.documentElement.lang=e)?(document.body.className="rtl",document.documentElement.dir="rtl"):(document.body.className="ltr",document.documentElement.dir="ltr");var e=i18n[e]||i18n.ar,t=document.getElementById("nav-home"),t=(t&&(t.innerText=e.navHome),document.getElementById("nav-products")),t=(t&&(t.innerText=e.navProducts),document.getElementById("nav-builder")),t=(t&&(t.innerText=e.navBuilder),document.querySelector("#btn-start-build span")),t=(t&&(t.innerText=e.startBuildBtn),document.querySelector(".hero-title")),t=(t&&(t.innerText=e.heroTitle),document.querySelector(".hero-subtitle")),t=(t&&(t.innerText=e.heroSubtitle),document.querySelector(".hero-cta-group .btn-primary span")),t=(t&&(t.innerText=e.heroCtaBuild),document.querySelector(".hero-cta-group .btn-outline span")),t=(t&&(t.innerText=e.heroCtaCatalog),document.getElementById("store-search"));t&&(t.placeholder=e.searchPlaceholder),applyFilters()}function getAdminAuthStatus(){return"function"==typeof isAuthAdmin&&isAuthAdmin()}function getSavedCustomerAccount(){try{var e=localStorage.getItem("ghma_customer_account");return e?JSON.parse(e):null}catch(e){return null}}function checkFirstTimeCustomer(){var e=getSavedCustomerAccount();e?updateCustomerHeaderBtn(e):setTimeout(()=>{openCustomerModal(!0)},600)}function updateCustomerHeaderBtn(e){var t=document.getElementById("cust-btn-label");t&&(e&&e.username?t.innerText="👤 "+e.username:t.innerText="حسابي")}function openCustomerModal(e=0){var t,a,r,o,i,n,l=document.getElementById("customer-account-modal");l&&(t=getSavedCustomerAccount(),a=document.getElementById("cust-username"),r=document.getElementById("cust-phone"),o=document.getElementById("cust-password"),i=document.getElementById("btn-logout-cust"),(n=document.getElementById("cust-status-msg"))&&(n.style.display="none"),t?(a&&(a.value=t.username||""),r&&(r.value=t.phone||""),o&&(o.value=t.password||""),i&&(i.style.display="block")):(a&&(a.value=""),r&&(r.value=""),o&&(o.value=""),i&&(i.style.display="none")),l.classList.add("active"))}function closeCustomerModal(){var e=document.getElementById("customer-account-modal");e&&e.classList.remove("active")}function saveCustomerAccount(e){e&&e.preventDefault();var e=document.getElementById("cust-username")?.value.trim(),t=document.getElementById("cust-phone")?.value.trim(),a=document.getElementById("cust-password")?.value.trim(),r=document.getElementById("cust-status-msg");e&&t&&a?(e={username:e,phone:t,password:a,savedAt:(new Date).toISOString()},localStorage.setItem("ghma_customer_account",JSON.stringify(e)),updateCustomerHeaderBtn(e),r&&(r.style.display="block",r.style.background="rgba(34, 197, 94, 0.15)",r.style.color="#4ade80",r.innerText="✅ تم حفظ معلومات حسابك بنجاح!"),setTimeout(()=>{closeCustomerModal()},900)):r&&(r.style.display="block",r.style.background="rgba(239, 68, 68, 0.15)",r.style.color="#f87171",r.innerText="⚠️ يرجى ملء جميع الحقول (اسم المستخدم، الهاتف، كلمة السر)")}function logoutCustomerAccount(){localStorage.removeItem("ghma_customer_account"),updateCustomerHeaderBtn(null);var e=document.getElementById("cust-username"),t=document.getElementById("cust-phone"),a=document.getElementById("cust-password"),e=(e&&(e.value=""),t&&(t.value=""),a&&(a.value=""),document.getElementById("cust-status-msg"));e&&(e.style.display="block",e.style.background="rgba(239, 68, 68, 0.15)",e.style.color="#f87171",e.innerText="تم مسح البيانات بنجاح."),setTimeout(()=>{closeCustomerModal()},800)}document.addEventListener("DOMContentLoaded",()=>{localStorage.removeItem("ghma_admin_auth"),localStorage.removeItem("ghma_admin_email"),fetchProducts(),updateCartBadge(),checkAdminSession(),checkFirstTimeCustomer(),checkAndShowNouveauArrivageOnVisit();let t=document.getElementById("dropzone");t&&(t.addEventListener("dragover",e=>{e.preventDefault(),t.classList.add("dragover")}),t.addEventListener("dragleave",()=>{t.classList.remove("dragover")}),t.addEventListener("drop",e=>{e.preventDefault(),t.classList.remove("dragover"),e.dataTransfer.files&&0<e.dataTransfer.files.length&&handleFilesSelected({target:{files:e.dataTransfer.files}})}))});let currentNouveauProductId=null;function getNouveauArrivageSettings(){try{var e=localStorage.getItem("ghma_nouveau_arrivage");if(e)return JSON.parse(e)}catch(e){}e=globalProducts&&0<globalProducts.length?globalProducts[0]:null;return{active:!0,productId:e?e.id:null,title:"🔥 NOUVEAU ARRIVAGE - وصل حديثاً للمتجر!"}}async function fetchNouveauArrivageSettings(){if(window.FirebaseDB&&"function"==typeof window.FirebaseDB.getNouveauSettings)try{var e=await window.FirebaseDB.getNouveauSettings();if(e&&e.productId)return localStorage.setItem("ghma_nouveau_arrivage",JSON.stringify(e)),e}catch(e){console.warn("Error fetching nouveau settings from Firebase:",e)}return getNouveauArrivageSettings()}async function checkAndShowNouveauArrivageOnVisit(){setTimeout(async()=>{var e=await fetchNouveauArrivageSettings();e&&!1!==e.active&&e.productId&&openNouveauArrivageModal()},1e3)}function openNouveauArrivageModal(a=!1){var r=getNouveauArrivageSettings(),o=document.getElementById("nouveau-arrivage-modal"),i=document.getElementById("nouveau-modal-body"),n=document.getElementById("nouveau-modal-title-display");if(o&&i){let t=a&&document.getElementById("nouveau-product-select")?.value||r.productId;var l=globalProducts.find(e=>e.id===t)||globalProducts[0];if(l){currentNouveauProductId=l.id;a=a?document.getElementById("nouveau-custom-title")?.value||r.title:r.title||"🔥 NOUVEAU ARRIVAGE - وصل حديثاً!",r=(n&&(n.innerHTML=`<i class="fa-solid fa-fire" style="color: #10b981;"></i> <span>${a}</span>`),l.images&&0<l.images.length?l.images[0]:"assets/logo.jpg");let e="";l.specs&&"object"==typeof l.specs&&(e=Object.entries(l.specs).slice(0,4).map(([e,t])=>`
      <span class="spec-chip">${e}: ${t}</span>
    `).join("")),i.innerHTML=`
    <div style="text-align: center; margin-bottom: 14px;">
      <span style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #fff; font-size: 0.8rem; font-weight: 800; padding: 4px 14px; border-radius: 20px; letter-spacing: 0.5px;">
        ✨ EXCLUSIVE NEW ARRIVAL
      </span>
    </div>

    <div style="background: #000; border-radius: var(--radius-md); padding: 16px; display: flex; align-items: center; justify-content: center; height: 210px; margin-bottom: 16px; border: 1px solid var(--border-color); position: relative;">
      <img src="${r}" style="max-height: 100%; max-width: 100%; object-fit: contain;">
      ${l.discount?`<span class="badge-tag badge-discount" style="position: absolute; top: 12px; left: 12px; font-size: 0.85rem; padding: 4px 10px;">-${l.discount}% OFF</span>`:""}
    </div>

    <div style="text-align: center;">
      <span class="product-category-brand" style="font-size: 0.85rem;">${l.brand||""} • ${l.category||""}</span>
      <h3 style="font-size: 1.25rem; font-weight: 900; color: var(--text-main); margin: 6px 0 10px 0;">${l.name}</h3>

      <div style="display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 12px;">
        <span style="font-size: 1.6rem; font-weight: 900; color: #10b981;">${l.price.toLocaleString()} DH</span>
        ${l.oldPrice?`<span style="font-size: 1rem; color: var(--text-dim); text-decoration: line-through;">${l.oldPrice.toLocaleString()} DH</span>`:""}
      </div>

      ${e?`<div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-bottom: 12px;">${e}</div>`:""}

      <p style="color: var(--text-muted); font-size: 0.88rem; line-height: 1.5; max-height: 60px; overflow: hidden;">${l.description||""}</p>
    </div>
  `,o.classList.add("active")}}}function closeNouveauArrivageModal(){document.getElementById("nouveau-arrivage-modal")?.classList.remove("active")}function buyNouveauArrivageProduct(){currentNouveauProductId&&(addToCart(currentNouveauProductId),closeNouveauArrivageModal())}async function fetchProducts(){if(window.FirebaseDB){window.FirebaseDB.subscribeProducts(e=>{if(Array.isArray(e)&&0<e.length){globalProducts=e;try{localStorage.setItem("ghma_products",JSON.stringify(globalProducts))}catch(e){}}applyFilters(),"function"==typeof renderAdminDashboard&&renderAdminDashboard(),"function"==typeof populateNouveauArrivageAdminControls&&populateNouveauArrivageAdminControls()}),"function"==typeof window.FirebaseDB.subscribeNouveau&&window.FirebaseDB.subscribeNouveau(e=>{e&&e.productId&&localStorage.setItem("ghma_nouveau_arrivage",JSON.stringify(e))});var e=await window.FirebaseDB.getProducts();Array.isArray(e)&&0<e.length&&(globalProducts=e)}else{e=localStorage.getItem("ghma_products");if(e)try{var t=JSON.parse(e);Array.isArray(t)&&0<t.length&&(globalProducts=t)}catch(e){}}applyFilters(),"function"==typeof renderAdminDashboard&&renderAdminDashboard(),"function"==typeof populateNouveauArrivageAdminControls&&populateNouveauArrivageAdminControls()}function isInCart(t){return cart.some(e=>e.id===t)}function getCartQty(t){const item=cart.find(e=>e.id===t);return item?item.qty:0}function toggleCartItem(t){isInCart(t)?(cart=cart.filter(e=>e.id!==t),saveCart(),updateCartBadge(),applyFilters()):(addToCart(t),applyFilters())}function quickAddToCart(t){addToCart(t)}function renderProducts(e){var t=document.getElementById("products-grid");if(t)if(e&&0!==e.length){let i=getAdminAuthStatus();t.innerHTML=e.map(e=>{var t=e.images&&0<e.images.length?e.images[0]:"assets/logo.jpg";let a="";var r=void 0!==e.stockQuantity?e.stockQuantity:10;a="Out of Stock"===e.stockStatus||r<=0?'<span class="stock-indicator stock-out"><span class="stock-dot"></span>🔴 Out of Stock</span>':r<=5||"Low Stock"===e.stockStatus?`<span class="stock-indicator stock-low"><span class="stock-dot"></span>🟡 Low Stock (${r})</span>`:'<span class="stock-indicator stock-in"><span class="stock-dot"></span>🟢 In Stock</span>';let o="";return e.specs&&"object"==typeof e.specs&&(o=Object.entries(e.specs).slice(0,3).map(([e,t])=>`
        <span class="spec-chip">${e}: ${t}</span>
      `).join("")),`
      <div class="product-card">
        <div class="product-img-wrapper">
          <img src="${t}" alt="${e.name}" onerror="this.src='/assets/logo.jpg'">
          <div class="product-badges">
            ${e.discount?`<span class="badge-tag badge-discount">-${e.discount}%</span>`:""}
            <span class="badge-tag badge-platform">${e.platform||"PC"}</span>
          </div>
        </div>

        <div class="product-body">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <span class="product-category-brand">${e.brand||""} • ${e.category||""}</span>
            ${a}
          </div>

          <h3 class="product-title" title="${e.name}">${e.name}</h3>

          <div class="product-specs-summary">
            ${o}
          </div>

          <div class="product-footer">
            <div style="display: flex; align-items: center; gap: 8px;">
              <button class="temu-cart-btn ${isInCart(e.id)?'in-cart':''}" onclick="toggleCartItem('${e.id}');event.stopPropagation();" ${"Out of Stock"===e.stockStatus?"disabled":""}>
                <i class="fa-solid ${isInCart(e.id)?'fa-check':'fa-cart-shopping'}"></i>
                ${getCartQty(e.id)>0?`<span class="temu-cart-badge">${getCartQty(e.id)}</span>`:''}
              </button>
              <button class="temu-eye-btn" onclick="quickViewProduct('${e.id}')">
                <i class="fa-solid fa-eye"></i>
              </button>
            </div>

            <div class="price-container" style="text-align: right;">
              <span class="current-price">${e.price.toLocaleString()} DH</span>
              ${e.oldPrice?`<span class="old-price">${e.oldPrice.toLocaleString()} DH</span>`:""}
            </div>
          </div>

          <!-- Admin Quick Edit Buttons (Edit, Copy, Delete) - Visible ONLY to Admin -->
          ${i?`
            <div style="display: flex; gap: 8px; margin-top: 12px; padding-top: 10px; border-top: 1px dashed var(--border-color);">
              <button class="btn btn-outline" style="flex: 1; padding: 6px; font-size: 0.8rem;" onclick="openProductModal('${e.id}')">
                ✏️ Edit
              </button>
              <button class="btn btn-outline" style="padding: 6px 10px; font-size: 0.8rem;" onclick="duplicateProduct('${e.id}')">
                📦 Copy
              </button>
              <button class="btn btn-danger" style="padding: 6px 10px; font-size: 0.8rem;" onclick="promptDeleteProduct('${e.id}')">
                🗑️ Delete
              </button>
            </div>
          `:""}
        </div>
      </div>
    `}).join("")}else t.innerHTML=`
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; background: var(--bg-card); border-radius: var(--radius-md);">
        <i class="fa-solid fa-ghost" style="font-size: 3rem; color: var(--text-dim); margin-bottom: 16px;"></i>
        <h3 style="font-size: 1.3rem;">لم يتم العثور على أي منتج</h3>
        <p style="color: var(--text-muted); margin-top: 8px;">جرب تغيير كلمة البحث أو الفلاتر المختارة.</p>
      </div>
    `}function applyFilters(){let i=(document.getElementById("store-search")?.value||"").toLowerCase().trim(),n=document.getElementById("filter-platform")?.value||"all",l=document.getElementById("filter-brand")?.value||"all",s=document.getElementById("filter-stock")?.value||"all";var e=document.getElementById("sort-select")?.value||"latest",t=globalProducts.filter(e=>{if("all"!==currentCategoryFilter&&e.category!==currentCategoryFilter)return!1;if(i){var t=e.name.toLowerCase().includes(i),a=(e.brand||"").toLowerCase().includes(i),r=(e.category||"").toLowerCase().includes(i),o=(e.tags||[]).some(e=>e.toLowerCase().includes(i));if(!(t||a||r||o))return!1}if("all"!==n&&e.platform!==n)return!1;if("all"!==l&&e.brand!==l)return!1;if("all"!==s){if("In Stock"===s&&("In Stock"!==e.stockStatus||void 0!==e.stockQuantity&&e.stockQuantity<=0))return!1;if("Low Stock"===s&&5<e.stockQuantity)return!1;if("Out of Stock"===s&&"Out of Stock"!==e.stockStatus&&(void 0===e.stockQuantity||0<e.stockQuantity))return!1}return!0});"price-low"===e?t.sort((e,t)=>e.price-t.price):"price-high"===e?t.sort((e,t)=>t.price-e.price):"best-selling"===e?t.sort((e,t)=>(t.salesCount||0)-(e.salesCount||0)):"name-asc"===e?t.sort((e,t)=>e.name.localeCompare(t.name)):t.sort((e,t)=>new Date(t.dateAdded||0)-new Date(e.dateAdded||0)),renderProducts(t)}function setCategoryFilter(e,t){currentCategoryFilter=e,document.querySelectorAll("#category-pills .pill").forEach(e=>e.classList.remove("active")),t&&t.classList.add("active"),applyFilters()}function addToCart(t){var e,a=globalProducts.find(e=>e.id===t);a&&((e=cart.find(e=>e.id===t))?e.qty+=1:cart.push({id:a.id,name:a.name,price:a.price,oldPrice:a.oldPrice||null,discount:a.discount||null,brand:a.brand||"",category:a.category||"",images:a.images&&0<a.images.length?[a.images[0]]:[],stockStatus:a.stockStatus||"",qty:1}),saveCart(),updateCartBadge(),toggleCartDrawer(!0))}function updateCartBadge(){var e,t=document.getElementById("cart-count");t&&(e=cart.reduce((e,t)=>e+t.qty,0),t.innerText=e)}function saveCart(){try{localStorage.setItem("ghma_cart",JSON.stringify(cart))}catch(e){if("QuotaExceededError"===e.name){console.warn("localStorage quota exceeded, clearing old cart..."),localStorage.removeItem("ghma_cart");try{localStorage.setItem("ghma_cart",JSON.stringify(cart))}catch(e){console.error("Failed to save cart even after clearing:",e)}}}}function toggleCartDrawer(e=!1){var t=document.getElementById("cart-drawer");t&&(e||!t.classList.contains("active")?(t.classList.add("active"),renderCart()):t.classList.remove("active"))}function renderCart(){var e=document.getElementById("cart-items-container"),t=document.getElementById("cart-total-price");if(e)if(0===cart.length)e.innerHTML=`
      <div style="text-align: center; padding: 40px 10px;">
        <i class="fa-solid fa-cart-arrow-down" style="font-size: 2.5rem; color: var(--text-dim); margin-bottom: 12px;"></i>
        <p style="color: var(--text-muted);">السلة فارغة حالياً</p>
      </div>
    `,t&&(t.innerText="0");else{let r=0;e.innerHTML=cart.map((e,t)=>{var a=e.price*e.qty,a=(r+=a,e.images&&0<e.images.length?e.images[0]:"/assets/logo.jpg");return`
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid var(--border-color);">
        <img src="${a}" style="width: 54px; height: 54px; object-fit: cover; border-radius: 8px; background: #000;">
        <div style="flex: 1; margin: 0 12px;">
          <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--text-main);">${e.name}</h4>
          <span style="font-size: 0.85rem; color: var(--primary); font-weight: 800;">${e.price.toLocaleString()} DH</span>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button class="btn btn-outline" style="padding: 2px 8px;" onclick="changeCartQty(${t}, -1)">-</button>
          <span style="font-weight: 700; font-size: 0.9rem;">${e.qty}</span>
          <button class="btn btn-outline" style="padding: 2px 8px;" onclick="changeCartQty(${t}, 1)">+</button>
          <button class="btn btn-danger" style="padding: 4px 8px; margin-left: 6px;" onclick="removeFromCart(${t})">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `}).join(""),t&&(t.innerText=r.toLocaleString())}}function changeCartQty(e,t){cart[e]&&(cart[e].qty+=t,cart[e].qty<=0&&cart.splice(e,1),saveCart(),updateCartBadge(),renderCart())}function removeFromCart(e){cart.splice(e,1),saveCart(),updateCartBadge(),renderCart()}function openWaChoiceModal(e){pendingWaText=e,document.getElementById("whatsapp-choice-modal")?.classList.add("active")}function closeWaChoiceModal(){document.getElementById("whatsapp-choice-modal")?.classList.remove("active")}function confirmWaOrder(e){var t;pendingWaText&&(t=encodeURIComponent(pendingWaText),window.open(`https://wa.me/${e}?text=`+t,"_blank"),closeWaChoiceModal())}function sendCartToWhatsApp(){if(0!==cart.length){let r=0,o=`🎮 *طلب جديد من متجر Gaming Hub MA*

`;var e=getSavedCustomerAccount();e&&(e.username||e.phone)&&(o+=`👤 *معلومات الزبون (Customer):*
- *اسم المستخدم:* ${e.username||"غـير مـحدد"}
- *رقم الهاتف:* ${e.phone||"غـير مـحدد"}

`),cart.forEach((e,t)=>{var a=e.price*e.qty;r+=a,o+=`${t+1}. *${e.name}* (x${e.qty}) - ${a.toLocaleString()} DH\n`}),openWaChoiceModal(o+=`
💰 *المجموع الكلي:* ${r.toLocaleString()} DH

يرجى تأكيد الطلب وتزويدي بمعلومات الشحن!`)}}function quickViewProduct(t){var a=globalProducts.find(e=>e.id===t);if(a){var r=document.getElementById("preview-modal-body"),o=a.images&&0<a.images.length?a.images[0]:"assets/logo.jpg";let e="";a.specs&&"object"==typeof a.specs&&(e=Object.entries(a.specs).map(([e,t])=>`
      <div style="display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px dashed var(--border-color); font-size: 0.88rem;">
        <span style="color: var(--text-muted); font-weight: 700;">${e}:</span>
        <span style="color: var(--text-main);">${t}</span>
      </div>
    `).join("")),r.innerHTML=`
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div style="background: #000; border-radius: var(--radius-md); padding: 16px; display: flex; align-items: center; justify-content: center; height: 260px;">
          <img id="preview-main-img" src="${o}" style="max-width: 100%; max-height: 100%; object-fit: contain; transition: 0.2s;">
        </div>
        ${a.images && a.images.length > 1 ? `
          <div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px;" class="product-thumbnails">
            ${a.images.map((img, idx) => `
              <img src="${img}" onclick="document.getElementById('preview-main-img').src='${img}'; document.querySelectorAll('.product-thumbnails img').forEach(el=>el.classList.remove('active')); this.classList.add('active');" class="preview-thumb ${idx === 0 ? 'active' : ''}" style="width: 60px; height: 60px; object-fit: cover; border-radius: var(--radius-sm); cursor: pointer; border: 2px solid transparent; background: #000;" onerror="this.src='/assets/logo.jpg'">
            `).join('')}
          </div>
        ` : ''}
      </div>
      <div>
        <span class="product-category-brand">${a.brand} • ${a.category}</span>
        <h3 style="font-size: 1.3rem; font-weight: 800; margin: 8px 0;">${a.name}</h3>
        
        <div style="margin: 12px 0;">
          <span style="font-size: 1.6rem; font-weight: 900; color: var(--primary);">${a.price.toLocaleString()} DH</span>
          ${a.oldPrice?`<span style="font-size: 1rem; color: var(--text-dim); text-decoration: line-through; margin-right: 10px;">${a.oldPrice.toLocaleString()} DH</span>`:""}
        </div>

        <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5; margin-bottom: 16px;">${a.description||""}</p>

        <button class="btn btn-primary" style="width: 100%;" onclick="addToCart('${a.id}'); closePreviewModal();">
          <i class="fa-solid fa-cart-plus"></i>
          <span>إضافة إلى السلة</span>
        </button>
      </div>
    </div>

    ${e?`
      <div style="margin-top: 24px; background: var(--bg-input); padding: 16px; border-radius: var(--radius-md);">
        <h4 style="font-weight: 800; font-size: 0.95rem; margin-bottom: 10px; color: var(--primary);">المواصفات التقنية (Specs):</h4>
        ${e}
      </div>
    `:""}
  `,document.getElementById("product-preview-modal")?.classList.add("active")}}function closePreviewModal(){document.getElementById("product-preview-modal")?.classList.remove("active")}function openPcBuilderModal(){document.getElementById("pc-builder-modal")?.classList.add("active"),renderBuilderStep()}function closePcBuilderModal(){document.getElementById("pc-builder-modal")?.classList.remove("active")}function goBuilderStep(e){pcBuilderState.currentStep=e,renderBuilderStep()}function prevBuilderStep(){1<pcBuilderState.currentStep&&(--pcBuilderState.currentStep,renderBuilderStep())}function nextBuilderStep(){pcBuilderState.currentStep<9&&(pcBuilderState.currentStep+=1,renderBuilderStep())}function renderBuilderStep(){let a=pcBuilderState.currentStep;document.querySelectorAll("#builder-steps-bar .step-item").forEach((e,t)=>{e.classList.remove("active","completed"),t+1===a?e.classList.add("active"):t+1<a&&e.classList.add("completed")});var e=document.getElementById("btn-builder-prev"),t=document.getElementById("btn-builder-next"),r=document.getElementById("btn-builder-whatsapp"),e=(e&&(e.style.display=1<a?"inline-flex":"none"),t&&(t.style.display=a<9?"inline-flex":"none"),r&&(r.style.display=9===a?"inline-flex":"none"),calculateBuilderStats(),document.getElementById("builder-step-content"));e&&(1===a?renderBuilderItemPicker(e,"CPUs","اختر المعالج (Choose CPU)",pcBuilderState.selectedCpu,e=>{pcBuilderState.selectedCpu=e,renderBuilderStep()}):2===a?renderBuilderItemPicker(e,"GPUs","اختر كارت الشاشة (Choose GPU)",pcBuilderState.selectedGpu,e=>{pcBuilderState.selectedGpu=e,renderBuilderStep()}):3===a?renderBuilderItemPicker(e,"Motherboards","اختر اللوحة الأم (Choose Motherboard)",pcBuilderState.selectedMb,e=>{pcBuilderState.selectedMb=e,renderBuilderStep()}):4===a?renderBuilderItemPicker(e,"RAM","اختر الرامات (Choose RAM)",pcBuilderState.selectedRam,e=>{pcBuilderState.selectedRam=e,renderBuilderStep()}):5===a?renderBuilderItemPicker(e,"Storage","اختر وحدة التخزين (Choose Storage SSD)",pcBuilderState.selectedStorage,e=>{pcBuilderState.selectedStorage=e,renderBuilderStep()}):6===a?renderBuilderItemPicker(e,"Power Supplies","اختر الباور سبلاي (Choose Power Supply PSU)",pcBuilderState.selectedPsu,e=>{pcBuilderState.selectedPsu=e,renderBuilderStep()}):7===a?renderBuilderItemPicker(e,"Cases","اختر الكيس (Choose PC Case)",pcBuilderState.selectedCase,e=>{pcBuilderState.selectedCase=e,renderBuilderStep()}):8===a?renderPeripheralsStep(e):9===a&&renderBuilderSummary(e))}function renderBuilderItemPicker(e,r,t,o,a){var i=globalProducts.filter(e=>e.category===r);0===i.length?e.innerHTML=`<p style="padding: 20px; color: var(--text-muted);">لا توجد عناصر متوفرة في تصنيف ${r}</p>`:e.innerHTML=`
    <h4 style="font-size: 1.1rem; font-weight: 800; margin-bottom: 16px; color: var(--primary);">${t}</h4>
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px;">
      ${i.map(e=>{var t=o&&o.id===e.id,a=e.images&&0<e.images.length?e.images[0]:"/assets/logo.jpg";return`
          <div class="product-card" style="border: ${t?"2px solid var(--primary)":"1px solid var(--border-color)"}; box-shadow: ${t?"0 0 16px var(--primary-glow)":"none"}; cursor: pointer;" onclick="selectBuilderItem('${r}', '${e.id}')">
            <div style="position: relative; height: 130px; background: #000; padding: 10px; display: flex; align-items: center; justify-content: center;">
              <img src="${a}" style="max-height: 100%; max-width: 100%; object-fit: contain;">
              ${t?'<span style="position: absolute; top: 8px; right: 8px; background: var(--primary); color: #000; font-size: 0.75rem; font-weight: 900; padding: 2px 8px; border-radius: 12px;">محدد ✓</span>':""}
            </div>
            <div style="padding: 12px;">
              <h5 style="font-size: 0.88rem; font-weight: 700; color: var(--text-main); height: 2.6em; overflow: hidden;">${e.name}</h5>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
                <span style="font-weight: 800; color: var(--primary); font-size: 0.95rem;">${e.price.toLocaleString()} DH</span>
                <span class="btn btn-outline" style="padding: 4px 10px; font-size: 0.75rem;">${t?"محدد":"اختيار"}</span>
              </div>
            </div>
          </div>
        `}).join("")}
    </div>
  `}function selectBuilderItem(e,t){var a=globalProducts.find(e=>e.id===t);a&&("CPUs"===e?pcBuilderState.selectedCpu=a:"GPUs"===e?pcBuilderState.selectedGpu=a:"Motherboards"===e?pcBuilderState.selectedMb=a:"RAM"===e?pcBuilderState.selectedRam=a:"Storage"===e?pcBuilderState.selectedStorage=a:"Power Supplies"===e?pcBuilderState.selectedPsu=a:"Cases"===e&&(pcBuilderState.selectedCase=a),renderBuilderStep())}function renderPeripheralsStep(e){var t=globalProducts.filter(e=>"Mice"===e.category),a=globalProducts.filter(e=>"Headsets"===e.category);globalProducts.filter(e=>"Microphones"===e.category);e.innerHTML=`
    <h4 style="font-size: 1.1rem; font-weight: 800; margin-bottom: 16px; color: var(--primary);">اختر الإكسسوارات الملحقة (Mouse, Keyboard, Headset)</h4>
    
    <div style="margin-bottom: 24px;">
      <h5 style="font-weight: 700; color: var(--text-muted); margin-bottom: 10px;">🖱️ الفأرة (Mouse / Souris):</h5>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px;">
        ${t.map(e=>`
            <div style="background: var(--bg-input); border: ${pcBuilderState.selectedMouse&&pcBuilderState.selectedMouse.id===e.id?"2px solid var(--primary)":"1px solid var(--border-color)"}; padding: 10px; border-radius: var(--radius-sm); cursor: pointer;" onclick="pcBuilderState.selectedMouse = (pcBuilderState.selectedMouse?.id === '${e.id}' ? null : globalProducts.find(p=>p.id==='${e.id}')); renderBuilderStep();">
              <div style="font-size: 0.85rem; font-weight: 700;">${e.name}</div>
              <div style="color: var(--primary); font-weight: 800; font-size: 0.85rem; margin-top: 4px;">${e.price.toLocaleString()} DH</div>
            </div>
          `).join("")}
      </div>
    </div>

    <div>
      <h5 style="font-weight: 700; color: var(--text-muted); margin-bottom: 10px;">🎧 السماعات (Headset / Casque):</h5>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px;">
        ${a.map(e=>`
            <div style="background: var(--bg-input); border: ${pcBuilderState.selectedHeadset&&pcBuilderState.selectedHeadset.id===e.id?"2px solid var(--primary)":"1px solid var(--border-color)"}; padding: 10px; border-radius: var(--radius-sm); cursor: pointer;" onclick="pcBuilderState.selectedHeadset = (pcBuilderState.selectedHeadset?.id === '${e.id}' ? null : globalProducts.find(p=>p.id==='${e.id}')); renderBuilderStep();">
              <div style="font-size: 0.85rem; font-weight: 700;">${e.name}</div>
              <div style="color: var(--primary); font-weight: 800; font-size: 0.85rem; margin-top: 4px;">${e.price.toLocaleString()} DH</div>
            </div>
          `).join("")}
      </div>
    </div>
  `}function renderBuilderSummary(e){var t=[{label:"CPU (المعالج)",item:pcBuilderState.selectedCpu},{label:"GPU (كارت الشاشة)",item:pcBuilderState.selectedGpu},{label:"Motherboard (اللوحة الأم)",item:pcBuilderState.selectedMb},{label:"RAM (الرامات)",item:pcBuilderState.selectedRam},{label:"Storage (التخزين SSD)",item:pcBuilderState.selectedStorage},{label:"Power Supply (الباور سبلاي)",item:pcBuilderState.selectedPsu},{label:"Case (الكيس)",item:pcBuilderState.selectedCase},{label:"Mouse (الفأرة)",item:pcBuilderState.selectedMouse},{label:"Headset (السماعات)",item:pcBuilderState.selectedHeadset}].filter(e=>null!==e.item);let a=0;t.forEach(e=>a+=e.item.price),e.innerHTML=`
    <h4 style="font-size: 1.2rem; font-weight: 800; margin-bottom: 16px; color: var(--primary);">🎉 النتيجة النهائية لتجميعة البيسي الخارقة (Final Custom PC Summary)</h4>
    
    <div class="receipt-box">
      ${t.map(e=>`
        <div class="receipt-item">
          <div>
            <span style="font-size: 0.8rem; color: var(--primary); font-weight: 700;">${e.label}</span>
            <h5 style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-top: 2px;">${e.item.name}</h5>
          </div>
          <span style="font-weight: 800; color: var(--text-main); font-size: 1rem;">${e.item.price.toLocaleString()} DH</span>
        </div>
      `).join("")}

      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; padding-top: 16px; border-top: 2px solid var(--primary);">
        <span style="font-size: 1.2rem; font-weight: 800;">المجموع الكلي (Total):</span>
        <span style="font-size: 1.6rem; font-weight: 900; color: var(--primary);">${a.toLocaleString()} DH</span>
      </div>
    </div>
  `}function calculateBuilderStats(){let e=0,t=100;var a=pcBuilderState.selectedCpu,r=pcBuilderState.selectedGpu,o=pcBuilderState.selectedMb,i=pcBuilderState.selectedPsu,r=(a&&(e+=a.price,n=parseInt(a.specs?.TDP||"100"),t+=n),r&&(e+=r.price,n=parseInt(r.specs?.TDP||"220"),t+=n),o&&(e+=o.price),pcBuilderState.selectedRam&&(e+=pcBuilderState.selectedRam.price),pcBuilderState.selectedStorage&&(e+=pcBuilderState.selectedStorage.price),i&&(e+=i.price),pcBuilderState.selectedCase&&(e+=pcBuilderState.selectedCase.price),pcBuilderState.selectedMouse&&(e+=pcBuilderState.selectedMouse.price),pcBuilderState.selectedHeadset&&(e+=pcBuilderState.selectedHeadset.price),document.getElementById("builder-total-price")),n=(r&&(r.innerText=e.toLocaleString()),document.getElementById("builder-wattage-text")),r=document.getElementById("builder-wattage-fill"),n=(n&&(n.innerText=t+" Watt"),i?parseInt(i.specs?.Wattage||"750"):750),l=Math.min(100,Math.round(t/n*100)),r=(r&&(r.style.width=l+"%"),document.getElementById("builder-compat-text")),l=document.getElementById("builder-compat-badge");let s=!0,d="التوافقية 100% متناغمة (Compatibility Check Pass 🟢)";a&&o&&(a=(a.specs?.Socket||"").toUpperCase(),o=(o.specs?.Socket||"").toUpperCase(),a)&&o&&a!==o&&(s=!1,d=`⚠️ غير متوافق: المعالج (${a}) لا يركب على اللوحة الأم (${o})`),i&&t>n-50&&(s=!1,d=`⚠️ الباور سبلاي اخترته weak (${n}W) لا يكفي لاستهلاك الطاقة المقدر (${t}W)`),r&&l&&(s?(r.className="compat-good",r.innerText=d,l.querySelector("i").className="fa-solid fa-circle-check compat-good"):(r.className="compat-warn",r.innerText=d,l.querySelector("i").className="fa-solid fa-triangle-exclamation compat-warn"))}function sendPcBuildToWhatsApp(){var e=[{label:"CPU",item:pcBuilderState.selectedCpu},{label:"GPU",item:pcBuilderState.selectedGpu},{label:"Motherboard",item:pcBuilderState.selectedMb},{label:"RAM",item:pcBuilderState.selectedRam},{label:"Storage",item:pcBuilderState.selectedStorage},{label:"PSU",item:pcBuilderState.selectedPsu},{label:"Case",item:pcBuilderState.selectedCase},{label:"Mouse",item:pcBuilderState.selectedMouse},{label:"Headset",item:pcBuilderState.selectedHeadset}].filter(e=>null!==e.item);if(0!==e.length){let a=0,r=`⚡ *تجميعة بيسي مخصصة من Gaming Hub MA*

`;var t=getSavedCustomerAccount();t&&(t.username||t.phone)&&(r+=`👤 *معلومات الزبون (Customer):*
- *اسم المستخدم:* ${t.username||"غـير مـحدد"}
- *رقم الهاتف:* ${t.phone||"غـير مـحدد"}

`),e.forEach((e,t)=>{a+=e.item.price,r+=`${t+1}. *${e.label}:* ${e.item.name} (${e.item.price.toLocaleString()} DH)\n`}),openWaChoiceModal(r+=`
💰 *المجموع الكلي:* ${a.toLocaleString()} DH

يرجى تأكيد طلب التجميعة والقطع!`)}}window.addEventListener("storage",e=>{"ghma_nouveau_arrivage"===e.key&&((e=getNouveauArrivageSettings())&&!1!==e.active&&e.productId?openNouveauArrivageModal:closeNouveauArrivageModal)()}),window.addEventListener("ghma_nouveau_updated",e=>{e=e.detail||getNouveauArrivageSettings();(e&&!1!==e.active&&e.productId?openNouveauArrivageModal:closeNouveauArrivageModal)()});

window.signInWithGoogle = async function() {
  try {
    if (window.FirebaseDB && typeof window.FirebaseDB.loginWithGoogle === "function") {
      const user = await window.FirebaseDB.loginWithGoogle();
      alert("✅ تم تسجيل الدخول بنجاح بحساب Google: " + (user.username || user.email));
      if (typeof closeCustomerModal === "function") closeCustomerModal();
      if (typeof closeAdminLoginModal === "function") closeAdminLoginModal();
    } else {
      const { getAuth, GoogleAuthProvider, signInWithPopup } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
      const { initializeApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
      const firebaseConfig = {
        apiKey: "AIzaSyD8F2GfKOgecl5olQJ0RhlLGpQV6i1mSwg",
        authDomain: "gaminghub-2fc53.firebaseapp.com",
        databaseURL: "https://gaminghub-2fc53-default-rtdb.europe-west1.firebasedatabase.app",
        projectId: "gaminghub-2fc53",
        storageBucket: "gaminghub-2fc53.firebasestorage.app",
        messagingSenderId: "369113214708",
        appId: "1:369113214708:web:1de9e71f20edddc23af8a1"
      };
      const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
      const auth = getAuth(app);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const accountData = {
        username: user.displayName || user.email.split('@')[0],
        email: user.email,
        phone: user.phoneNumber || "",
        photoURL: user.photoURL || "",
        savedAt: new Date().toISOString()
      };
      localStorage.setItem("ghma_customer_account", JSON.stringify(accountData));
      if (typeof updateCustomerHeaderBtn === "function") updateCustomerHeaderBtn(accountData);
      alert("✅ تم تسجيل الدخول بنجاح بحساب Google: " + (user.displayName || user.email));
      if (typeof closeCustomerModal === "function") closeCustomerModal();
      if (typeof closeAdminLoginModal === "function") closeAdminLoginModal();
    }
  } catch (error) {
    console.error("Google login failed:", error);
    if (error.code === "auth/operation-not-allowed") {
      alert("⚠️ يرجى تفعيل خيار Google في قسم Authentication > Sign-in method في لوحة تحكم Firebase!");
    } else {
      alert("❌ خطأ في تسجيل الدخول بـ Google: " + (error.message || "حاول مرة أخرى"));
    }
  }
};

// Smart Sticky Navbar Logic
let ghmaLastScrollTop = 0;
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  // If scrolling down and past the header, hide it
  if (scrollTop > ghmaLastScrollTop && scrollTop > 80) {
    navbar.classList.add('nav-hidden');
  } else {
    // If scrolling up, show it
    navbar.classList.remove('nav-hidden');
  }
  ghmaLastScrollTop = scrollTop;
});

// Close modals when clicking on the dark overlay background
window.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});