// ── Config ──
const ADMIN_WHATSAPP = "918955851946";
const ADMIN_CREDENTIALS = { user: "ShubhamDani", pass: "8955851946Dani" };

// ── Language System ──
const translations = {
  en: {
    // Nav
    nav_home: "Home",
    nav_properties: "Properties",
    nav_contact: "Contact",
    nav_admin: "Admin",
    nav_login: "Admin Login",
    nav_logout: "Logout",
    lang_toggle: "🌐 हिंदी",
    // Hero
    hero_title: "Find Your Dream Home",
    hero_subtitle: "The most trusted platform for premium properties.",
    hero_search_placeholder: "Search by title...",
    hero_all_locations: "All Locations",
    hero_search_btn: "Search",
    hero_browse_btn: "Browse All Listings",
    // Listing
    listing_title: "Available Properties",
    filter_search_label: "Search",
    filter_search_placeholder: "Title or location...",
    filter_location_label: "Location",
    filter_all_locations: "All Locations",
    filter_min_label: "Min Price (Cr)",
    filter_max_label: "Max Price (Cr)",
    filter_reset: "Reset",
    no_results: "No properties match your filters.",
    // Card
    card_badge: "Featured",
    card_photos: "Photos",
    card_view: "View Details →",
    // Details
    desc_heading: "Description",
    amenities_heading: "Amenities",
    enquire_heading: "Enquire Now",
    iq_name_placeholder: "Full Name",
    iq_mobile_placeholder: "Mobile Number",
    iq_msg_placeholder: "I am interested...",
    enquire_btn: "Chat on WhatsApp",
    // Contact
    contact_title: "Contact Our Team",
    contact_subtitle:
      "Have questions? We're here to help you find your perfect home.",
    contact_visit: "Visit Us",
    contact_visit_addr: "123 Business Hub, Worli, Mumbai",
    contact_call: "Call Us",
    contact_email: "Email Us",
    contact_name_placeholder: "Your Name",
    contact_mobile_placeholder: "Mobile Number",
    contact_msg_placeholder: "How can we help?",
    contact_send_btn: "Send Message",
    // Login
    login_title: "Admin Login",
    login_user_label: "Username",
    login_user_placeholder: "Enter username",
    login_pass_label: "Password",
    login_pass_placeholder: "Enter password",
    login_btn: "Login",
    // Admin
    admin_title: "Manage Listings",
    admin_add_btn: "Add Property",
    admin_col_property: "Property",
    admin_col_price: "Price",
    admin_col_actions: "Actions",
    admin_modal_add: "Add New Property",
    admin_modal_edit: "Edit Property",
    admin_title_label: "Title",
    admin_title_placeholder: "Property title",
    admin_price_label: "Price",
    admin_price_placeholder: "e.g. ₹ 1 Cr",
    admin_location_label: "Location",
    admin_location_placeholder: "City, Area",
    admin_amenities_label: "Amenities (comma separated)",
    admin_amenities_placeholder: "e.g. Pool, Gym, Parking",
    admin_images_label: "Images",
    admin_images_drop: "Drag & drop images here or",
    admin_images_browse: "browse",
    admin_images_hint: "PNG, JPG, WEBP supported",
    admin_desc_label: "Description",
    admin_desc_placeholder: "Detailed description...",
    admin_cancel_btn: "Cancel",
    admin_save_btn: "Save Property",
    admin_delete_confirm: "Delete this listing?",
    // Modal
    modal_connecting: "Connecting...",
    modal_redirecting: "Redirecting you to the dealer on WhatsApp.",
    // Footer
    footer_tagline:
      "Providing premium real estate services with transparency and excellence since 2010.",
    footer_rights: "All rights reserved.",
    // WhatsApp
    wa_tooltip: "Chat With Dealer",
    // Not found
    property_not_found: "Property not found.",
    // WA message
    wa_client: "Client",
    wa_mobile: "Mobile",
    wa_property: "Property",
    wa_location_label: "Location",
    wa_message: "Message",
    wa_interested: "Interested in property",
    wa_general: "General inquiry",
  },
  hi: {
    // Nav

    lang_toggle: "🌐 English",
    // Hero
    hero_title: "अपना सपनों का घर खोजें",
    hero_subtitle: "प्रीमियम संपत्तियों के लिए सबसे भरोसेमंद प्लेटफ़ॉर्म।",
    hero_search_placeholder: "शीर्षक से खोजें...",
    hero_all_locations: "सभी स्थान",
    hero_search_btn: "खोजें",
    hero_browse_btn: "सभी लिस्टिंग देखें",
    // Listing
    listing_title: "उपलब्ध संपत्तियाँ",
    filter_search_label: "खोजें",
    filter_search_placeholder: "शीर्षक या स्थान...",
    filter_location_label: "स्थान",
    filter_all_locations: "सभी स्थान",
    filter_min_label: "न्यूनतम मूल्य (Cr)",
    filter_max_label: "अधिकतम मूल्य (Cr)",
    filter_reset: "रीसेट",
    no_results: "कोई संपत्ति फ़िल्टर से मेल नहीं खाती।",
    // Card
    card_badge: "विशेष",
    card_photos: "फ़ोटो",
    card_view: "विवरण देखें →",
    // Details
    desc_heading: "विवरण",
    amenities_heading: "सुविधाएँ",
    enquire_heading: "अभी पूछताछ करें",
    iq_name_placeholder: "पूरा नाम",
    iq_mobile_placeholder: "मोबाइल नंबर",
    iq_msg_placeholder: "मुझे रुचि है...",
    enquire_btn: "WhatsApp पर चैट करें",
    // Contact
    contact_title: "हमारी टीम से संपर्क करें",
    contact_subtitle: "कोई सवाल है? हम आपका सपनों का घर खोजने में मदद करेंगे।",
    contact_visit: "हमसे मिलें",
    contact_visit_addr: "123 बिज़नेस हब, वर्ली, मुंबई",
    contact_call: "कॉल करें",
    contact_email: "ईमेल करें",
    contact_name_placeholder: "आपका नाम",
    contact_mobile_placeholder: "मोबाइल नंबर",
    contact_msg_placeholder: "हम कैसे मदद कर सकते हैं?",
    contact_send_btn: "संदेश भेजें",
    // Login
    login_title: "एडमिन लॉगिन",
    login_user_label: "उपयोगकर्ता नाम",
    login_user_placeholder: "उपयोगकर्ता नाम दर्ज करें",
    login_pass_label: "पासवर्ड",
    login_pass_placeholder: "पासवर्ड दर्ज करें",
    login_btn: "लॉगिन",
    // Admin
    admin_title: "लिस्टिंग प्रबंधित करें",
    admin_add_btn: "संपत्ति जोड़ें",
    admin_col_property: "संपत्ति",
    admin_col_price: "मूल्य",
    admin_col_actions: "कार्रवाई",
    admin_modal_add: "नई संपत्ति जोड़ें",
    admin_modal_edit: "संपत्ति संपादित करें",
    admin_title_label: "शीर्षक",
    admin_title_placeholder: "संपत्ति का शीर्षक",
    admin_price_label: "मूल्य",
    admin_price_placeholder: "जैसे ₹ 1 Cr",
    admin_location_label: "स्थान",
    admin_location_placeholder: "शहर, क्षेत्र",
    admin_amenities_label: "सुविधाएँ (अल्पविराम से अलग)",
    admin_amenities_placeholder: "जैसे पूल, जिम, पार्किंग",
    admin_images_label: "छवियाँ",
    admin_images_drop: "यहाँ छवियाँ खींचें या",
    admin_images_browse: "ब्राउज़ करें",
    admin_images_hint: "PNG, JPG, WEBP समर्थित",
    admin_desc_label: "विवरण",
    admin_desc_placeholder: "विस्तृत विवरण...",
    admin_cancel_btn: "रद्द करें",
    admin_save_btn: "संपत्ति सहेजें",
    admin_delete_confirm: "यह लिस्टिंग हटाएं?",
    // Modal
    modal_connecting: "कनेक्ट हो रहे हैं...",
    modal_redirecting: "आपको WhatsApp पर डीलर के पास भेजा जा रहा है।",
    // Footer
    footer_tagline:
      "2010 से पारदर्शिता और उत्कृष्टता के साथ प्रीमियम रियल एस्टेट सेवाएं।",
    footer_rights: "सर्वाधिकार सुरक्षित।",
    // WhatsApp
    wa_tooltip: "डीलर से चैट करें",
    // Not found
    property_not_found: "संपत्ति नहीं मिली।",
    // WA message
    wa_client: "ग्राहक",
    wa_mobile: "मोबाइल",
    wa_property: "संपत्ति",
    wa_location_label: "स्थान",
    wa_message: "संदेश",
    wa_interested: "संपत्ति में रुचि है",
    wa_general: "सामान्य पूछताछ",
  },
};

let currentLang = localStorage.getItem("lang") || "en";

function t(key) {
  return (
    (translations[currentLang] || translations.en)[key] ||
    translations.en[key] ||
    key
  );
}

function getPropText(field) {
  if (typeof field === "object" && field !== null) {
    return field[currentLang] || field.en || "";
  }
  return field || "";
}

function getPropImages(p) {
  if (p.images && typeof p.images === "object" && !Array.isArray(p.images)) {
    return p.images[currentLang] || p.images.en || [];
  }
  return p.images || [];
}

function toggleLanguage() {
  currentLang = currentLang === "en" ? "hi" : "en";
  localStorage.setItem("lang", currentLang);
  updateLangToggle();
  navigateTo(currentPage, window._currentDetailId || null);
}

function updateLangToggle() {
  document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
    btn.textContent = t("lang_toggle");
  });
}

const initialProperties = [
  {
    id: 1,
    title: { en: "Skyline Luxury Penthouse", hi: "स्काईलाइन लक्ज़री पेंटहाउस" },
    price: "₹ 4.5 Cr",
    location: "Worli, Mumbai",
    images: {
      en: ["photo-1512917774080-9991f1c4c750.avif"],
      hi: ["photo-1512917774080-9991f1c4c750.avif"],
    },
    description: {
      en: "Experience luxury living at its finest with panoramic sea views.",
      hi: "मनोरम समुद्री दृश्यों के साथ सर्वोत्तम लक्ज़री जीवन का अनुभव करें।",
    },
    amenities: ["Sea View", "Private Pool", "Gym"],
  },
  {
    id: 2,
    title: { en: "Serene Garden Villa", hi: "शांत गार्डन विला" },
    price: "₹ 2.8 Cr",
    location: "Whitefield, Bangalore",
    images: {
      en: ["photo-1613490493576-7fde63acd811.avif"],
      hi: ["photo-1613490493576-7fde63acd811.avif"],
    },
    description: {
      en: "A beautiful standalone villa surrounded by lush greenery.",
      hi: "हरे-भरे वातावरण से घिरा एक सुंदर स्वतंत्र विला।",
    },
    amenities: ["Private Garden", "Security", "Clubhouse"],
  },
  {
    id: 3,
    title: { en: "Modern City Apartment", hi: "आधुनिक सिटी अपार्टमेंट" },
    price: "₹ 1.2 Cr",
    location: "Bandra, Mumbai",
    images: {
      en: ["photo-1522708323590-d24dbb6b0267.avif"],
      hi: ["photo-1522708323590-d24dbb6b0267.avif"],
    },
    description: {
      en: "A sleek modern apartment in the heart of the city with great connectivity.",
      hi: "शहर के केंद्र में बेहतरीन कनेक्टिविटी के साथ एक आधुनिक अपार्टमेंट।",
    },
    amenities: ["Parking", "Security", "Gym"],
  },
];

// ── State ──
let properties =
  JSON.parse(localStorage.getItem("properties")) || initialProperties;
let isAdminLoggedIn = sessionStorage.getItem("isAdmin") === "true";
let uploadedImagesBase64 = [];
let currentPage = "home";

// ── Nav ──
function updateAdminNav() {
  const nav = document.getElementById("nav-admin-links");
  const mobileNav = document.getElementById("mobile-admin-links");
  const langBtn = `<button onclick="toggleLanguage()" class="lang-toggle-btn" style="background:var(--slate-100);border:1px solid var(--slate-200);border-radius:20px;padding:.3rem .85rem;font-size:.85rem;font-weight:600;cursor:pointer;color:var(--slate-700);font-family:inherit;transition:background .2s">${t("lang_toggle")}</button>`;

  if (isAdminLoggedIn) {
    if (nav)
      nav.innerHTML = `
      <a href="javascript:void(0)" onclick="navigateTo('admin')" data-page="admin" style="display:flex;align-items:center;gap:.3rem;color:var(--blue)">
        <i data-lucide="layout-dashboard" style="width:16px;height:16px"></i> ${t("nav_admin")}
      </a>
      <button onclick="handleLogout()" class="nav-logout">${t("nav_logout")}</button>
      ${langBtn}`;
    if (mobileNav)
      mobileNav.innerHTML = `
      <a href="javascript:void(0)" onclick="navigateTo('admin')" style="color:var(--blue)">${t("nav_admin")}</a>
      <button onclick="handleLogout()" style="color:var(--red);background:none;border:none;cursor:pointer;font-size:1rem;font-family:inherit;text-align:left">${t("nav_logout")}</button>
      <button onclick="toggleLanguage()" class="lang-toggle-btn" style="background:none;border:none;cursor:pointer;font-size:1rem;font-family:inherit;text-align:left;padding:.6rem .75rem;color:var(--slate-700)">${t("lang_toggle")}</button>`;
  } else {
    if (nav)
      nav.innerHTML = `
      <a href="javascript:void(0)" onclick="navigateTo('login')" data-page="login">${t("nav_login")}</a>
      ${langBtn}`;
    if (mobileNav)
      mobileNav.innerHTML = `
      <a href="javascript:void(0)" onclick="navigateTo('login')">${t("nav_login")}</a>
      <button onclick="toggleLanguage()" class="lang-toggle-btn" style="background:none;border:none;cursor:pointer;font-size:1rem;font-family:inherit;text-align:left;padding:.6rem .75rem;color:var(--slate-700)">${t("lang_toggle")}</button>`;
  }
  lucide.createIcons();
}

function setActiveNav(page) {
  document
    .querySelectorAll(".nav-links a[data-page], .mobile-menu a[data-page]")
    .forEach((a) => {
      a.classList.toggle("active", a.dataset.page === page);
    });
}

function updateNavText() {
  const map = {
    home: "nav_home",
    properties: "nav_properties",
    contact: "nav_contact",
  };
  document
    .querySelectorAll(".nav-links a[data-page], .mobile-menu a[data-page]")
    .forEach((a) => {
      const key = map[a.dataset.page];
      if (key) a.textContent = t(key);
    });
  // footer
  const tagline = document.querySelector(".footer-tagline");
  if (tagline) tagline.textContent = t("footer_tagline");
  const copy = document.querySelector(".footer-copy");
  if (copy)
    copy.innerHTML = `© <span id="footer-year">${new Date().getFullYear()}</span> Dani Property. ${t("footer_rights")}`;
  // whatsapp tooltip
  const tooltip = document.querySelector(".whatsapp-tooltip");
  if (tooltip) tooltip.textContent = t("wa_tooltip");
}

// ── Router ──
function navigateTo(page, id = null) {
  currentPage = page;
  if (id) window._currentDetailId = id;
  const content = document.getElementById("app-content");
  window.scrollTo(0, 0);
  updateAdminNav();

  if (page === "admin" && !isAdminLoggedIn) {
    navigateTo("login");
    return;
  }

  const map = {
    home: renderHome,
    properties: renderListing,
    details: () => renderDetails(id),
    contact: renderContact,
    admin: renderAdmin,
    login: renderLogin,
  };
  content.innerHTML = (map[page] || renderHome)();
  lucide.createIcons();
  setActiveNav(page);
  document.getElementById("mobile-menu").classList.add("hidden");
  updateNavText();
  // init detail map if needed
  if (page === "details" && id) {
    const p = properties.find((item) => item.id == id);
    if (p && p.latitude && p.longitude) {
      setTimeout(() => initDetailMap(p.latitude, p.longitude, p.location), 80);
    }
  }
}

// ── Templates ──

function renderLogin() {
  return `
    <div class="login-wrap page-transition">
      <div class="login-card">
        <h2>${t("login_title")}</h2>
        <form onsubmit="handleLogin(event)">
          <div class="form-group">
            <label class="form-label">${t("login_user_label")}</label>
            <input type="text" id="login_user" required placeholder="${t("login_user_placeholder")}">
          </div>
          <div class="form-group">
            <label class="form-label">${t("login_pass_label")}</label>
            <input type="password" id="login_pass" required placeholder="${t("login_pass_placeholder")}">
          </div>
          <button type="submit" class="btn btn-dark btn-full btn-lg" style="margin-top:.5rem">${t("login_btn")}</button>
        </form>
      </div>
    </div>`;
}

function renderHome() {
  const locations = [...new Set(properties.map((p) => p.location))];
  return `
    <section class="page-transition">
      <div class="hero">
        <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80" class="hero-img" alt="Hero">
        <div class="hero-body">
          <h1>${t("hero_title")}</h1>
          <p>${t("hero_subtitle")}</p>
          <div class="hero-search">
            <input type="text" id="hs-keyword" placeholder="${t("hero_search_placeholder")}">
            <select id="hs-location">
              <option value="">${t("hero_all_locations")}</option>
              ${locations.map((l) => `<option value="${l}">${l}</option>`).join("")}
            </select>
            <button onclick="heroSearch()">
              <i data-lucide="search" style="width:16px;height:16px"></i> ${t("hero_search_btn")}
            </button>
          </div>
          <button onclick="navigateTo('properties')" class="btn btn-primary btn-lg">${t("hero_browse_btn")}</button>
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">${currentLang === "hi" ? "विशेष संपत्तियाँ" : "Featured Properties"}</h2>
        <div class="grid-3">
          ${properties
            .slice(0, 3)
            .map((p) => renderPropertyCard(p))
            .join("")}
        </div>
      </div>
    </section>`;
}

function heroSearch() {
  const keyword = document.getElementById("hs-keyword").value;
  const location = document.getElementById("hs-location").value;
  navigateTo("properties");
  // slight delay so listing renders first
  setTimeout(() => applyFilters(keyword, location), 50);
}

function renderPropertyCard(p) {
  const NO_IMG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='800' height='600' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%2394a3b8'%3ENo Image%3C/text%3E%3C/svg%3E`;
  const images = getPropImages(p);
  const img = images[0] || NO_IMG;
  const title = getPropText(p.title);
  const amenities = (p.amenities || [])
    .slice(0, 3)
    .map((a) => `<span class="amenity-tag">${a}</span>`)
    .join("");
  return `
    <div class="property-card" onclick="navigateTo('details', ${p.id})">
      <div class="card-img">
        <img src="${img}" alt="${title}" loading="lazy">
        <span class="card-badge">${t("card_badge")}</span>
      </div>
      <div class="card-body">
        <p class="card-price">${p.price}</p>
        <h3 class="card-title">${title}</h3>
        <p class="card-loc"><i data-lucide="map-pin"></i> ${p.location}</p>
        ${amenities ? `<div class="card-amenities">${amenities}</div>` : ""}
        <div class="card-footer">
          <span>${images.length} ${t("card_photos")}</span>
          <span class="view-link">${t("card_view")}</span>
        </div>
      </div>
    </div>`;
}

function renderListing() {
  const locations = [...new Set(properties.map((p) => p.location))];
  return `
    <div class="section page-transition">
      <h1 style="font-size:2rem;font-weight:700;margin-bottom:1.5rem">${t("listing_title")}</h1>
      <div class="filters-bar">
        <div class="filter-group">
          <label>${t("filter_search_label")}</label>
          <input type="text" id="f-keyword" placeholder="${t("filter_search_placeholder")}" oninput="filterProperties()">
        </div>
        <div class="filter-group">
          <label>${t("filter_location_label")}</label>
          <select id="f-location" onchange="filterProperties()">
            <option value="">${t("filter_all_locations")}</option>
            ${locations.map((l) => `<option value="${l}">${l}</option>`).join("")}
          </select>
        </div>
        <div class="filter-group">
          <label>${t("filter_min_label")}</label>
          <input type="number" id="f-min" placeholder="e.g. 1" min="0" step="0.1" oninput="filterProperties()">
        </div>
        <div class="filter-group">
          <label>${t("filter_max_label")}</label>
          <input type="number" id="f-max" placeholder="e.g. 5" min="0" step="0.1" oninput="filterProperties()">
        </div>
        <button class="btn btn-secondary" onclick="resetFilters()">${t("filter_reset")}</button>
      </div>
      <div id="listing-grid" class="grid-3">
        ${properties.map((p) => renderPropertyCard(p)).join("")}
      </div>
    </div>`;
}

function applyFilters(keyword = "", location = "") {
  if (document.getElementById("f-keyword"))
    document.getElementById("f-keyword").value = keyword;
  if (document.getElementById("f-location"))
    document.getElementById("f-location").value = location;
  filterProperties();
}

function filterProperties() {
  const keyword = (
    document.getElementById("f-keyword")?.value || ""
  ).toLowerCase();
  const location = document.getElementById("f-location")?.value || "";
  const min = parseFloat(document.getElementById("f-min")?.value) || 0;
  const max = parseFloat(document.getElementById("f-max")?.value) || Infinity;

  const filtered = properties.filter((p) => {
    const priceNum = parseFloat(p.price.replace(/[^0-9.]/g, "")) || 0;
    const titleStr = getPropText(p.title).toLowerCase();
    const matchKeyword =
      !keyword ||
      titleStr.includes(keyword) ||
      p.location.toLowerCase().includes(keyword);
    const matchLocation = !location || p.location === location;
    const matchPrice = priceNum >= min && priceNum <= max;
    return matchKeyword && matchLocation && matchPrice;
  });

  const grid = document.getElementById("listing-grid");
  if (!grid) return;
  grid.innerHTML = filtered.length
    ? filtered.map((p) => renderPropertyCard(p)).join("")
    : `<div class="no-results" style="grid-column:1/-1">${t("no_results")}</div>`;
  lucide.createIcons();
}

function resetFilters() {
  ["f-keyword", "f-min", "f-max"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  const loc = document.getElementById("f-location");
  if (loc) loc.value = "";
  filterProperties();
}

function renderDetails(id) {
  const p = properties.find((item) => item.id == id);
  if (!p)
    return `<div style="padding:5rem;text-align:center">${t("property_not_found")}</div>`;
  const NO_IMG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='800' height='600' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%2394a3b8'%3ENo Image%3C/text%3E%3C/svg%3E`;
  const images = getPropImages(p).length ? getPropImages(p) : [NO_IMG];
  const title = getPropText(p.title);
  const description = getPropText(p.description);
  const amenities = (p.amenities || [])
    .map((a) => `<span class="amenity-pill">${a}</span>`)
    .join("");
  const dots = images
    .map(
      (_, i) =>
        `<div class="dot${i === 0 ? " active" : ""}" onclick="scrollToSlide(${i})"></div>`,
    )
    .join("");
  const thumbs = images
    .map(
      (img, i) =>
        `<img src="${img}" class="thumb${i === 0 ? " active" : ""}" onclick="scrollToSlide(${i})" alt="Photo ${i + 1}" loading="lazy">`,
    )
    .join("");

  return `
    <div class="section page-transition">
      <div class="details-grid">
        <div>
          <div class="slider-wrap">
            <div id="slider" class="slider-track" onscroll="onSliderScroll(this, ${images.length})">
              ${images.map((img) => `<div class="slider-item"><img src="${img}" alt="${title}" loading="lazy"></div>`).join("")}
            </div>
            <button class="slider-btn prev" onclick="moveSlider(-1)" aria-label="Previous"><i data-lucide="chevron-left"></i></button>
            <button class="slider-btn next" onclick="moveSlider(1)" aria-label="Next"><i data-lucide="chevron-right"></i></button>
            <div class="slider-dots" id="slider-dots">${dots}</div>
          </div>
          <div class="thumbnails" id="thumbnails">${thumbs}</div>

          <div class="details-meta">
            <div>
              <h1 class="details-info">${title}</h1>
              <p class="details-loc"><i data-lucide="map-pin"></i> ${p.location}</p>
            </div>
            <p class="details-price">${p.price}</p>
          </div>

          <div class="info-card">
            <h3>${t("desc_heading")}</h3>
            <p>${description}</p>
          </div>

          ${
            amenities
              ? `
          <div class="info-card">
            <h3>${t("amenities_heading")}</h3>
            <div class="amenities-list">${amenities}</div>
          </div>`
              : ""
          }

          ${
            p.latitude && p.longitude
              ? `
          <div class="detail-map-card">
            <h3>📍 Location on Map</h3>
            <div id="detail-map"></div>
          </div>`
              : ""
          }
        </div>

        <div>
          <div class="enquiry-card">
            <h3>${t("enquire_heading")}</h3>
            <form onsubmit="handleInquiry(event, '${title}', '${p.location}')">
              <div class="form-group">
                <input type="text" id="iq_name" required placeholder="${t("iq_name_placeholder")}">
              </div>
              <div class="form-group">
                <input type="tel" id="iq_mobile" required placeholder="${t("iq_mobile_placeholder")}">
              </div>
              <div class="form-group">
                <textarea id="iq_msg" rows="3" placeholder="${t("iq_msg_placeholder")}"></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-full btn-lg">
                <i data-lucide="message-circle" style="width:18px;height:18px"></i> ${t("enquire_btn")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>`;
}

function renderContact() {
  return `
    <div class="section page-transition">
      <div style="text-align:center;margin-bottom:3rem">
        <h1 style="font-size:2.25rem;font-weight:700;margin-bottom:.75rem">${t("contact_title")}</h1>
        <p style="color:var(--slate-500)">${t("contact_subtitle")}</p>
      </div>
      <div class="contact-grid">
        <div class="contact-info">
          <div class="contact-item">
            <div class="contact-icon"><i data-lucide="map-pin"></i></div>
            <div><h3>${t("contact_visit")}</h3><p>${t("contact_visit_addr")}</p></div>
          </div>
          <div class="contact-item">
            <div class="contact-icon"><i data-lucide="phone"></i></div>
            <div><h3>${t("contact_call")}</h3><p>+91 89558 51946</p></div>
          </div>
          <div class="contact-item">
            <div class="contact-icon"><i data-lucide="mail"></i></div>
            <div><h3>${t("contact_email")}</h3><p>info@eliteestates.com</p></div>
          </div>
        </div>
        <div class="contact-form-card">
          <form onsubmit="handleContactForm(event)">
            <div class="form-group">
              <input type="text" id="c_name" required placeholder="${t("contact_name_placeholder")}">
            </div>
            <div class="form-group">
              <input type="tel" id="c_mobile" required placeholder="${t("contact_mobile_placeholder")}">
            </div>
            <div class="form-group">
              <textarea id="c_msg" rows="4" placeholder="${t("contact_msg_placeholder")}"></textarea>
            </div>
            <button type="submit" class="btn btn-dark btn-full btn-lg">${t("contact_send_btn")}</button>
          </form>
        </div>
      </div>
    </div>`;
}

function renderAdmin() {
  return `
    <div class="section page-transition">
      <div class="admin-header">
        <h1>${t("admin_title")}</h1>
        <button onclick="showAddModal()" class="btn btn-primary" style="display:flex;align-items:center;gap:.4rem">
          <i data-lucide="plus" style="width:18px;height:18px"></i> ${t("admin_add_btn")}
        </button>
      </div>
      <div class="admin-table-wrap">
        <table>
          <thead>
            <tr>
              <th>${t("admin_col_property")}</th>
              <th>${t("admin_col_price")}</th>
              <th class="td-actions">${t("admin_col_actions")}</th>
            </tr>
          </thead>
          <tbody>
            ${properties
              .map(
                (p) => `
              <tr>
                <td>
                  <div class="td-prop">
                    <img src="${getPropImages(p)[0] || `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect width='100' height='100' fill='%23e2e8f0'/%3E%3C/svg%3E`}" class="td-thumb" alt="${getPropText(p.title)}">
                    <span style="font-weight:600">${getPropText(p.title)}</span>
                  </div>
                </td>
                <td class="td-price">${p.price}</td>
                <td class="td-actions">
                  <button onclick="editProperty(${p.id})" class="icon-btn edit" aria-label="Edit"><i data-lucide="edit-2"></i></button>
                  <button onclick="deleteProperty(${p.id})" class="icon-btn del" aria-label="Delete"><i data-lucide="trash-2"></i></button>
                </td>
              </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div id="admin-modal" class="admin-modal-backdrop hidden">
      <div class="modal-overlay" onclick="closeAdminModal()"></div>
      <div class="admin-modal-box">
        <h3 id="modal-title">${t("admin_modal_add")}</h3>
        <form id="property-form" onsubmit="saveProperty(event)">
          <input type="hidden" id="p_id">
          <div class="form-group">
            <label class="form-label">${t("admin_title_label")}</label>
            <input type="text" id="p_title" required placeholder="${t("admin_title_placeholder")}">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">${t("admin_price_label")}</label>
              <input type="text" id="p_price" required placeholder="${t("admin_price_placeholder")}">
            </div>
            <div class="form-group">
              <label class="form-label">${t("admin_location_label")}</label>
              <input type="text" id="p_location" required placeholder="${t("admin_location_placeholder")}">
            </div>
          </div>
          <input type="hidden" id="p_lat">
          <input type="hidden" id="p_lng">
          <div class="form-group">
            <label class="form-label">📍 Map Location <span class="map-hint">(click map or drag marker to set)</span></label>
            <div class="map-controls">
              <button type="button" class="btn-locate" id="btn-locate" onclick="useMyLocation()">
                <span class="spinner" id="locate-spinner" style="display:none"></span>
                <span id="locate-icon">📍</span> Use My Current Location
              </button>
              <span class="map-status" id="map-status"></span>
            </div>
            <div id="property-map-picker"></div>
            <p class="map-hint">Address auto-fills from map selection.</p>
          </div>
          <div class="form-group">
            <label class="form-label">${t("admin_amenities_label")}</label>
            <input type="text" id="p_amenities" placeholder="${t("admin_amenities_placeholder")}">
          </div>
          <div class="form-group">
            <label class="form-label">${t("admin_images_label")} <span id="img-count" class="img-count-badge">0 added</span></label>
            <div id="img-dropzone" class="img-dropzone"
              ondragover="event.preventDefault();this.classList.add('drag-over')"
              ondragleave="this.classList.remove('drag-over')"
              ondrop="handleDrop(event)">
              <i data-lucide="image-plus" style="width:32px;height:32px;color:var(--slate-400)"></i>
              <p>${t("admin_images_drop")} <label for="p_images_input" class="upload-link">${t("admin_images_browse")}</label></p>
              <p style="font-size:.8rem;color:var(--slate-400)">${t("admin_images_hint")}</p>
              <input type="file" id="p_images_input" multiple accept="image/*" onchange="addFiles(this.files)" class="hidden">
            </div>
            <div id="image-previews" class="image-previews-grid"></div>
          </div>
          <div class="form-group">
            <label class="form-label">${t("admin_desc_label")}</label>
            <textarea id="p_desc" rows="4" required placeholder="${t("admin_desc_placeholder")}"></textarea>
          </div>
          <div class="modal-actions">
            <button type="button" onclick="closeAdminModal()" class="btn btn-secondary">${t("admin_cancel_btn")}</button>
            <button type="submit" class="btn btn-primary">${t("admin_save_btn")}</button>
          </div>
        </form>
      </div>
    </div>`;
}

// ── Logic ──

function handleLogin(e) {
  e.preventDefault();
  const u = document.getElementById("login_user").value;
  const p = document.getElementById("login_pass").value;
  if (u === ADMIN_CREDENTIALS.user && p === ADMIN_CREDENTIALS.pass) {
    isAdminLoggedIn = true;
    sessionStorage.setItem("isAdmin", "true");
    navigateTo("admin");
  } else {
    alert("Invalid credentials!");
  }
}

function handleLogout() {
  isAdminLoggedIn = false;
  sessionStorage.removeItem("isAdmin");
  navigateTo("home");
}

function handleInquiry(e, title, loc) {
  e.preventDefault();
  const n = document.getElementById("iq_name")?.value || t("wa_client");
  const m = document.getElementById("iq_mobile")?.value || "N/A";
  const msg = document.getElementById("iq_msg")?.value || t("wa_interested");
  const waMsg = `Hello,\n${t("wa_client")}: ${n}\n${t("wa_mobile")}: ${m}\n${t("wa_property")}: ${title}\n${t("wa_location_label")}: ${loc}\n\n${t("wa_message")}: ${msg}`;
  showSuccessModal();
  setTimeout(() => {
    window.open(
      `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(waMsg)}`,
      "_blank",
    );
    closeModal();
  }, 1200);
}

function handleContactForm(e) {
  e.preventDefault();
  const n = document.getElementById("c_name")?.value || t("wa_client");
  const m = document.getElementById("c_mobile")?.value || "N/A";
  const msg = document.getElementById("c_msg")?.value || t("wa_general");
  const waMsg = `Hello,\n${t("wa_client")}: ${n}\n${t("wa_mobile")}: ${m}\n\n${t("wa_message")}: ${msg}`;
  showSuccessModal();
  setTimeout(() => {
    window.open(
      `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(waMsg)}`,
      "_blank",
    );
    closeModal();
  }, 1200);
}

function showSuccessModal() {
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-content");
  if (content)
    content.innerHTML = `
    <div class="modal-icon"><i data-lucide="check-circle"></i></div>
    <h3>${t("modal_connecting")}</h3>
    <p>${t("modal_redirecting")}</p>`;
  if (modal) modal.classList.remove("hidden");
  lucide.createIcons();
}

function closeModal() {
  document.getElementById("modal")?.classList.add("hidden");
}

// ── Slider ──
function moveSlider(dir) {
  const slider = document.getElementById("slider");
  if (!slider) return;
  slider.scrollBy({ left: dir * slider.offsetWidth, behavior: "smooth" });
}

function scrollToSlide(index) {
  const slider = document.getElementById("slider");
  if (!slider) return;
  slider.scrollTo({ left: index * slider.offsetWidth, behavior: "smooth" });
}

function onSliderScroll(el, total) {
  const index = Math.round(el.scrollLeft / el.offsetWidth);
  // update dots
  document
    .querySelectorAll("#slider-dots .dot")
    .forEach((d, i) => d.classList.toggle("active", i === index));
  // update thumbnails
  document
    .querySelectorAll("#thumbnails .thumb")
    .forEach((t, i) => t.classList.toggle("active", i === index));
}

// ── Admin ──
function showAddModal() {
  uploadedImagesBase64 = [];
  document.getElementById("modal-title").innerText = t("admin_modal_add");
  document.getElementById("property-form").reset();
  document.getElementById("image-previews").innerHTML = "";
  document.getElementById("p_id").value = "";
  document.getElementById("admin-modal").classList.remove("hidden");
  updateImgCount();
  lucide.createIcons();
  // init map after modal is visible
  setTimeout(() => initPickerMap(), 50);
}

function closeAdminModal() {
  document.getElementById("admin-modal")?.classList.add("hidden");
  destroyPickerMap();
}

function editProperty(id) {
  const p = properties.find((item) => item.id == id);
  if (!p) return;
  showAddModal();
  document.getElementById("modal-title").innerText = t("admin_modal_edit");
  document.getElementById("p_id").value = p.id;
  document.getElementById("p_title").value = getPropText(p.title);
  document.getElementById("p_price").value = p.price;
  document.getElementById("p_location").value = p.location;
  document.getElementById("p_desc").value = getPropText(p.description);
  document.getElementById("p_amenities").value = (p.amenities || []).join(", ");
  uploadedImagesBase64 = [...getPropImages(p)];
  renderImagePreviews();
  updateImgCount();
  // restore map position if coords exist
  if (p.latitude && p.longitude) {
    setTimeout(() => {
      setPickerMarker(p.latitude, p.longitude, false);
      document.getElementById("p_lat").value = p.latitude;
      document.getElementById("p_lng").value = p.longitude;
    }, 120);
  }
}

function saveProperty(e) {
  e.preventDefault();
  const id = document.getElementById("p_id").value;
  const amenitiesRaw = document.getElementById("p_amenities").value;
  const amenities = amenitiesRaw
    ? amenitiesRaw
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean)
    : [];
  const titleVal = document.getElementById("p_title").value;
  const descVal = document.getElementById("p_desc").value;
  const lat = parseFloat(document.getElementById("p_lat").value) || null;
  const lng = parseFloat(document.getElementById("p_lng").value) || null;
  const existing = id ? properties.find((p) => p.id == id) : null;
  const titleData =
    existing && typeof existing.title === "object"
      ? { ...existing.title, en: titleVal }
      : titleVal;
  const descData =
    existing && typeof existing.description === "object"
      ? { ...existing.description, en: descVal }
      : descVal;
  const data = {
    id: id ? parseInt(id) : Date.now(),
    title: titleData,
    price: document.getElementById("p_price").value,
    location: document.getElementById("p_location").value,
    latitude: lat,
    longitude: lng,
    images: uploadedImagesBase64,
    description: descData,
    amenities,
  };
  properties = id
    ? properties.map((p) => (p.id == id ? data : p))
    : [data, ...properties];
  localStorage.setItem("properties", JSON.stringify(properties));
  closeAdminModal();
  navigateTo("admin");
}

function deleteProperty(id) {
  if (confirm(t("admin_delete_confirm"))) {
    properties = properties.filter((p) => p.id != id);
    localStorage.setItem("properties", JSON.stringify(properties));
    navigateTo("admin");
  }
}

async function addFiles(fileList) {
  for (const file of Array.from(fileList)) {
    const base64 = await toBase64(file);
    uploadedImagesBase64.push(base64);
  }
  renderImagePreviews();
  updateImgCount();
  // reset input so same file can be re-added if needed
  document.getElementById("p_images_input").value = "";
}

async function handleDrop(e) {
  e.preventDefault();
  document.getElementById("img-dropzone").classList.remove("drag-over");
  await addFiles(e.dataTransfer.files);
}

function removeImage(index) {
  uploadedImagesBase64.splice(index, 1);
  renderImagePreviews();
  updateImgCount();
}

function setMainImage(index) {
  if (index === 0) return;
  const [img] = uploadedImagesBase64.splice(index, 1);
  uploadedImagesBase64.unshift(img);
  renderImagePreviews();
}

function renderImagePreviews() {
  const container = document.getElementById("image-previews");
  if (!container) return;
  container.innerHTML = uploadedImagesBase64
    .map(
      (src, i) => `
    <div class="img-preview-item${i === 0 ? " is-main" : ""}">
      <img src="${src}" alt="Preview ${i + 1}">
      ${i === 0 ? '<span class="img-main-badge">Cover</span>' : `<button type="button" class="img-set-main" onclick="setMainImage(${i})" title="Set as cover">★</button>`}
      <button type="button" class="img-remove-btn" onclick="removeImage(${i})" aria-label="Remove image">
        <i data-lucide="x" style="width:12px;height:12px"></i>
      </button>
    </div>`,
    )
    .join("");
  lucide.createIcons();
}

function updateImgCount() {
  const badge = document.getElementById("img-count");
  if (badge) badge.textContent = `${uploadedImagesBase64.length} added`;
}

const toBase64 = (file) =>
  new Promise((res, rej) => {
    const r = new FileReader();
    r.readAsDataURL(file);
    r.onload = () => res(r.result);
    r.onerror = rej;
  });

function toggleMobileMenu() {
  document.getElementById("mobile-menu")?.classList.toggle("hidden");
}

// ── Init ──
window.onload = () => {
  document.getElementById("footer-year").textContent = new Date().getFullYear();
  navigateTo("home");
  window.addEventListener("scroll", () => {
    document
      .getElementById("main-nav")
      ?.classList.toggle("scrolled", window.scrollY > 10);
  });
};

// ── Map: Picker (Admin Modal) ──
let _pickerMap = null;
let _pickerMarker = null;

function initPickerMap() {
  const el = document.getElementById("property-map-picker");
  if (!el) return;
  // destroy previous instance if any
  destroyPickerMap();

  _pickerMap = L.map("property-map-picker", { zoomControl: true }).setView(
    [20.5937, 78.9629],
    5,
  );
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  }).addTo(_pickerMap);

  _pickerMap.on("click", (e) => {
    setPickerMarker(e.latlng.lat, e.latlng.lng, true);
  });
}

function destroyPickerMap() {
  if (_pickerMap) {
    _pickerMap.remove();
    _pickerMap = null;
    _pickerMarker = null;
  }
}

function setPickerMarker(lat, lng, doReverseGeocode = true) {
  if (!_pickerMap) return;
  if (_pickerMarker) {
    _pickerMarker.setLatLng([lat, lng]);
  } else {
    _pickerMarker = L.marker([lat, lng], { draggable: true }).addTo(_pickerMap);
    _pickerMarker.on("dragend", (e) => {
      const pos = e.target.getLatLng();
      document.getElementById("p_lat").value = pos.lat;
      document.getElementById("p_lng").value = pos.lng;
      if (doReverseGeocode || true) reverseGeocode(pos.lat, pos.lng);
    });
  }
  _pickerMap.setView([lat, lng], 15);
  document.getElementById("p_lat").value = lat;
  document.getElementById("p_lng").value = lng;
  if (doReverseGeocode) reverseGeocode(lat, lng);
}

async function reverseGeocode(lat, lng) {
  setMapStatus("loading", "Fetching address...");
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      { headers: { "Accept-Language": "en" } },
    );
    const data = await res.json();
    if (data && data.display_name) {
      const addr = data.address || {};
      // Build a concise address: suburb/neighbourhood, city, state
      const parts = [
        addr.suburb || addr.neighbourhood || addr.village || addr.town,
        addr.city || addr.county,
        addr.state,
      ].filter(Boolean);
      const shortAddr = parts.length
        ? parts.join(", ")
        : data.display_name.split(",").slice(0, 3).join(",").trim();
      const locInput = document.getElementById("p_location");
      if (locInput) locInput.value = shortAddr;
      setMapStatus("success", "✓ Address updated");
    } else {
      setMapStatus("error", "Address not found");
    }
  } catch {
    setMapStatus("error", "Could not fetch address");
  }
}

function setMapStatus(type, msg) {
  const el = document.getElementById("map-status");
  if (!el) return;
  el.className =
    "map-status" +
    (type === "error" ? " error" : type === "success" ? " success" : "");
  el.innerHTML =
    type === "loading" ? `<span class="spinner"></span> ${msg}` : msg;
  if (type === "success")
    setTimeout(() => {
      if (el) el.textContent = "";
    }, 3000);
}

function useMyLocation() {
  if (!navigator.geolocation) {
    setMapStatus("error", "Geolocation not supported by your browser.");
    return;
  }
  const btn = document.getElementById("btn-locate");
  const spinner = document.getElementById("locate-spinner");
  const icon = document.getElementById("locate-icon");
  if (btn) btn.disabled = true;
  if (spinner) spinner.style.display = "inline-block";
  if (icon) icon.style.display = "none";
  setMapStatus("loading", "Detecting location...");

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      if (btn) btn.disabled = false;
      if (spinner) spinner.style.display = "none";
      if (icon) icon.style.display = "inline";
      setPickerMarker(pos.coords.latitude, pos.coords.longitude, true);
    },
    (err) => {
      if (btn) btn.disabled = false;
      if (spinner) spinner.style.display = "none";
      if (icon) icon.style.display = "inline";
      const msgs = {
        1: "Location permission denied. Please allow access in browser settings.",
        2: "Location unavailable. Try again.",
        3: "Location request timed out.",
      };
      setMapStatus("error", msgs[err.code] || "Could not get location.");
    },
    { timeout: 10000, enableHighAccuracy: true },
  );
}

// ── Map: Detail Page ──
let _detailMap = null;

function initDetailMap(lat, lng, label) {
  const el = document.getElementById("detail-map");
  if (!el) return;
  if (_detailMap) {
    _detailMap.remove();
    _detailMap = null;
  }

  _detailMap = L.map("detail-map", {
    zoomControl: true,
    scrollWheelZoom: false,
  }).setView([lat, lng], 15);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  }).addTo(_detailMap);

  L.marker([lat, lng])
    .addTo(_detailMap)
    .bindPopup(`<strong>${label}</strong>`)
    .openPopup();
}
