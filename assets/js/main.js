/* =====================================================
   CIIA - Cerub Insurance & Investment Agency
   Main JavaScript
   ===================================================== */

"use strict";

// =====================================================
// UTILITY FUNCTIONS
// =====================================================
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// =====================================================
// NAVIGATION
// =====================================================
function initNavigation() {
  const navbar = $("#navbar");
  const toggle = $("#navToggle");
  const mobileNav = $("#mobileNav");
  const mobileOverlay = $("#mobileOverlay");

  if (!navbar) return;

  // Scroll behavior

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;
      navbar.classList.toggle("scrolled", scrollY > 50);
    },
    { passive: true },
  );

  // Mobile menu toggle
  if (toggle && mobileNav && mobileOverlay) {
    const closeMenu = () => {
      mobileNav.classList.remove("open");
      mobileOverlay.classList.remove("open");
      toggle.classList.remove("active");
      document.body.style.overflow = "";
    };

    toggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.contains("open");
      if (isOpen) {
        closeMenu();
      } else {
        mobileNav.classList.add("open");
        mobileOverlay.classList.add("open");
        toggle.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });

    mobileOverlay.addEventListener("click", closeMenu);

    // Close on mobile link click
    $$("a", mobileNav).forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // Active nav link
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("#")[0];
    link.classList.remove("active");
    if (href === currentPath || (!currentPath && href === "index.html")) {
      link.classList.add("active");
    }
  });

  $$(".nav-mobile a").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("#")[0];
    link.classList.toggle("active", href === currentPath);
  });
}

// =====================================================
// SMOOTH SCROLL
// =====================================================
function initSmoothScroll() {
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top =
          target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

// =====================================================
// SCROLL REVEAL
// =====================================================
function initScrollReveal() {
  const elements = $$(".reveal, .reveal-left, .reveal-right");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
  );

  elements.forEach((el) => observer.observe(el));
}

// =====================================================
// COUNTER ANIMATION
// =====================================================
function animateCounter(el, target, suffix = "", duration = 2000) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = $$("[data-count]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          const suffix = el.dataset.suffix || "";
          animateCounter(el, target, suffix);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.3 },
  );

  counters.forEach((el) => observer.observe(el));
}

// =====================================================
// TESTIMONIAL SLIDER
// =====================================================
function initTestimonialSlider() {
  const track = $("#testimonialsTrack");
  const dots = $$(".slider-dot");
  const prevBtn = $("#sliderPrev");
  const nextBtn = $("#sliderNext");

  if (!track) return;

  const slides = $$(".testimonial-slide", track);
  let currentIndex = 0;
  const total = slides.length;

  const goToSlide = (index) => {
    currentIndex = (index + total) % total;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
  };

  if (prevBtn)
    prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  if (nextBtn)
    nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => goToSlide(i)));

  // Auto-play
  setInterval(() => goToSlide(currentIndex + 1), 5000);

  // Touch support
  let touchStart = 0;
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStart = e.touches[0].clientX;
    },
    { passive: true },
  );
  track.addEventListener("touchend", (e) => {
    const delta = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) goToSlide(currentIndex + (delta > 0 ? 1 : -1));
  });
}

// =====================================================
// SERVICE FILTER
// =====================================================
function initServiceFilter() {
  const filterBtns = $$(".filter-btn");
  const cards = $$(".service-card");
  const titleEl = $("#servicesCategoryTitle");
  const descEl = $("#servicesCategoryDescription");

  if (!filterBtns.length || !cards.length) return;

  const updateCategoryHeader = (btn) => {
    if (titleEl) {
      titleEl.textContent = btn.dataset.title || btn.textContent.trim();
    }
    if (descEl) {
      descEl.textContent = btn.dataset.description || "";
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateCategoryHeader(btn);

      cards.forEach((card) => {
        const cardCat = card.dataset.category;
        if (cat === "all" || cardCat === cat) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 10);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(20px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 300);
        }
      });
    });
  });

  const activeBtn = $(".filter-btn.active");
  if (activeBtn) updateCategoryHeader(activeBtn);
}

// =====================================================
// EMAIL LINK REDIRECTS
// Replace mailto: links so they navigate to the contact page and focus the form
// =====================================================
function initEmailLinks() {
  const MAILTO_TARGET = "contact.html#contactForm";

  // Replace explicit mailto hrefs
  $$('a[href^="mailto:"]').forEach((a) => {
    a.dataset.originalHref = a.getAttribute("href");
    a.href = MAILTO_TARGET;
    a.addEventListener("click", (e) => {
      // allow normal navigation to contact page
      // if already on contact page, smooth-scroll instead
      if (location.pathname.endsWith("contact.html")) {
        e.preventDefault();
        const target = document.getElementById("contactForm");
        if (target)
          target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Replace elements that will be populated via data-detail-href (details.js)
  $$('a[data-detail-href-type="mailto"]').forEach((a) => {
    a.dataset.originalHref = a.getAttribute("href") || "";
    a.href = MAILTO_TARGET;
    a.addEventListener("click", (e) => {
      if (location.pathname.endsWith("contact.html")) {
        e.preventDefault();
        const target = document.getElementById("contactForm");
        if (target)
          target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

// =====================================================
// HASH SCROLL HANDLER
// If the page loads with #contactForm, smooth-scroll to the form
// =====================================================
function initHashScroll() {
  if (location.hash === "#contactForm") {
    const el = document.getElementById("contactForm");
    if (el) {
      // wait a tick for layout
      setTimeout(
        () => el.scrollIntoView({ behavior: "smooth", block: "start" }),
        60,
      );
    }
  }
}

// =====================================================
// BLOG / INSIGHTS FILTER & SEARCH
// =====================================================
function initInsightsFilter() {
  const filterBtns = $$(".insights-cats-filter .filter-btn");
  const searchInput = $("#insightsSearch");

  if (!$$(".blog-card").length) return;

  const filterAndSearch = () => {
    const cards = $$(".blog-card"); // looked up each time: cards can be re-rendered from the database
    const activeBtn = $(
      ".filter-btn.active",
      document.querySelector(".insights-cats-filter"),
    );
    const cat = activeBtn ? activeBtn.dataset.filter : "all";
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

    cards.forEach((card) => {
      const cardCat = card.dataset.category || "";
      const text = card.textContent.toLowerCase();
      const catMatch = cat === "all" || cardCat === cat;
      const searchMatch = !query || text.includes(query);
      card.style.display = catMatch && searchMatch ? "flex" : "none";
    });
    const noRes = document.getElementById("noResults");
    if (noRes) noRes.style.display = cards.some((c) => c.style.display !== "none") ? "none" : "block";
  };
  window.CIIA_refilter = filterAndSearch;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filterAndSearch();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterAndSearch);
  }
}

// =====================================================
// FAQ ACCORDION
// =====================================================
function initFAQ() {
  const items = $$(".faq-item");

  items.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (!question || !answer) return;

    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // Close all
      items.forEach((i) => {
        i.classList.remove("open");
        const a = i.querySelector(".faq-answer");
        if (a) a.style.maxHeight = "";
      });

      // Open clicked
      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

// =====================================================
// CONTACT FORM
// =====================================================
function initContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  const consent = $("#consent", form);
  const consentWrap = $("#consentWrap", form);
  const consentLabel = $("#consentLabel", form);
  const whatsappBtn = $("#whatsappBtn", form);
  const fullNameInput = $("#fullName", form);

  const showFieldWarning = (field, wrapper) => {
    if (!field || !wrapper) return;
    wrapper.classList.remove("consent-warning-shake");
    void wrapper.offsetWidth;
    wrapper.classList.add("consent-warning-shake");
    field.style.borderColor = "#d61f4b";
    field.style.background = "#fff5f7";
    field.focus();
    field.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const clearFieldWarning = (field, wrapper) => {
    if (!field || !wrapper) return;
    wrapper.classList.remove("consent-warning-shake");
    field.style.borderColor = "";
    field.style.background = "";
  };

  const showConsentWarning = () => {
    if (!consentWrap || !consentLabel) return;
    consentWrap.classList.remove("consent-warning-shake");
    void consentWrap.offsetWidth;
    consentWrap.classList.add("consent-warning-shake");
    consentLabel.style.color = "#d61f4b";
    consentLabel.style.fontWeight = "600";
  };

  const clearConsentWarning = () => {
    if (!consentWrap || !consentLabel) return;
    consentWrap.classList.remove("consent-warning-shake");
    consentLabel.style.color = "";
    consentLabel.style.fontWeight = "";
  };

  if (consent) {
    consent.addEventListener("change", () => {
      if (consent.checked) {
        clearConsentWarning();
      }
    });
  }

  const buildWhatsAppMessage = () => {
    const name = fullNameInput?.value?.trim() || "";
    const message = $("#enquiry", form)?.value?.trim() || "";
    const intro = name ? `My name is ${name}.` : "My name is .";
    return `${intro} ${message}`.trim();
  };

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      if (!fullNameInput || !fullNameInput.value.trim()) {
        showFieldWarning(fullNameInput, fullNameInput.closest(".form-group"));
        return;
      }

      if (!consent || !consent.checked) {
        showConsentWarning();
        return;
      }

      const message = encodeURIComponent(buildWhatsAppMessage());
      const whatsapp = window.CIIA_DETAILS?.contact?.whatsapp || "254719497579";
      const waLink = `https://wa.me/${whatsapp}?text=${message}`;
      window.open(waLink, "_blank", "noopener,noreferrer");
    });
  }

  form.addEventListener("submit", (e) => {
    if (
      form.dataset.web3forms === "true" ||
      form.querySelector('input[name="access_key"]')
    ) {
      return;
    }

    e.preventDefault();

    if (!fullNameInput || !fullNameInput.value.trim()) {
      showFieldWarning(fullNameInput, fullNameInput.closest(".form-group"));
      return;
    }

    if (!consent || !consent.checked) {
      showConsentWarning();
      return;
    }

    clearFieldWarning(fullNameInput, fullNameInput.closest(".form-group"));
    clearConsentWarning();
    const btn = form.querySelector('[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = "<span>Sending…</span>";
    btn.disabled = true;

    const name = fullNameInput?.value?.trim() || "";
    const message = $("#enquiry", form)?.value?.trim() || "";
    const fullMessage = `My name is ${name}. ${message}`.trim();
    const whatsapp = window.CIIA_DETAILS?.contact?.whatsapp || "254719497579";
    const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(fullMessage)}`;

    setTimeout(() => {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      btn.innerHTML = "<span>✓ Message Ready</span>";
      btn.style.background = "linear-gradient(135deg, #0b9543, #07722f)";
      form.reset();
      clearFieldWarning(fullNameInput, fullNameInput?.closest(".form-group"));
      clearConsentWarning();
      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
        btn.style.background = "";
      }, 3000);
    }, 800);
  });
}

// =====================================================
// NEWSLETTER FORM
// =====================================================
function initNewsletterForm() {
  $$(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector("button");
      const original = btn.textContent;
      btn.textContent = "✓ Subscribed!";
      btn.disabled = true;
      form.querySelector("input").value = "";
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 3000);
    });
  });
}

// =====================================================
// HERO PARALLAX
// =====================================================
function initParallax() {
  const hero = $(".hero");
  if (!hero) return;

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;
      const gridOverlay = hero.querySelector(".hero-grid-overlay");
      if (gridOverlay) {
        gridOverlay.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
    },
    { passive: true },
  );
}

// =====================================================
// MOBILE NAV ACCORDION (for services submenu)
// =====================================================
function initMobileNavAccordion() {
  const mobileServicesToggle = $("#mobileServicesToggle");
  const mobileServicesMenu = $("#mobileServicesMenu");

  if (!mobileServicesToggle || !mobileServicesMenu) return;

  mobileServicesToggle.addEventListener("click", () => {
    const isOpen = mobileServicesMenu.style.maxHeight;
    if (isOpen) {
      mobileServicesMenu.style.maxHeight = "";
    } else {
      mobileServicesMenu.style.maxHeight =
        mobileServicesMenu.scrollHeight + "px";
    }
  });
}

// =====================================================
// INIT ALL
// =====================================================
function initSiteComponents() {
  initNavigation();
  initSmoothScroll();
  initScrollReveal();
  initCounters();
  initTestimonialSlider();
  initServiceFilter();
  initInsightsFilter();
  initFAQ();
  initContactForm();
  initNewsletterForm();
  initParallax();
  initMobileNavAccordion();
  initEmailLinks();
  initHashScroll();
}

window.initSiteComponents = initSiteComponents;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    if (
      !document.getElementById("site-header") &&
      !document.getElementById("site-footer") &&
      !document.getElementById("site-chatbot")
    ) {
      initSiteComponents();
    }
  });
} else if (
  !document.getElementById("site-header") &&
  !document.getElementById("site-footer") &&
  !document.getElementById("site-chatbot")
) {
  initSiteComponents();
}
