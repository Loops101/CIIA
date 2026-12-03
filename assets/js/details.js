/* =====================================================
   CIIA - Shared Site Details
   Keep business/contact/social/image details here.
   ===================================================== */

"use strict";

window.CIIA_DETAILS = {
  site: {
    name: "CIIA",
    fullName: "Cerub Insurance & Investment Agency",
    shortName: "CERUB",
    tagline: "Insurance & Investment Agency",
    copyrightYear: "2026",
    license: "IRA Licensed Agency",
    url: "https://www.ciia.co.ke",
  },
  contact: {
    phone: "+254719497579",
    phoneDisplay: "0719 497 579",
    whatsapp: "254719497579",
    email: "info@ciia.co.ke",
    office: {
      building: "Coffee House, 7th Floor Room 4",
      street: "Next to Kahawa House",
      city: "Nairobi CBD",
      country: "Kenya",
      mapsUrl: "https://maps.google.com/?q=Kahawa+House+Nairobi",
    },
  },
  social: {
    x: "https://x.com/CIIA_AGENCY",
    facebook: "https://www.facebook.com/futureisCIIA/",
    whatsapp: "https://wa.me/254719497579",
  },
  // Downloadable documents. Drop the PDF at this path, or point to a Cloudinary/other URL.
  documents: {
    companyProfile: "assets/docs/CIIA-Company-Profile.pdf",
  },
  images: {
    logo: "assets/images/logo/CIIA Logo.png",
    // Hero photos (right-hand side of each page's hero). Swap any path for a
    // Cloudinary URL, e.g. ".../upload/f_auto,q_auto,w_1600/CIIA%20Web%20Assets/heroes/hero-home"
    heroes: {
      home: "assets/images/heroes/hero-home.webp",
      about: "assets/images/heroes/hero-about.webp",
      products: "assets/images/heroes/hero-products.webp",
      claims: "assets/images/heroes/hero-claims.webp",
      contact: "assets/images/heroes/hero-contact.webp",
      insights: "assets/images/heroes/hero-insights.webp",
    },
    assistantAvatar: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348787/CIIA%20Web%20Assets/avatar/Virtual_Assistant_r4o5jx.jpg",
    director: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783410066/CIIA%20Web%20Assets/avatar/Director_ffazks.png",
    siteImages: {
      agriculture: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348802/CIIA%20Web%20Assets/siteimages/Agriculture_o1hoyc.jpg",
      business: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348803/CIIA%20Web%20Assets/siteimages/Business_r4ncxq.jpg",
      health: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348806/CIIA%20Web%20Assets/siteimages/Health-insurance_swwrav.jpg",
      insurance: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783409638/CIIA%20Web%20Assets/siteimages/Insurance_ohi4r0.png",
      investment: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348808/CIIA%20Web%20Assets/siteimages/Investment_hbjt0r.jpg",
      life: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348809/CIIA%20Web%20Assets/siteimages/Life_ord6py.jpg",
      motor: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348812/CIIA%20Web%20Assets/siteimages/Motor-insurance_v3dnzk.jpg",
      transport: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348817/CIIA%20Web%20Assets/siteimages/Transport_aiojn8.png",
    },
    insuranceLogos: {
      aar: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348789/CIIA%20Web%20Assets/Insurance-logos/AAR_k8slqe.png",
      apa: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348789/CIIA%20Web%20Assets/Insurance-logos/APA_u9oxdd.png",
      britam: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348793/CIIA%20Web%20Assets/Insurance-logos/Britam_bmmlcg.png",
      cic: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348794/CIIA%20Web%20Assets/Insurance-logos/CIC_Group_n3hush.png",
      heritage: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348794/CIIA%20Web%20Assets/Insurance-logos/Heritage_rh4r2p.png",
      kenyaAlliance: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348796/CIIA%20Web%20Assets/Insurance-logos/Kenya_Alliance_qbrpd0.png",
      mtn: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348797/CIIA%20Web%20Assets/Insurance-logos/MTN_bnshod.png",
      sha: "https://res.cloudinary.com/dw0bhxrml/image/upload/v1783348799/CIIA%20Web%20Assets/Insurance-logos/SHA_oscj5l.png",
    },
    insuranceIcons: {
      business: "fa-briefcase",
      life: "fa-heartbeat",
      motor: "fa-car",
      health: "fa-hospital",
      agriculture: "fa-seedling",
      investments: "fa-chart-line",
      claims: "fa-file-contract",
    },
  },
};

(function () {
  const details = window.CIIA_DETAILS;

  // ---- Image delivery -------------------------------------------------------
  // Cloudinary URLs above stay as plain originals so they're easy to edit. Here
  // they are upgraded on the fly: f_auto serves WebP/AVIF where supported,
  // q_auto:good keeps quality visually identical, and c_limit,w_N only ever
  // SHRINKS (never upscales). Widths are about 2x the largest on-screen size so
  // retina screens stay sharp. URLs that already carry transformations are left alone.
  (function optimizeCloudinaryImages(imgs) {
    if (!imgs) return;
    const CLD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*)$/;
    function opt(url, w, q) {
      const m = typeof url === "string" && CLD.exec(url);
      if (!m || /^[a-z]{1,3}_[^/]+\//.test(m[2])) return url;
      return `${m[1]}f_auto,q_auto:${q || "good"},c_limit,w_${w}/${m[2]}`;
    }
    const each = (obj, w, q) =>
      obj && Object.keys(obj).forEach((k) => { obj[k] = opt(obj[k], w, q); });

    imgs.assistantAvatar = opt(imgs.assistantAvatar, 200);
    imgs.director = opt(imgs.director, 1000);
    if (imgs.siteImages) imgs.siteImages.insurance = opt(imgs.siteImages.insurance, 1200);
    each(imgs.siteImages, 900);
    each(imgs.insuranceLogos, 400, "best");
    each(imgs.heroes, 1600);
  })(details.images);

  function getValue(path) {
    return path.split(".").reduce((value, key) => value?.[key], details);
  }

  function applyText() {
    document.querySelectorAll("[data-detail]").forEach((el) => {
      const value = getValue(el.dataset.detail);
      if (value !== undefined && value !== null) el.textContent = value;
    });
  }

  function applyAttributes() {
    document.querySelectorAll("[data-detail-href]").forEach((el) => {
      const value = getValue(el.dataset.detailHref);
      if (!value) return;

      const type = el.dataset.detailHrefType;
      if (type === "tel") el.href = `tel:${value}`;
      else if (type === "mailto") el.href = `mailto:${value}`;
      else el.href = value;
    });

    document.querySelectorAll("[data-detail-src]").forEach((el) => {
      const value = getValue(el.dataset.detailSrc);
      if (value) el.src = value;
    });
  }

  function applyComputedDetails() {
    const addressLines = [
      details.contact.office.building,
      details.contact.office.street,
      details.contact.office.city,
    ];
    const addressFull = [...addressLines, details.contact.office.country].join(
      ", ",
    );

    document
      .querySelectorAll("[data-detail-computed='address-lines']")
      .forEach((el) => {
        el.innerHTML = addressLines.join("<br />");
      });

    document
      .querySelectorAll("[data-detail-computed='address-full']")
      .forEach((el) => {
        el.textContent = addressFull;
      });

    document
      .querySelectorAll("[data-detail-computed='copyright']")
      .forEach((el) => {
        el.textContent = `\u00a9 ${details.site.copyrightYear} ${details.site.fullName}. All rights reserved. | ${details.site.license}`;
      });
  }

  function applyHeroImages() {
    const heroes = (details.images && details.images.heroes) || {};
    document.querySelectorAll("[data-hero]").forEach((el) => {
      const url = heroes[el.dataset.hero];
      // Local files are set in CSS (so they load immediately and can be preloaded);
      // only external overrides (e.g. Cloudinary) are applied here.
      if (url && !/^assets\//.test(url)) el.style.backgroundImage = `url("${url}")`;
    });
  }

  function applySiteDetails() {
    applyText();
    applyAttributes();
    applyComputedDetails();
    applyHeroImages();
  }

  window.applySiteDetails = applySiteDetails;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applySiteDetails);
  } else {
    applySiteDetails();
  }
})();
