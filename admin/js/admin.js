"use strict";

// =====================================================
// STATE
// =====================================================
const DEFAULT_STATE = {
  hero: {
    badge: "IRA Registered Agency",
    titleBefore: "Your Trusted",
    titleEm: "Insurance",
    titleAfter: "Advisory Partner",
    subtitle:
      "We help individuals and businesses identify the right insurance solutions through our network of trusted, highly reputable insurance partners across Kenya.",
    cta1Text: "Get a Quote",
    cta1Link: "contact.html",
    cta2Text: "Talk to an Advisor",
    cta2Link: "contact.html#advisor",
    tags: "IRA Registered Agency\nTrusted Insurance Partners\nClaims Support\nFree Risk Assessment",
    partners: "Britam, CIC, Jubilee, AAR, UAP",
    partnersLabel: "Trusted Insurance Partners",
  },
  stats: [
    { num: 500, suffix: "+", label: "Clients Covered" },
    { num: 6, suffix: "+", label: "Insurance Categories" },
    { num: 30, suffix: "+", label: "Products Available" },
    { num: 98, suffix: "%", label: "Client Satisfaction" },
  ],
  testimonials: [
    {
      name: "James Kariuki",
      role: "Business Owner, Nairobi",
      text: "CIIA helped me find a comprehensive business insurance package that I couldn't find elsewhere. Their team took time to understand exactly what my SME needed and matched me with the right insurer.",
      stars: 5,
      category: "Business Insurance",
    },
    {
      name: "Mary Njoroge",
      role: "Transport Business, Thika",
      text: "When we had to make a motor insurance claim, the CIIA team was incredibly supportive. They guided us through every step and ensured our claim was settled quickly.",
      stars: 5,
      category: "Motor Insurance",
    },
    {
      name: "Alice Omondi",
      role: "HR Manager, Mombasa",
      text: "The free risk assessment was eye-opening. We had gaps in our corporate coverage that CIIA identified and helped us address. Professional, knowledgeable, and trustworthy advisors.",
      stars: 5,
      category: "Business Insurance",
    },
  ],
  posts: [
    {
      title:
        "Understanding Motor Insurance in Kenya: Third Party vs Comprehensive Explained",
      summary:
        "A clear breakdown of the three levels of motor insurance available in Kenya — what each covers, who it's suitable for, and how to choose wisely.",
      category: "motor",
      readtime: "4 min read",
      date: "May 2025",
      emoji: "🚗",
      author: "CIIA Team",
    },
    {
      title:
        "How to Speed Up Your Insurance Claim: Practical Tips from an Advisory Expert",
      summary:
        "Simple, actionable steps you can take before, during, and after an incident to ensure your claim is processed fairly and quickly by the insurer.",
      category: "claims",
      readtime: "3 min read",
      date: "April 2025",
      emoji: "📋",
      author: "CIIA Team",
    },
  ],
  contact: {
    phone: "+254719497579",
    phoneDisplay: "0719 497 579",
    email: "info@ciia.co.ke",
    whatsapp: "",
    street: "Kahawa House, 7th Floor",
    street2: "Haile Selassie Avenue",
    city: "Nairobi CBD",
    hours: "Mon–Fri 8am–5pm",
    fb: "#",
    tw: "#",
    li: "#",
    ig: "#",
  },
  partners: [
    { name: "Britam", cat: "Life & General Insurance" },
    { name: "CIC Insurance", cat: "Cooperative Insurance" },
    { name: "Jubilee Insurance", cat: "Comprehensive Insurance" },
    { name: "AAR Insurance", cat: "Health Insurance" },
    { name: "UAP Old Mutual", cat: "Life & General Insurance" },
  ],
  faqs: [
    {
      q: "What is CIIA and how can you help me?",
      a: "CIIA (Cerub Insurance & Investment Agency) is an IRA-registered insurance intermediary. We help individuals and businesses find the right insurance coverage by connecting you with our trusted partner insurers.",
      cat: "General",
    },
    {
      q: "How do I file an insurance claim through CIIA?",
      a: "Contact us immediately after an incident via phone or email. Our team will guide you through the claim process, help you gather required documentation, and liaise with your insurer to ensure prompt settlement.",
      cat: "Claims",
    },
  ],
  branding: {
    short: "CERUB",
    full: "Cerub Insurance & Investment Agency",
    tagline: "Your Trusted Insurance Advisory Partner",
    year: "2025",
    ira: "IRA Registered Agency",
    colorPrimary: "#0b9543",
    colorAccent: "#f15d30",
    colorPink: "#d91b5c",
    colorDark: "#0d1f13",
  },
  seo: {
    index: {
      title:
        "CIIA – Cerub Insurance & Investment Agency | Your Trusted Insurance Partner",
      description:
        "CIIA is a registered insurance agency helping individuals, businesses and organizations find the right insurance solutions.",
      keywords:
        "insurance agency Kenya, insurance advisory, business insurance, life insurance, motor insurance, health insurance, Nairobi insurance",
      canonical: "https://www.ciia.co.ke",
      ogTitle: "CIIA – Cerub Insurance & Investment Agency",
      ogDesc: "Your trusted insurance advisory partner.",
    },
    about: {
      title: "About CIIA | Cerub Insurance & Investment Agency",
      description: "",
      keywords: "",
      canonical: "https://www.ciia.co.ke/about.html",
      ogTitle: "",
      ogDesc: "",
    },
    services: {
      title: "Insurance Services | CIIA",
      description: "",
      keywords: "",
      canonical: "https://www.ciia.co.ke/products.html",
      ogTitle: "",
      ogDesc: "",
    },
    insights: {
      title: "Insurance Insights & Tips | CIIA – Knowledge Hub for Kenyans",
      description:
        "Read expert insurance tips, claims advice, business protection guides, and financial planning articles from CIIA.",
      keywords: "",
      canonical: "https://www.ciia.co.ke/insights.html",
      ogTitle: "",
      ogDesc: "",
    },
    claims: {
      title: "Claims Support | CIIA",
      description: "",
      keywords: "",
      canonical: "https://www.ciia.co.ke/claims.html",
      ogTitle: "",
      ogDesc: "",
    },
    contact: {
      title: "Contact Us | CIIA",
      description: "",
      keywords: "",
      canonical: "https://www.ciia.co.ke/contact.html",
      ogTitle: "",
      ogDesc: "",
    },
  },
  services: {
    business: {
      desc: "Comprehensive cover for businesses of all sizes — from SMEs to large corporations and contractors.",
      color: "orange",
      products: [
        {
          name: "SME Business Cover",
          desc: "A bundled insurance solution designed specifically for small and medium enterprises, protecting your business assets, stock, and operations against a wide range of risks.",
          icon: "fa-store",
          cta: "Get a Quote",
        },
        {
          name: "Fire & Perils Insurance",
          desc: "Protects your business premises, stock, and equipment against fire, lightning, explosion, and other specified perils. Essential coverage for any business operating from physical premises.",
          icon: "fa-fire",
          cta: "Get a Quote",
        },
        {
          name: "WIBA (Work Injury Benefits)",
          desc: "Legally required coverage for employers, protecting your employees in the event of work-related injuries, disability, or death. Ensures full compliance with the Work Injury Benefits Act.",
          icon: "fa-hard-hat",
          cta: "Get a Quote",
        },
        {
          name: "Contractors All Risk",
          desc: "Comprehensive protection for construction projects and contractors against damage, loss, and third-party liability arising during construction activities. Ideal for civil and building contractors.",
          icon: "fa-tools",
          cta: "Get a Quote",
        },
        {
          name: "Fidelity Insurance",
          desc: "Protects your business from financial losses caused by fraudulent or dishonest acts by employees. Critical for organisations handling significant cash, stocks, or valuables.",
          icon: "fa-user-shield",
          cta: "Get a Quote",
        },
        {
          name: "Liability Insurance",
          desc: "Covers your business against claims from third parties for bodily injury or property damage arising from your business operations, products, or professional advice.",
          icon: "fa-balance-scale",
          cta: "Get a Quote",
        },
        {
          name: "Goods in Transit",
          desc: "Protects your goods, merchandise, and cargo against loss or damage while in transit by road, rail, or within your premises. Ideal for traders, distributors, and logistics companies.",
          icon: "fa-truck-moving",
          cta: "Get a Quote",
        },
        {
          name: "Burglary Insurance",
          desc: "Covers loss or damage to your business contents, stock, and cash following a forced break-in or attempted theft. Provides financial protection against burglary events.",
          icon: "fa-lock",
          cta: "Get a Quote",
        },
        {
          name: "Commercial Building Insurance",
          desc: "Protects the physical structure of your commercial property against fire, perils, and other specified risks. Essential for property owners and investors managing commercial buildings.",
          icon: "fa-building",
          cta: "Get a Quote",
        },
      ],
    },
    life: {
      desc: "Protection and savings plans for individuals and families — securing your financial future and your loved ones.",
      color: "green",
      products: [
        {
          name: "Term Life Insurance",
          desc: "Affordable life coverage for a defined period, providing a lump sum payment to your beneficiaries if you pass away during the policy term. Ideal for income replacement and debt protection.",
          icon: "fa-heartbeat",
          cta: "Get a Quote",
        },
        {
          name: "Whole Life Insurance",
          desc: "Lifetime coverage that combines a death benefit with a savings component that grows over time. Provides long-term financial security and a legacy for your loved ones.",
          icon: "fa-infinity",
          cta: "Get a Quote",
        },
        {
          name: "Endowment Plans",
          desc: "A savings and protection plan that pays a lump sum on maturity or death — whichever comes first. Excellent for long-term financial planning and wealth accumulation goals.",
          icon: "fa-piggy-bank",
          cta: "Get a Quote",
        },
        {
          name: "Education Plans",
          desc: "Guarantees your child's education funding regardless of what happens to you. A structured savings plan that ensures school and university fees are secured for your children's future.",
          icon: "fa-graduation-cap",
          cta: "Get a Quote",
        },
        {
          name: "Last Expense Cover",
          desc: "Provides an immediate cash payment to cover funeral and last expense costs upon the death of the insured. Relieves the financial burden on families during a difficult time.",
          icon: "fa-cross",
          cta: "Get a Quote",
        },
      ],
    },
    motor: {
      desc: "Motor and transport insurance for private vehicles, commercial fleets, and cargo movement.",
      color: "blue",
      products: [
        {
          name: "Third Party Insurance",
          desc: "The minimum legally required motor insurance in Kenya. Covers your liability for injury to third parties and damage to their property arising from use of your vehicle.",
          icon: "fa-car",
          cta: "Get a Quote",
        },
        {
          name: "Third Party Fire & Theft",
          desc: "Extends Third Party cover to also include loss or damage to your own vehicle caused by fire or theft. Provides greater protection at an affordable premium.",
          icon: "fa-fire-extinguisher",
          cta: "Get a Quote",
        },
        {
          name: "Comprehensive Motor Cover",
          desc: "The most complete motor insurance — covering your vehicle against accidental damage, theft, fire, and third-party liability. Full protection for your vehicle investment.",
          icon: "fa-car-crash",
          cta: "Get a Quote",
        },
        {
          name: "Marine & Cargo Insurance",
          desc: "Protects goods in transit by sea, air, or road against loss, damage, or theft. Essential for importers, exporters, and businesses involved in international or domestic cargo movement.",
          icon: "fa-ship",
          cta: "Get a Quote",
        },
      ],
    },
    health: {
      desc: "Health and personal insurance for individuals, families, and corporate groups.",
      color: "teal",
      products: [
        {
          name: "Health Insurance",
          desc: "Individual medical insurance that covers hospitalization, outpatient visits, specialist consultations, and more. Access quality healthcare without the financial worry.",
          icon: "fa-hospital",
          cta: "Get a Quote",
        },
        {
          name: "Family Medical Cover",
          desc: "Comprehensive healthcare coverage for your entire family under a single policy. Ensures your spouse and children have access to quality medical care whenever they need it.",
          icon: "fa-users",
          cta: "Get a Quote",
        },
        {
          name: "Corporate Medical Cover",
          desc: "Group medical insurance for businesses and organizations. Attracts and retains talent while ensuring your entire workforce has access to quality healthcare benefits.",
          icon: "fa-briefcase-medical",
          cta: "Get a Quote",
        },
        {
          name: "Personal Accident Cover",
          desc: "Provides financial compensation for accidental bodily injury resulting in death, permanent disability, or temporary disablement. Protects your income when you cannot work.",
          icon: "fa-person-falling",
          cta: "Get a Quote",
        },
        {
          name: "Group Personal Accident",
          desc: "Covers all employees of an organization against accidental death, disability, and medical expenses arising from accidents. A cost-effective solution for employee welfare.",
          icon: "fa-shield-alt",
          cta: "Get a Quote",
        },
      ],
    },
    agriculture: {
      desc: "Insurance solutions tailored for farmers, agribusinesses, and the agricultural sector.",
      color: "green",
      products: [
        {
          name: "Crop Insurance",
          desc: "Protects farmers against losses to standing crops caused by drought, flood, pests, disease, and other named perils. Helps farmers recover and replant after crop failures.",
          icon: "fa-seedling",
          cta: "Get a Quote",
        },
        {
          name: "Livestock Insurance",
          desc: "Covers livestock — cattle, goats, sheep, and poultry — against death or theft. Provides financial protection for farmers and pastoralists who depend on animals for their livelihood.",
          icon: "fa-cow",
          cta: "Get a Quote",
        },
        {
          name: "Greenhouse Insurance",
          desc: "Comprehensive protection for greenhouse structures, equipment, and the crops inside against fire, storm, flooding, and other perils. Ideal for horticultural businesses and flower farms.",
          icon: "fa-leaf",
          cta: "Get a Quote",
        },
      ],
    },
    investments: {
      desc: "Investment products, surety bonds, and financial instruments arranged through our trusted partner network.",
      color: "purple",
      products: [
        {
          name: "Bid Bonds",
          desc: "A financial guarantee required during procurement and tendering processes, assuring the project owner that the bidder will honour the contract if awarded. Strengthens your tender submissions.",
          icon: "fa-file-contract",
          cta: "Enquire Now",
        },
        {
          name: "Immigration Bonds",
          desc: "Surety bonds required by immigration authorities to guarantee an individual's compliance with immigration laws and conditions. We facilitate quick and compliant bond issuance.",
          icon: "fa-passport",
          cta: "Enquire Now",
        },
        {
          name: "Customs Bonds",
          desc: "Guarantees required by Kenya Revenue Authority for importers and clearing agents. Ensures compliance with customs regulations and facilitates smooth clearance of goods.",
          icon: "fa-landmark",
          cta: "Enquire Now",
        },
        {
          name: "Dollar Funds",
          desc: "USD-denominated investment funds that provide an opportunity to grow your savings while hedging against local currency depreciation. Suitable for investors with a medium to long-term horizon.",
          icon: "fa-dollar-sign",
          cta: "Enquire Now",
        },
        {
          name: "Money Market Funds",
          desc: "Low-risk investment funds offering competitive returns on your savings with high liquidity. Ideal for parking short-term funds while earning better returns than a regular savings account.",
          icon: "fa-money-bill-trend-up",
          cta: "Enquire Now",
        },
        {
          name: "Equity Funds",
          desc: "Investment funds that participate in stock market growth, offering the potential for higher long-term returns. Managed by experienced fund managers within our partner network.",
          icon: "fa-chart-line",
          cta: "Enquire Now",
        },
      ],
    },
  },
  visibility: {
    "Stats Bar": true,
    "About Preview": true,
    "Insurance Categories": true,
    "Process / How It Works": true,
    "Why Choose CIIA": true,
    Testimonials: true,
    "Insights Preview": true,
    "Contact CTA": true,
  },
};

let state = JSON.parse(JSON.stringify(DEFAULT_STATE));
let editingIdx = { testimonial: -1, post: -1, faq: -1, partner: -1 };
let currentSeoTab = "index";

// =====================================================
// STORAGE
// =====================================================
function deepMerge(target, source) {
  const out = JSON.parse(JSON.stringify(target));
  Object.keys(source).forEach((key) => {
    if (
      source[key] !== null &&
      typeof source[key] === "object" &&
      !Array.isArray(source[key]) &&
      typeof target[key] === "object" &&
      !Array.isArray(target[key])
    ) {
      out[key] = deepMerge(target[key], source[key]);
    } else {
      out[key] = source[key];
    }
  });
  return out;
}
function loadState() {
  try {
    const saved = localStorage.getItem("ciia_admin_state");
    if (saved) state = deepMerge(DEFAULT_STATE, JSON.parse(saved));
  } catch (e) {}
}
function persistState() {
  localStorage.setItem("ciia_admin_state", JSON.stringify(state));
}

// =====================================================
// NAVIGATION
// =====================================================
function showPanel(id) {
  document
    .querySelectorAll(".panel")
    .forEach((p) => p.classList.remove("active"));
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  document.getElementById("panel-" + id).classList.add("active");
  document.querySelectorAll(".nav-item").forEach((n) => {
    if (
      n.getAttribute("onclick") &&
      n.getAttribute("onclick").includes(`'${id}'`)
    )
      n.classList.add("active");
  });
  renderPanel(id);
}

function renderPanel(id) {
  if (id === "dashboard") renderDashboard();
  if (id === "hero") renderHero();
  if (id === "stats") renderStats();
  if (id === "testimonials") renderTestimonials();
  if (id === "insights") renderPosts();
  if (id === "contact") renderContact();
  if (id === "partners") renderPartners();
  if (id === "faq") renderFAQs();
  if (id === "branding") renderBranding();
  if (id === "seo") renderSEO();
  if (id === "visibility") renderVisibility();
  if (id === "services") {
    renderServices();
  }
}

// =====================================================
// RENDER FUNCTIONS
// =====================================================
function renderDashboard() {
  document.getElementById("dash-posts").textContent = state.posts.length;
  document.getElementById("dash-testimonials").textContent =
    state.testimonials.length;
  document.getElementById("dash-partners").textContent = state.partners.length;
  document.getElementById("dash-faqs").textContent = state.faqs.length;
}

function renderHero() {
  const h = state.hero;
  setVal("hero-badge", h.badge);
  setVal("hero-title-before", h.titleBefore);
  setVal("hero-title-em", h.titleEm);
  setVal("hero-title-after", h.titleAfter);
  setVal("hero-subtitle", h.subtitle);
  setVal("hero-cta1-text", h.cta1Text);
  setVal("hero-cta1-link", h.cta1Link);
  setVal("hero-cta2-text", h.cta2Text);
  setVal("hero-cta2-link", h.cta2Link);
  setVal("hero-tags", h.tags);
  setVal("hero-partners", h.partners);
  setVal("hero-partners-label", h.partnersLabel);
}

function collectHero() {
  state.hero = {
    badge: getVal("hero-badge"),
    titleBefore: getVal("hero-title-before"),
    titleEm: getVal("hero-title-em"),
    titleAfter: getVal("hero-title-after"),
    subtitle: getVal("hero-subtitle"),
    cta1Text: getVal("hero-cta1-text"),
    cta1Link: getVal("hero-cta1-link"),
    cta2Text: getVal("hero-cta2-text"),
    cta2Link: getVal("hero-cta2-link"),
    tags: getVal("hero-tags"),
    partners: getVal("hero-partners"),
    partnersLabel: getVal("hero-partners-label"),
  };
}

function renderStats() {
  const el = document.getElementById("stats-list");
  el.innerHTML = state.stats
    .map(
      (s, i) => `
    <div class="item-row">
      <div class="item-emoji" style="background:var(--green-light);color:var(--green);font-size:14px;font-weight:800;">${s.num}${s.suffix}</div>
      <div class="item-content">
        <input type="text" value="${s.label}" onchange="state.stats[${i}].label=this.value" style="border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:13px;width:100%;font-family:inherit;" />
      </div>
      <div class="item-content" style="display:flex;gap:6px;max-width:160px;">
        <input type="number" value="${s.num}" onchange="state.stats[${i}].num=+this.value" style="border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:13px;width:70px;font-family:inherit;" placeholder="500" />
        <input type="text" value="${s.suffix}" onchange="state.stats[${i}].suffix=this.value" style="border:1px solid var(--border);border-radius:6px;padding:5px 8px;font-size:13px;width:50px;font-family:inherit;" placeholder="+" />
      </div>
      <div class="item-actions">
        <button class="icon-btn danger" onclick="deleteStat(${i})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `,
    )
    .join("");
}

function addStat() {
  state.stats.push({ num: 0, suffix: "+", label: "New Stat" });
  renderStats();
}

function deleteStat(i) {
  confirmDelete(() => {
    state.stats.splice(i, 1);
    renderStats();
  });
}

function renderTestimonials() {
  const el = document.getElementById("testimonial-list");
  if (!state.testimonials.length) {
    el.innerHTML =
      '<div class="empty-state"><i class="fas fa-comment-alt"></i><p>No testimonials yet.</p></div>';
    return;
  }
  el.innerHTML = state.testimonials
    .map(
      (t, i) => `
    <div class="item-row">
      <div class="item-emoji">${"★".repeat(t.stars)}</div>
      <div class="item-content">
        <div class="item-name">${t.name}</div>
        <div class="item-meta">${t.role} · ${t.category}</div>
      </div>
      <div class="item-actions">
        <button class="icon-btn" onclick="editTestimonial(${i})"><i class="fas fa-pencil-alt"></i></button>
        <button class="icon-btn danger" onclick="deleteTestimonial(${i})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `,
    )
    .join("");
}

function openAddTestimonial() {
  editingIdx.testimonial = -1;
  clearModal(["t-name", "t-role", "t-text", "t-category"]);
  document.getElementById("t-stars").value = "5";
  document.getElementById("modal-testimonial-title").textContent =
    "Add Testimonial";
  openModal("modal-testimonial");
}
function editTestimonial(i) {
  editingIdx.testimonial = i;
  const t = state.testimonials[i];
  setVal("t-name", t.name);
  setVal("t-role", t.role);
  setVal("t-text", t.text);
  setVal("t-category", t.category);
  document.getElementById("t-stars").value = t.stars;
  document.getElementById("modal-testimonial-title").textContent =
    "Edit Testimonial";
  openModal("modal-testimonial");
}
function saveTestimonial() {
  const t = {
    name: getVal("t-name"),
    role: getVal("t-role"),
    text: getVal("t-text"),
    stars: +document.getElementById("t-stars").value,
    category: getVal("t-category"),
  };
  if (!t.name || !t.text) {
    showToast("Please fill name and review text.", "red");
    return;
  }
  if (editingIdx.testimonial >= 0)
    state.testimonials[editingIdx.testimonial] = t;
  else state.testimonials.push(t);
  closeModal("modal-testimonial");
  renderTestimonials();
  persistState();
  showToast("Testimonial saved!");
}
function deleteTestimonial(i) {
  confirmDelete(() => {
    state.testimonials.splice(i, 1);
    renderTestimonials();
    persistState();
  });
}

function renderPosts() {
  const el = document.getElementById("posts-list");
  if (!state.posts.length) {
    el.innerHTML =
      '<div class="empty-state"><i class="fas fa-newspaper"></i><p>No articles yet.</p></div>';
    return;
  }
  const cats = {
    motor: "Motor Insurance",
    claims: "Claims Advice",
    business: "Business Protection",
    health: "Health Insurance",
    agriculture: "Agriculture",
    financial: "Financial Planning",
    risk: "Risk Management",
    "insurance-tips": "Insurance Tips",
  };
  el.innerHTML = state.posts
    .map(
      (p, i) => `
    <div class="item-row">
      <div class="item-emoji">${p.emoji || "📄"}</div>
      <div class="item-content">
        <div class="item-name">${p.title}</div>
        <div class="item-meta"><span class="badge badge-green">${cats[p.category] || p.category}</span> · ${p.date} · ${p.readtime}</div>
      </div>
      <div class="item-actions">
        <button class="icon-btn" onclick="editPost(${i})"><i class="fas fa-pencil-alt"></i></button>
        <button class="icon-btn danger" onclick="deletePost(${i})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `,
    )
    .join("");
}

function openAddPost() {
  editingIdx.post = -1;
  clearModal([
    "p-title",
    "p-summary",
    "p-readtime",
    "p-date",
    "p-emoji",
    "p-author",
  ]);
  setVal("p-author", "CIIA Team");
  document.getElementById("modal-post-title").textContent = "New Article";
  openModal("modal-post");
}
function editPost(i) {
  editingIdx.post = i;
  const p = state.posts[i];
  setVal("p-title", p.title);
  setVal("p-summary", p.summary);
  setVal("p-readtime", p.readtime);
  setVal("p-date", p.date);
  setVal("p-emoji", p.emoji);
  setVal("p-author", p.author);
  document.getElementById("p-category").value = p.category;
  document.getElementById("modal-post-title").textContent = "Edit Article";
  openModal("modal-post");
}
function savePost() {
  const p = {
    title: getVal("p-title"),
    summary: getVal("p-summary"),
    category: document.getElementById("p-category").value,
    readtime: getVal("p-readtime"),
    date: getVal("p-date"),
    emoji: getVal("p-emoji"),
    author: getVal("p-author"),
  };
  if (!p.title) {
    showToast("Please enter a title.", "red");
    return;
  }
  if (editingIdx.post >= 0) state.posts[editingIdx.post] = p;
  else state.posts.push(p);
  closeModal("modal-post");
  renderPosts();
  persistState();
  showToast("Article saved!");
}
function deletePost(i) {
  confirmDelete(() => {
    state.posts.splice(i, 1);
    renderPosts();
    persistState();
  });
}

function renderContact() {
  const c = state.contact;
  setVal("contact-phone", c.phone);
  setVal("contact-phone-display", c.phoneDisplay);
  setVal("contact-email", c.email);
  setVal("contact-whatsapp", c.whatsapp || "");
  setVal("contact-street", c.street);
  setVal("contact-street2", c.street2);
  setVal("contact-city", c.city);
  setVal("contact-hours", c.hours || "");
  setVal("social-fb", c.fb || "");
  setVal("social-tw", c.tw || "");
  setVal("social-li", c.li || "");
  setVal("social-ig", c.ig || "");
}

function collectContact() {
  state.contact = {
    phone: getVal("contact-phone"),
    phoneDisplay: getVal("contact-phone-display"),
    email: getVal("contact-email"),
    whatsapp: getVal("contact-whatsapp"),
    street: getVal("contact-street"),
    street2: getVal("contact-street2"),
    city: getVal("contact-city"),
    hours: getVal("contact-hours"),
    fb: getVal("social-fb"),
    tw: getVal("social-tw"),
    li: getVal("social-li"),
    ig: getVal("social-ig"),
  };
}

function renderPartners() {
  const el = document.getElementById("partners-list");
  if (!state.partners.length) {
    el.innerHTML =
      '<div class="empty-state"><i class="fas fa-handshake"></i><p>No partners added.</p></div>';
    return;
  }
  el.innerHTML = state.partners
    .map(
      (p, i) => `
    <div class="item-row">
      <div class="item-emoji">🤝</div>
      <div class="item-content">
        <div class="item-name">${p.name}</div>
        <div class="item-meta">${p.cat}</div>
      </div>
      <div class="item-actions">
        <button class="icon-btn" onclick="editPartner(${i})"><i class="fas fa-pencil-alt"></i></button>
        <button class="icon-btn danger" onclick="deletePartner(${i})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `,
    )
    .join("");
}

function openAddPartner() {
  editingIdx.partner = -1;
  clearModal(["partner-name", "partner-cat"]);
  openModal("modal-partner");
}
function editPartner(i) {
  editingIdx.partner = i;
  setVal("partner-name", state.partners[i].name);
  setVal("partner-cat", state.partners[i].cat);
  openModal("modal-partner");
}
function savePartner() {
  const p = { name: getVal("partner-name"), cat: getVal("partner-cat") };
  if (!p.name) {
    showToast("Enter a partner name.", "red");
    return;
  }
  if (editingIdx.partner >= 0) state.partners[editingIdx.partner] = p;
  else state.partners.push(p);
  closeModal("modal-partner");
  renderPartners();
  persistState();
  showToast("Partner saved!");
}
function deletePartner(i) {
  confirmDelete(() => {
    state.partners.splice(i, 1);
    renderPartners();
    persistState();
  });
}

function renderFAQs() {
  const el = document.getElementById("faq-list");
  if (!state.faqs.length) {
    el.innerHTML =
      '<div class="empty-state"><i class="fas fa-question-circle"></i><p>No FAQs yet.</p></div>';
    return;
  }
  el.innerHTML = state.faqs
    .map(
      (f, i) => `
    <div class="item-row">
      <div class="item-emoji" style="font-size:14px;color:var(--green);">Q</div>
      <div class="item-content">
        <div class="item-name">${f.q}</div>
        <div class="item-meta">${f.cat ? '<span class="badge badge-muted">' + f.cat + "</span>" : ""} ${f.a.substring(0, 80)}…</div>
      </div>
      <div class="item-actions">
        <button class="icon-btn" onclick="editFAQ(${i})"><i class="fas fa-pencil-alt"></i></button>
        <button class="icon-btn danger" onclick="deleteFAQ(${i})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `,
    )
    .join("");
}

function openAddFAQ() {
  editingIdx.faq = -1;
  clearModal(["faq-q", "faq-a", "faq-cat"]);
  document.getElementById("modal-faq-title").textContent = "Add FAQ";
  openModal("modal-faq");
}
function editFAQ(i) {
  editingIdx.faq = i;
  const f = state.faqs[i];
  setVal("faq-q", f.q);
  setVal("faq-a", f.a);
  setVal("faq-cat", f.cat || "");
  document.getElementById("modal-faq-title").textContent = "Edit FAQ";
  openModal("modal-faq");
}
function saveFAQ() {
  const f = { q: getVal("faq-q"), a: getVal("faq-a"), cat: getVal("faq-cat") };
  if (!f.q || !f.a) {
    showToast("Fill question and answer.", "red");
    return;
  }
  if (editingIdx.faq >= 0) state.faqs[editingIdx.faq] = f;
  else state.faqs.push(f);
  closeModal("modal-faq");
  renderFAQs();
  persistState();
  showToast("FAQ saved!");
}
function deleteFAQ(i) {
  confirmDelete(() => {
    state.faqs.splice(i, 1);
    renderFAQs();
    persistState();
  });
}

function renderBranding() {
  const b = state.branding;
  setVal("brand-short", b.short);
  setVal("brand-full", b.full);
  setVal("brand-tagline", b.tagline);
  setVal("brand-year", b.year);
  setVal("brand-ira", b.ira);
  document.getElementById("color-primary").value = b.colorPrimary || "#0b9543";
  document.getElementById("color-accent").value = b.colorAccent || "#f15d30";
  document.getElementById("color-pink").value = b.colorPink || "#d91b5c";
  document.getElementById("color-dark").value = b.colorDark || "#0d1f13";
}

function collectBranding() {
  state.branding = {
    short: getVal("brand-short"),
    full: getVal("brand-full"),
    tagline: getVal("brand-tagline"),
    year: getVal("brand-year"),
    ira: getVal("brand-ira"),
    colorPrimary: document.getElementById("color-primary").value,
    colorAccent: document.getElementById("color-accent").value,
    colorPink: document.getElementById("color-pink").value,
    colorDark: document.getElementById("color-dark").value,
  };
}

const SEO_LABELS = {
  index: "Home",
  about: "About",
  services: "Services",
  insights: "Insights",
  claims: "Claims",
  contact: "Contact",
};
let seoCache = {};

function switchSeoTab(tab) {
  saveSeoTab();
  currentSeoTab = tab;
  document.querySelectorAll("#seo-tabs .tab").forEach((t, i) => {
    t.classList.toggle("active", Object.keys(SEO_LABELS)[i] === tab);
  });
  renderSEO();
}

function saveSeoTab() {
  if (!state.seo[currentSeoTab]) state.seo[currentSeoTab] = {};
  state.seo[currentSeoTab] = {
    title: getVal("seo-title"),
    description: getVal("seo-description"),
    keywords: getVal("seo-keywords"),
    canonical: getVal("seo-canonical"),
    ogTitle: getVal("seo-og-title"),
    ogDesc: getVal("seo-og-desc"),
  };
}

function renderSEO() {
  const s = state.seo[currentSeoTab] || {};
  document.getElementById("seo-page-label").textContent =
    SEO_LABELS[currentSeoTab] + " Page";
  setVal("seo-title", s.title || "");
  setVal("seo-description", s.description || "");
  setVal("seo-keywords", s.keywords || "");
  setVal("seo-canonical", s.canonical || "");
  setVal("seo-og-title", s.ogTitle || "");
  setVal("seo-og-desc", s.ogDesc || "");
}

function renderVisibility() {
  const el = document.getElementById("visibility-list");
  el.innerHTML = Object.entries(state.visibility)
    .map(
      ([k, v]) => `
    <div class="toggle-row">
      <div>
        <div class="toggle-label">${k}</div>
        <div class="toggle-desc">Show or hide the "${k}" section on the homepage</div>
      </div>
      <label class="toggle">
        <input type="checkbox" ${v ? "checked" : ""} onchange="state.visibility['${k}']=this.checked" />
        <span class="toggle-slider"></span>
      </label>
    </div>
  `,
    )
    .join("");
}

// =====================================================
// SERVICES
// =====================================================
const SERVICE_TABS = {
  business: "🏢 Business Insurance",
  life: "💛 Life Insurance",
  motor: "🚗 Motor & Transport",
  health: "🏥 Health & Personal",
  agriculture: "🌱 Agriculture",
  investments: "📈 Investments & Bonds",
};
const CAT_BADGE = {
  business: "badge-orange",
  life: "badge-green",
  motor: "badge-blue",
  health: "badge-teal",
  agriculture: "badge-green",
  investments: "badge-purple",
};
const CAT_COLOR_LABEL = {
  orange: "#f15d30",
  green: "#0b9543",
  blue: "#1a56db",
  teal: "#0d9488",
  purple: "#7c3aed",
};
let currentServiceTab = "business";
let editingServiceIdx = -1;

function switchServiceTab(tab) {
  currentServiceTab = tab;
  document.querySelectorAll("#services-tabs .tab").forEach((t, i) => {
    t.classList.toggle("active", Object.keys(SERVICE_TABS)[i] === tab);
  });
  renderServices();
}

function renderServices() {
  const tab = currentServiceTab;
  const cat = state.services[tab];
  document.getElementById("services-cat-title").innerHTML =
    `<i class="fas fa-shield-alt" style="color:${CAT_COLOR_LABEL[cat.color] || "var(--green)"}"></i> ${SERVICE_TABS[tab]}`;
  document.getElementById("services-cat-desc").value = cat.desc || "";

  const el = document.getElementById("services-list");
  if (!cat.products.length) {
    el.innerHTML =
      '<div class="empty-state"><i class="fas fa-shield-alt"></i><p>No products in this category.</p></div>';
    return;
  }

  const badgeClass = CAT_BADGE[tab] || "badge-green";
  el.innerHTML = cat.products
    .map(
      (p, i) => `
    <div class="item-row">
      <div class="item-emoji" style="font-size:16px;"><i class="fas ${p.icon}" style="color:${CAT_COLOR_LABEL[cat.color] || "var(--green)"}"></i></div>
      <div class="item-content">
        <div class="item-name">${p.name}</div>
        <div class="item-meta" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:3px;">
          <span class="badge ${badgeClass}">${SERVICE_TABS[tab]}</span>
          <span style="color:var(--text-muted);">${p.desc.substring(0, 70)}…</span>
        </div>
      </div>
      <div style="flex-shrink:0;font-size:11px;color:var(--text-muted);white-space:nowrap;padding:0 8px;">${p.cta}</div>
      <div class="item-actions">
        <button class="icon-btn" onclick="editService(${i})"><i class="fas fa-pencil-alt"></i></button>
        <button class="icon-btn danger" onclick="deleteService(${i})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `,
    )
    .join("");
}

function saveServiceCatDesc() {
  state.services[currentServiceTab].desc =
    document.getElementById("services-cat-desc").value;
  persistState();
}

function openAddService() {
  editingServiceIdx = -1;
  clearModal(["svc-name", "svc-desc", "svc-icon", "svc-cta"]);
  setVal("svc-cta", "Get a Quote");
  document.getElementById("modal-service-title").textContent =
    "Add Insurance Product";
  openModal("modal-service");
}

function editService(i) {
  editingServiceIdx = i;
  const p = state.services[currentServiceTab].products[i];
  setVal("svc-name", p.name);
  setVal("svc-desc", p.desc);
  setVal("svc-icon", p.icon);
  setVal("svc-cta", p.cta);
  document.getElementById("modal-service-title").textContent =
    "Edit Insurance Product";
  openModal("modal-service");
}

function saveService() {
  const p = {
    name: getVal("svc-name"),
    desc: getVal("svc-desc"),
    icon: getVal("svc-icon") || "fa-shield-alt",
    cta: getVal("svc-cta") || "Get a Quote",
  };
  if (!p.name) {
    showToast("Enter a product name.", "red");
    return;
  }
  const prods = state.services[currentServiceTab].products;
  if (editingServiceIdx >= 0) prods[editingServiceIdx] = p;
  else prods.push(p);
  closeModal("modal-service");
  renderServices();
  persistState();
  showToast("Product saved!");
}

function deleteService(i) {
  confirmDelete(() => {
    state.services[currentServiceTab].products.splice(i, 1);
    renderServices();
    persistState();
  });
}

function saveAll() {
  const btn = document.getElementById("saveBtn");
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving…';
  btn.classList.add("saving");

  try {
    collectHero();
  } catch (e) {}
  try {
    collectContact();
  } catch (e) {}
  try {
    collectBranding();
  } catch (e) {}
  try {
    saveSeoTab();
  } catch (e) {}

  setTimeout(() => {
    persistState();
    btn.innerHTML = '<i class="fas fa-check"></i> Saved!';
    btn.classList.remove("saving");
    btn.classList.add("saved");
    showToast("All changes saved!");
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-save"></i> Save Changes';
      btn.classList.remove("saved");
    }, 2500);
  }, 600);
}

// =====================================================
// EXPORT
// =====================================================
function exportJSON() {
  collectHero();
  collectContact();
  collectBranding();
  saveSeoTab();
  persistState();
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: "application/json",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "ciia-content.json";
  a.click();
  showToast("Exported ciia-content.json!");
}

function exportCSS() {
  collectBranding();
  const b = state.branding;
  const css = `/* CIIA Brand Color Override — generated by Admin Panel */
:root {
  --primary-green: ${b.colorPrimary};
  --primary-green-dark: ${adjustColor(b.colorPrimary, -20)};
  --primary-orange: ${b.colorAccent};
  --primary-pink: ${b.colorPink || "#d91b5c"};
  --navbar-bg: ${b.colorDark};
  --gradient-green: linear-gradient(135deg, ${b.colorPrimary}, ${adjustColor(b.colorPrimary, -20)});
}
`;
  const blob = new Blob([css], { type: "text/css" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "ciia-override.css";
  a.click();
  showToast("Exported ciia-override.css!");
}

function adjustColor(hex, amount) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
  const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
  return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function importJSON(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    try {
      const data = JSON.parse(evt.target.result);
      state = { ...DEFAULT_STATE, ...data };
      persistState();
      renderPanel("dashboard");
      showToast("Content imported successfully!");
    } catch (err) {
      showToast("Invalid JSON file.", "red");
    }
  };
  reader.readAsText(file);
}

function confirmReset() {
  if (confirm("Reset all data to defaults? This cannot be undone.")) {
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    persistState();
    renderPanel("dashboard");
    showToast("Reset to defaults.");
  }
}

// =====================================================
// MODALS & UTILS
// =====================================================
function openModal(id) {
  document.getElementById(id).classList.add("open");
}
function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

let _deleteCallback = null;
function confirmDelete(cb) {
  _deleteCallback = cb;
  openModal("modal-delete");
}
document.getElementById("delete-confirm-btn").onclick = () => {
  if (_deleteCallback) {
    _deleteCallback();
    _deleteCallback = null;
  }
  closeModal("modal-delete");
};

function showToast(msg, type = "green") {
  const t = document.getElementById("toast");
  const m = document.getElementById("toast-msg");
  m.textContent = msg;
  t.className = "toast " + type;
  void t.offsetWidth;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value : "";
}
function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val || "";
}
function clearModal(ids) {
  ids.forEach((id) => setVal(id, ""));
}

document.querySelectorAll(".modal-overlay").forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("open");
  });
});

// =====================================================
// INIT
// =====================================================
loadState();
renderPanel("dashboard");
