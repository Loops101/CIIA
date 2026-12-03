document.addEventListener("DOMContentLoaded", () => {
  const fallbackComponents = {
    "header.html": `
<nav class="navbar-ciia" id="navbar" role="navigation" aria-label="Main navigation">
  <div class="container">
    <a href="index.html" class="nav-logo" aria-label="CIIA Home">
      <img width="184" height="76" decoding="async" data-detail-src="images.logo" alt="CIIA logo" class="nav-logo-icon" />
      <div class="nav-logo-text">
        <span class="logo-main" data-detail="site.shortName">CERUB</span>
        <span class="logo-sub" data-detail="site.tagline">Insurance &amp; Investment Agency</span>
      </div>
    </a>
    <ul class="nav-links" role="list">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="products.html">Products</a></li>
      <li><a href="insights.html">Insights</a></li>
      <li><a href="claims.html">Claims</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <div class="nav-cta"><a href="contact.html" class="btn-primary-ciia">Get a Quote</a></div>
    <button class="nav-toggle" id="navToggle" aria-label="Toggle mobile menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</nav>
<div class="nav-mobile-overlay" id="mobileOverlay" role="presentation"></div>
<nav class="nav-mobile" id="mobileNav" aria-label="Mobile navigation">
  <a href="index.html">Home</a>
  <a href="about.html">About Us</a>
  <a href="products.html" class="mobile-section-title">Products</a>
  <a href="products.html#business">Business Insurance</a>
  <a href="products.html#life">Life Insurance</a>
  <a href="products.html#motor">Motor &amp; Transport</a>
  <a href="products.html#health">Health &amp; Personal</a>
  <a href="products.html#agriculture">Agriculture</a>
  <a href="products.html#investments">Investments &amp; Bonds</a>
  <a href="insights.html">Insights</a>
  <a href="claims.html">Claims Support</a>
  <a href="contact.html">Contact Us</a>
</nav>`,
    "footer.html": `
<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="nav-logo" style="margin-bottom: 20px">
          <img width="184" height="76" loading="lazy" decoding="async" data-detail-src="images.logo" alt="CIIA logo" class="nav-logo-icon" />
          <div class="nav-logo-text">
            <span class="logo-main" data-detail="site.shortName">CERUB</span>
            <span class="logo-sub" data-detail="site.tagline">Insurance &amp; Investment Agency</span>
          </div>
        </a>
        <p>Cerub Insurance &amp; Investment Agency, your trusted insurance advisory partner.</p>
      </div>
      <div class="footer-col">
        <h5>Quick Links</h5>
        <nav class="footer-links" aria-label="Footer navigation">
          <a href="index.html"><i class="fas fa-angle-right"></i> Home</a>
          <a href="about.html"><i class="fas fa-angle-right"></i> About Us</a>
          <a href="products.html"><i class="fas fa-angle-right"></i> Products</a>
          <a href="insights.html"><i class="fas fa-angle-right"></i> Insights</a>
          <a href="claims.html"><i class="fas fa-angle-right"></i> Claims Support</a>
          <a href="contact.html"><i class="fas fa-angle-right"></i> Contact</a>
        </nav>
      </div>
      <div class="footer-col">
        <h5>Contact Us</h5>
        <div class="footer-contact-item"><span class="icon"><i class="fas fa-phone-alt"></i></span><a href="tel:+254719497579" data-detail-href="contact.phone" data-detail-href-type="tel" data-detail="contact.phoneDisplay">0719 497 579</a></div>
        <div class="footer-contact-item"><span class="icon"><i class="fas fa-envelope"></i></span><a href="mailto:info@ciia.co.ke" data-detail-href="contact.email" data-detail-href-type="mailto" data-detail="contact.email">info@ciia.co.ke</a></div>
      </div>
    </div>
    <div class="footer-bottom"><p><span data-detail-computed="copyright">&copy; 2026 Cerub Insurance &amp; Investment Agency. All rights reserved. | IRA Licensed Agency</span></p></div>
  </div>
</footer>`,
    "chatbot.html": `
<div class="ciia-chat" aria-live="polite">
  <button class="ciia-chat-toggle" aria-label="Open CIIA Assistant"><i class="fas fa-comments ciia-chat-icon" aria-hidden="true"></i></button>
  <div class="ciia-chat-window" role="dialog" aria-hidden="true" aria-label="CIIA Assistant chat">
    <div class="ciia-chat-header">
      <img loading="lazy" decoding="async" data-detail-src="images.assistantAvatar" alt="Elsa" class="ciia-header-avatar" />
      <div><div class="name">CIIA Assistant</div><div class="sub">Elsa - Virtual Assistant</div></div>
      <button class="ciia-close" aria-label="Close chat">&times;</button>
    </div>
    <div class="ciia-chat-messages" role="log" aria-live="polite"></div>
    <div class="ciia-quick-actions">
      <button class="ciia-quick-btn" data-q="Motor Insurance">Motor Insurance</button>
      <button class="ciia-quick-btn" data-q="Medical Insurance">Medical Insurance</button>
      <button class="ciia-quick-btn" data-q="Life Insurance">Life Insurance</button>
      <button class="ciia-quick-btn" data-q="Make a Claim">Make a Claim</button>
    </div>
    <div class="ciia-chat-input"><textarea class="ciia-textarea" placeholder="Type your message" aria-label="Type your message"></textarea><button class="ciia-send" aria-label="Send message">Send</button></div>
    <div class="ciia-contact-row"><a class="ciia-contact-wa" href="#" role="button"><i class="fab fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp</a><a class="ciia-contact-mail" href="#" role="button"><i class="fas fa-envelope" aria-hidden="true"></i> Email Us</a></div>
  </div>
</div>`,
  };

  const loadComponent = async (targetId, fileName) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    try {
      const response = await fetch(`components/${fileName}`);
      if (!response.ok) throw new Error(`Failed to load ${fileName}`);
      const html = await response.text();
      target.innerHTML = html;
    } catch (error) {
      console.error(error);
      target.innerHTML = fallbackComponents[fileName] || "";
    }
  };

  const loadAllComponents = async () => {
    await Promise.all([
      loadComponent("site-header", "header.html"),
      loadComponent("site-footer", "footer.html"),
      loadComponent("site-chatbot", "chatbot.html"),
    ]);

    if (window.applySiteDetails) {
      window.applySiteDetails();
    }
    if (window.initSiteComponents) {
      window.initSiteComponents();
    }
    if (window.initSiteChatbot) {
      window.initSiteChatbot();
    }
  };

  loadAllComponents();
});
