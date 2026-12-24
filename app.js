/* ============================================================
   Aurelia Estates — Single-Config Customizable Concept Demo
   Edit SITE_CONFIG below to re-brand for any agency in 60s.
   ============================================================ */

const SITE_CONFIG = {
  brandName: "Aurelia",
  brandTag: "ESTATES · BHOPAL",
  city: "Bhopal",
  phoneDisplay: "+91 00000 00000",
  whatsappDigits: "", // Leave blank in demo mode; e.g. "9198XXXXXXXX" when deploying live
  email: "hello@aurelia-concept.example",
  address: "Suite 402, Kolar–Bawadia Corridor, Bhopal, MP",
};

// All properties below are ORIGINAL FICTIONAL CONCEPT LISTINGS (illustrative demo data only).
const LISTINGS = [
  {
    id: "concept-villa-salaiya",
    title: "Salaiya Garden Villas",
    category: "duplex",
    locality: "Salaiya",
    priceLakhs: 145,
    priceLabel: "₹1.45 Cr",
    status: "Featured Concept",
    image: "./assets/hero-villa.jpg",
    area: "2,200 – 2,900 sq.ft.",
    config: "4 BHK Signature Villa",
    approval: "RERA / Gated Concept",
    possession: "Illustrative Sample",
    summary: "Limestone-and-teak signature villas with private courtyard lawns, covered driveway, and warm evening architectural lighting.",
    description:
      "An editorial showcase for luxury villa communities near Salaiya, Misrod & Katara Hills where visual storytelling directly elevates perceived value and booking velocity.",
    highlights: [
      "Private courtyard garden framing indoor-outdoor living spaces",
      "Natural stone, warm timber soffits & tall energy-efficient glazing",
      "Gated perimeter with curated street-tree canopy & CCTV layout",
      "Built for seamless pairing with 30-second vertical property Reels"
    ]
  },
  {
    id: "concept-plot-kolar",
    title: "Kolar Crest Enclave",
    category: "plots",
    locality: "Kolar Road",
    priceLakhs: 38,
    priceLabel: "₹38 L",
    status: "Concept · Plots",
    image: "./assets/plotted-colony.jpg",
    area: "1,200 – 1,800 sq.ft.",
    config: "Residential Plots",
    approval: "RERA / TNCP Format",
    possession: "Illustrative Sample",
    summary: "Wide-road gated residential layout planned for custom family duplexes near daily essentials.",
    description:
      "A fictional concept showcase illustrating how plotted colonies can present road widths, facing options, and clear approval checkpoints directly to buyers—without sending traffic back to aggregator portals.",
    highlights: [
      "Simulated 30 ft & 40 ft internal paved avenues with LED street lighting",
      "Landscaped central green pocket and perimeter boundary wall",
      "Dedicated underground drainage & power-duct planning",
      "Customizable slot for live MP RERA number & layout PDF download"
    ]
  },
  {
    id: "concept-apt-bawadia",
    title: "Veranda Heights",
    category: "apartments",
    locality: "Bawadia Kalan",
    priceLakhs: 112,
    priceLabel: "₹1.12 Cr",
    status: "Concept · Tower",
    image: "./assets/apartment.jpg",
    area: "1,850 – 2,400 sq.ft.",
    config: "3 & 4 BHK Residences",
    approval: "RERA / High-Rise Sample",
    possession: "Illustrative Sample",
    summary: "Low-density boutique apartments with timber louvers, planted balconies & podium amenities.",
    description:
      "Designed for premium Bawadia Kalan / E-8 apartment launches where buyers expect elevated digital polish matching ₹1 Cr+ pricing.",
    highlights: [
      "Only 4 residences per floor with wide planted sit-out balconies",
      "Curated podium lounge, fitness studio & EV basement bays",
      "Warm facade lighting concept designed for Reels & hero showcases",
      "Direct brochure & floor-plan inquiry trigger without form fatigue"
    ]
  },
  {
    id: "concept-farm-ratibad",
    title: "Banyan Meadow Retreat",
    category: "farmland",
    locality: "Ratibad",
    priceLakhs: 54,
    priceLabel: "₹54 L",
    status: "Concept · Farmhouse",
    image: "./assets/farmhouse.jpg",
    area: "5,000 – 10,000 sq.ft.",
    config: "Gated Farm Plots",
    approval: "Diversion Checklist Slot",
    possession: "Illustrative Sample",
    summary: "Lush weekend-home estate parcels surrounded by mature trees along the green western belt.",
    description:
      "Shows farmland sellers how to solve the 'empty dirt plot' hesitation by pairing realistic concept architecture with clear utility and approach-road disclosures.",
    highlights: [
      "Fenced individual plots with planned water & 3-phase power points",
      "Concept single-storey pavilion visual helps buyers picture finished living",
      "Pergola garden & tree-lined gravel drive aesthetic",
      "Dedicated slot for land-diversion & Gram Panchayat / TNCP notes"
    ]
  },
  {
    id: "concept-comm-hoshangabad",
    title: "Narmada Boulevard Plaza",
    category: "commercial",
    locality: "Hoshangabad Road",
    priceLakhs: 95,
    priceLabel: "₹95 L",
    status: "Concept · Retail",
    image: "./assets/commercial.jpg",
    area: "450 – 1,200 sq.ft.",
    config: "High-Street Retail",
    approval: "Commercial Spec Sample",
    possession: "Illustrative Sample",
    summary: "Double-height boulevard retail storefronts crafted for clinics, cafés & boutique showrooms.",
    description:
      "Tailored for mid-size commercial plaza developers aiming to attract investors with crisp frontage visuals, parking ratios, and clear yield positioning.",
    highlights: [
      "Double-height glazing facing a wide landscaped pedestrian promenade",
      "Visitor surface parking with separate service access",
      "Ideal positioning for medical diagnostics, banks & lifestyle retail",
      "One-click WhatsApp pitch deck request for investor leads"
    ]
  }
];

const GUIDES = [
  {
    tag: "Legal Checklist",
    readTime: "4 min read",
    title: "RERA vs. Non-RERA Plots: What Every Bhopal Buyer Checks First",
    excerpt: "How to read MP RERA registration numbers, verify layout areas, and avoid stalled colony promises before paying token money.",
    body: `
      <p>Before booking any plot or flat in Madhya Pradesh, verifying the project's registration on the official <strong>MP RERA</strong> portal protects you against undocumented delays and altered layout plans.</p>
      <h4>3 Checks That Take 5 Minutes</h4>
      <ul>
        <li><strong>Match the promoter &amp; khasra area:</strong> Confirm the builder name and total land area on the RERA listing match the printed brochure.</li>
        <li><strong>Check validity &amp; completion dates:</strong> Compare the advertised possession timeline against the registered end date.</li>
        <li><strong>Verify escrow &amp; bank approvals:</strong> Projects approved by major public-sector banks typically complete stricter title-chain checks.</li>
      </ul>
      <p><em>Publishing short, trustworthy buyer guides like this helps local agencies rank organically on Google instead of buying every lead from aggregator portals.</em></p>
    `
  },
  {
    tag: "Corridor Guide",
    readTime: "5 min read",
    title: "Kolar Road vs. Bawadia Kalan: Choosing Your Growth Belt",
    excerpt: "A clear comparison of ticket sizes, buyer profiles, school proximity, and long-term appreciation drivers across South Bhopal.",
    body: `
      <p>Both corridors attract strong family demand, yet they serve slightly different budgets and property styles:</p>
      <h4>Bawadia Kalan</h4>
      <ul>
        <li>Best suited for upscale 3–4 BHK towers, boutique gated societies, and higher-ticket duplex buyers.</li>
        <li>Strong connectivity toward Arera Colony, Hoshangabad Road, and established retail/healthcare hubs.</li>
      </ul>
      <h4>Kolar Road</h4>
      <ul>
        <li>Wider entry-point spectrum—from mid-segment plots and duplexes to larger farmhouse pockets on outer stretches.</li>
        <li>Appeals to end-users looking for larger floorplates and growing arterial road infrastructure.</li>
      </ul>
    `
  },
  {
    tag: "Farmhouse Buying",
    readTime: "4 min read",
    title: "Farm Plot Due Diligence: Diversion, Water & Approach Roads",
    excerpt: "Empty land looks simple online. Use this field checklist around Ratibad, Neelbad, and Sehore Road to prevent expensive surprises.",
    body: `
      <p>Farmhouse plots require a different checklist than urban residential colonies:</p>
      <ul>
        <li><strong>Land-use status:</strong> Verify whether the parcel is diverted or agricultural, and confirm permitted construction norms.</li>
        <li><strong>Approach road width:</strong> Visit after rain if possible—ensure a legal, motorable road of adequate width reaches the plot gate.</li>
        <li><strong>Water &amp; electricity:</strong> Ask for written confirmation of borewell/water table status and 3-phase power line proximity.</li>
      </ul>
    `
  },
  {
    tag: "Investor Playbook",
    readTime: "3 min read",
    title: "Commercial Retail vs. Residential Plots: Balancing Yield & Liquidity",
    excerpt: "How local investors compare rental cash flow on main-road shops against lower holding costs on gated residential land.",
    body: `
      <p><strong>Residential plots</strong> generally require lower ongoing maintenance and carry broad resale demand from end-user families—ideal for patient capital appreciation.</p>
      <p><strong>High-street commercial units</strong> can generate stronger recurring rental yield once a neighborhood matures, but depend heavily on parking access, frontage visibility, and surrounding footfall density.</p>
      <p>Comparing both side-by-side inside a clear consultation builds instant trust with serious Bhopal investors.</p>
    `
  }
];

const FAQS = [
  {
    q: "Is Aurelia Estates a real brokerage?",
    a: "No—this is a fictional concept website built as honest portfolio/spec work to demonstrate modern design, filtering, EMI tools, and WhatsApp lead capture for real estate agencies and builders."
  },
  {
    q: "How fast can this template be customized for a real Bhopal builder or broker?",
    a: "All branding, phone numbers, WhatsApp routing, email, and office details live in one SITE_CONFIG block at the top of app.js. Swapping in verified project photos, real prices, RERA numbers, and live listings can be done cleanly in under an hour."
  },
  {
    q: "Why include RERA & TNCP verification checkpoints on every card?",
    a: "Modern homebuyers research heavily before calling. Highlighting compliance upfront filters out hesitant browsers and positions your agency as transparent and trustworthy."
  },
  {
    q: "Can inquiries route directly into WhatsApp?",
    a: "Yes. Once a real WhatsApp Business number is added to SITE_CONFIG.whatsappDigits, both the property detail modal and the consultation form generate a pre-filled WhatsApp message containing the exact property name, budget, and visitor phone."
  },
  {
    q: "How does the EMI Calculator help close leads?",
    a: "Instead of losing buyers who aren't sure what a ₹75L–₹1.2 Cr home actually costs monthly, the interactive sliders let them test down payment and tenure right on the page before booking a visit."
  },
  {
    q: "Can 3D elevations and vertical Reels be embedded too?",
    a: "Absolutely. Property cards and detail modals can cleanly embed 30-second vertical Reels, drone flyovers, daylight-to-dusk 3D comparisons, and downloadable PDF brochures."
  }
];

/* ---------- Helpers ---------- */
const formatINRShort = (lakhs) => {
  if (lakhs >= 100) return `₹${(lakhs / 100).toFixed(2)} Cr`;
  return `₹${lakhs.toFixed(2)} L`;
};

const formatRupees = (amount) =>
  "₹" + Math.round(amount).toLocaleString("en-IN");

const buildWhatsAppHref = (text) => {
  if (!SITE_CONFIG.whatsappDigits) return null;
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`;
};

/* ---------- Bind Config ---------- */
document.querySelectorAll("[data-bind]").forEach((el) => {
  const key = el.dataset.bind;
  if (SITE_CONFIG[key]) el.textContent = SITE_CONFIG[key];
});

/* ---------- Sticky Header & Mobile Menu ---------- */
const header = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

const menuToggle = document.getElementById("menuToggle");
const navMobile = document.getElementById("navMobile");
menuToggle.addEventListener("click", () => {
  const open = navMobile.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  navMobile.setAttribute("aria-hidden", String(!open));
});
navMobile.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navMobile.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    navMobile.setAttribute("aria-hidden", "true");
  })
);

/* ---------- Listings Render & Filter ---------- */
const state = {
  category: "all",
  locality: "all",
  budget: 9999,
  query: ""
};

const grid = document.getElementById("listingsGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const localityFilter = document.getElementById("localityFilter");
const budgetFilter = document.getElementById("budgetFilter");
const tabButtons = document.querySelectorAll(".tab-btn");

function renderListings() {
  const q = state.query.trim().toLowerCase();
  const filtered = LISTINGS.filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.locality !== "all" && item.locality !== state.locality) return false;
    if (item.priceLakhs > state.budget) return false;
    if (q) {
      const hay = `${item.title} ${item.locality} ${item.category} ${item.config} ${item.summary}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  resultsCount.textContent = `Showing ${filtered.length} concept ${filtered.length === 1 ? "listing" : "listings"}`;

  if (!filtered.length) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  const showFeatured = filtered.length === 5 && state.category === "all" && state.locality === "all" && !q;
  emptyState.hidden = true;
  grid.innerHTML = filtered
    .map(
      (item, idx) => `
      <article class="listing-card ${showFeatured && idx === 0 ? "listing-card-featured" : ""}">
        <div class="listing-media">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span class="badge-pill">Concept</span>
          <span class="badge-status">${item.config}</span>
        </div>
        <div class="listing-body">
          <div class="listing-corridor">${item.locality}, Bhopal</div>
          <h3 class="listing-title">${item.title}</h3>
          <p class="listing-summary">${item.summary}</p>
          <div class="listing-specs">
            <span class="spec-chip">${item.area}</span>
            <span class="spec-chip">${item.approval}</span>
          </div>
          <div class="listing-foot">
            <div>
              <span class="listing-price-label">Illustrative Guide</span>
              <span class="listing-price">${item.priceLabel}</span>
            </div>
            <button class="btn btn-primary btn-sm" type="button" data-open-property="${item.id}">View Details</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function syncControls() {
  tabButtons.forEach((btn) =>
    btn.classList.toggle("active", btn.dataset.tab === state.category)
  );
  localityFilter.value = state.locality;
  budgetFilter.value = String(state.budget);
  searchInput.value = state.query;
}

function applyAndRender() {
  syncControls();
  renderListings();
}

function resetAllFilters() {
  state.category = "all";
  state.locality = "all";
  state.budget = 9999;
  state.query = "";
  applyAndRender();
}

tabButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    state.category = btn.dataset.tab;
    applyAndRender();
  })
);
localityFilter.addEventListener("change", () => {
  state.locality = localityFilter.value;
  renderListings();
});
budgetFilter.addEventListener("change", () => {
  state.budget = Number(budgetFilter.value);
  renderListings();
});
searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  renderListings();
});
document.getElementById("resetFilters").addEventListener("click", resetAllFilters);
document.getElementById("emptyReset").addEventListener("click", resetAllFilters);

// Hero search routes straight to listings
document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.category = document.getElementById("heroCategory").value;
  state.locality = document.getElementById("heroLocality").value;
  state.budget = Number(document.getElementById("heroBudget").value);
  applyAndRender();
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
});

// Category cards filter & scroll
document.querySelectorAll("[data-filter-category]").forEach((btn) =>
  btn.addEventListener("click", () => {
    state.category = btn.dataset.filterCategory;
    state.locality = "all";
    state.budget = 9999;
    applyAndRender();
    document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
  })
);

// Footer locality links
document.querySelectorAll("[data-footer-loc]").forEach((link) =>
  link.addEventListener("click", () => {
    state.category = "all";
    state.locality = link.dataset.footerLoc;
    state.budget = 9999;
    applyAndRender();
  })
);

/* ---------- Modals ---------- */
const propModal = document.getElementById("propertyModal");
const guideModal = document.getElementById("guideModal");

function openModal(el) {
  el.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  propModal.hidden = true;
  guideModal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || e.target.closest("[data-close-modal]")) {
      closeAllModals();
    }
  });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllModals();
});

// Property detail modal trigger
let currentModalProperty = null;
grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open-property]");
  if (!btn) return;
  const item = LISTINGS.find((x) => x.id === btn.dataset.openProperty);
  if (!item) return;
  currentModalProperty = item;

  document.getElementById("propModalImg").src = item.image;
  document.getElementById("propModalImg").alt = item.title;
  document.getElementById("propModalCorridor").textContent = `${item.locality}, Bhopal`;
  document.getElementById("propModalTitle").textContent = item.title;
  document.getElementById("propModalPrice").textContent = `${item.priceLabel} (Concept Guide)`;
  document.getElementById("propModalTag").textContent = item.status;
  document.getElementById("propModalDesc").textContent = item.description;

  document.getElementById("propModalSpecs").innerHTML = `
    <div class="modal-spec-box"><span>Configuration</span><strong>${item.config}</strong></div>
    <div class="modal-spec-box"><span>Area / Size</span><strong>${item.area}</strong></div>
    <div class="modal-spec-box"><span>Checklist</span><strong>${item.approval}</strong></div>
    <div class="modal-spec-box"><span>Status</span><strong>${item.possession}</strong></div>
  `;

  document.getElementById("propModalHighlights").innerHTML = item.highlights
    .map((h) => `<li>${h}</li>`)
    .join("");

  const waBtn = document.getElementById("propModalWhatsApp");
  const waMsg = `Hi, I saw the "${item.title}" (${item.locality}, ${item.priceLabel}) concept listing on ${SITE_CONFIG.brandName}. I'd like details & a site visit slot.`;
  const waUrl = buildWhatsAppHref(waMsg);
  if (waUrl) {
    waBtn.href = waUrl;
    waBtn.textContent = "WhatsApp Inquiry";
  } else {
    waBtn.href = "#contact";
    waBtn.removeAttribute("target");
    waBtn.textContent = "Demo Inquiry Form";
    waBtn.onclick = () => {
      document.getElementById("fInterest").value = `${item.title} (${item.priceLabel})`;
      closeAllModals();
    };
  }

  openModal(propModal);
});

document.getElementById("propModalVisit").addEventListener("click", () => {
  if (currentModalProperty) {
    document.getElementById("fInterest").value = `${currentModalProperty.title} — ${currentModalProperty.locality}`;
  }
  closeAllModals();
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

/* ---------- EMI Calculator ---------- */
const calcPrice = document.getElementById("calcPrice");
const calcDown = document.getElementById("calcDown");
const calcRate = document.getElementById("calcRate");
const calcYears = document.getElementById("calcYears");

function updateEMI() {
  const priceLakhs = Number(calcPrice.value);
  const downPct = Number(calcDown.value);
  const rateAnnual = Number(calcRate.value);
  const years = Number(calcYears.value);

  const downLakhs = priceLakhs * (downPct / 100);
  const principal = (priceLakhs - downLakhs) * 100000;
  const r = rateAnnual / 12 / 100;
  const n = years * 12;

  const emi = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayable = emi * n;
  const totalInterest = totalPayable - principal;

  const principalShare = (principal / totalPayable) * 100;

  document.getElementById("calcPriceVal").textContent = formatINRShort(priceLakhs);
  document.getElementById("calcDownVal").textContent = `${downPct}% (${formatINRShort(downLakhs)})`;
  document.getElementById("calcRateVal").textContent = `${rateAnnual.toFixed(2)}%`;
  document.getElementById("calcYearsVal").textContent = `${years} Years`;

  document.getElementById("emiMonthly").textContent = formatRupees(emi);
  document.getElementById("emiPrincipal").textContent = formatINRShort(principal / 100000);
  document.getElementById("emiInterest").textContent = formatINRShort(totalInterest / 100000);
  document.getElementById("emiTotal").textContent = formatINRShort(totalPayable / 100000);

  document.getElementById("emiBarPrincipal").style.width = `${principalShare}%`;
  document.getElementById("emiBarInterest").style.width = `${100 - principalShare}%`;
}

[calcPrice, calcDown, calcRate, calcYears].forEach((el) =>
  el.addEventListener("input", updateEMI)
);
updateEMI();

/* ---------- Guides Render ---------- */
const guidesGrid = document.getElementById("guidesGrid");
guidesGrid.innerHTML = GUIDES.map(
  (g, idx) => `
  <button class="guide-card reveal" type="button" data-open-guide="${idx}">
    <div class="guide-meta">${g.tag} · ${g.readTime}</div>
    <h3>${g.title}</h3>
    <p>${g.excerpt}</p>
    <span class="guide-read">Read Guide →</span>
  </button>
`
).join("");

guidesGrid.addEventListener("click", (e) => {
  const card = e.target.closest("[data-open-guide]");
  if (!card) return;
  const g = GUIDES[Number(card.dataset.openGuide)];
  if (!g) return;
  document.getElementById("guideModalMeta").textContent = `${g.tag} · ${g.readTime}`;
  document.getElementById("guideModalTitle").textContent = g.title;
  document.getElementById("guideModalContent").innerHTML = g.body;
  openModal(guideModal);
});

/* ---------- FAQ Render ---------- */
const faqList = document.getElementById("faqList");
faqList.innerHTML = FAQS.map(
  (item, i) => `
  <div class="faq-item ${i === 0 ? "open" : ""}">
    <button class="faq-trigger" type="button" aria-expanded="${i === 0 ? "true" : "false"}">
      <span>${item.q}</span>
      <span class="faq-icon" aria-hidden="true">+</span>
    </button>
    <div class="faq-panel" style="${i === 0 ? "max-height: 240px;" : ""}">
      <p>${item.a}</p>
    </div>
  </div>
`
).join("");

faqList.addEventListener("click", (e) => {
  const trigger = e.target.closest(".faq-trigger");
  if (!trigger) return;
  const item = trigger.closest(".faq-item");
  const isOpen = item.classList.contains("open");

  faqList.querySelectorAll(".faq-item").forEach((el) => {
    el.classList.remove("open");
    el.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
    el.querySelector(".faq-panel").style.maxHeight = null;
  });

  if (!isOpen) {
    item.classList.add("open");
    trigger.setAttribute("aria-expanded", "true");
    const panel = item.querySelector(".faq-panel");
    panel.style.maxHeight = panel.scrollHeight + "px";
  }
});

/* ---------- Contact Form (Demo-Safe) ---------- */
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const formActions = document.getElementById("formActions");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const interest = document.getElementById("fInterest").value.trim() || "Property Consultation";
  const budget = document.getElementById("fBudget").value;
  const msg = document.getElementById("fMessage").value.trim();

  if (!name || phone.replace(/\D/g, "").length < 8) {
    formFeedback.textContent = "Please enter your name and a valid phone number.";
    formFeedback.className = "form-feedback error";
    formActions.hidden = true;
    return;
  }

  const summary = `Hi ${SITE_CONFIG.brandName} team, I'm ${name} (${phone}). Looking for: ${interest} | Budget: ${budget}${msg ? ` | Notes: ${msg}` : ""}.`;
  formFeedback.textContent = `Demo ready! Prepared inquiry: "${summary}"`;
  formFeedback.className = "form-feedback";
  formActions.hidden = false;

  const waUrl = buildWhatsAppHref(summary);
  formActions.innerHTML = `
    <button type="button" class="btn btn-outline btn-sm" id="copyDraftBtn">Copy Message</button>
    ${waUrl ? `<a class="btn btn-brass btn-sm" href="${waUrl}" target="_blank" rel="noopener">Send via WhatsApp</a>` : `<span class="badge-note">Add whatsappDigits in SITE_CONFIG to enable live wa.me</span>`}
  `;

  document.getElementById("copyDraftBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(summary);
      document.getElementById("copyDraftBtn").textContent = "Copied!";
    } catch {
      document.getElementById("copyDraftBtn").textContent = "Copy manually above";
    }
  });
});

/* ---------- Scroll Reveal ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Initial render
renderListings();
