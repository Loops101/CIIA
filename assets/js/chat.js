/* Simple chatbot UI behaviour for CIIA Assistant */
(function () {
  "use strict";

  const details = window.CIIA_DETAILS || {};
  const PHONE = details.contact?.phone || "+254719497579";
  const WA_LINK = details.social?.whatsapp || `https://wa.me/254719497579`;
  const EMAIL = details.contact?.email || "info@ciia.co.ke";
  const KB_URL = "assets/chatfiles/ciia-knowledge-base.json";

  function createElem(tag, cls, html) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (html) el.innerHTML = html;
    return el;
  }

  function initChatbot() {
    const container = document.querySelector(".ciia-chat");
    if (!container) return;
    const toggle = container.querySelector(".ciia-chat-toggle");
    const win = container.querySelector(".ciia-chat-window");
    const closeBtn = container.querySelector(".ciia-close");
    const messages = container.querySelector(".ciia-chat-messages");
    const quickBtns = container.querySelectorAll(".ciia-quick-btn");
    const sendBtn = container.querySelector(".ciia-send");
    const textarea = container.querySelector(".ciia-textarea");
    const waLink = container.querySelector(".ciia-contact-wa");
    const mailLink = container.querySelector(".ciia-contact-mail");
    const bot = window.CIIAChatbotEngine
      ? new window.CIIAChatbotEngine({
          kbUrl: KB_URL,
          onLeadCaptured: (lead) => {
            console.log("[CIIA Assistant] Lead captured:", lead);
            if (window.CIIA_DB) {
              window.CIIA_DB.submitLead({
                source: "chatbot",
                name: lead.name,
                email: lead.email,
                original_question: lead.originalQuestion,
              });
            }
          },
        })
      : null;

    quickBtns.forEach((btn) => {
      btn.dataset.defaultText = btn.textContent.trim();
    });

    function scrollToBottom() {
      messages.scrollTop = messages.scrollHeight;
    }

    function setQuickActions(replies = []) {
      if (!quickBtns.length) return;
      if (!replies.length) {
        quickBtns.forEach((btn) => {
          btn.textContent = btn.dataset.defaultText || btn.textContent;
          btn.style.display = "";
        });
        return;
      }

      quickBtns.forEach((btn, index) => {
        const reply = replies[index];
        if (reply) {
          btn.textContent = reply;
          btn.dataset.q = reply;
          btn.style.display = "";
        } else {
          btn.style.display = "none";
        }
      });
    }

    function botReply(text, delay = 900, quickReplies = []) {
      const typing = createElem(
        "div",
        "ciia-msg bot",
        '<div class="ciia-typing"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>',
      );
      messages.appendChild(typing);
      scrollToBottom();
      setTimeout(() => {
        messages.removeChild(typing);
        const msg = createElem("div", "ciia-msg bot");
        msg.textContent = text;
        messages.appendChild(msg);
        setQuickActions(quickReplies);
        scrollToBottom();
      }, delay);
    }

    function userMessage(text) {
      const msg = createElem("div", "ciia-msg user");
      msg.textContent = text;
      messages.appendChild(msg);
      scrollToBottom();
    }

    async function handleUserInput(text) {
      if (!text) return;
      userMessage(text);

      if (bot) {
        try {
          const response = await bot.respond(text);
          botReply(response.text, 900, response.quickReplies || []);
          return;
        } catch (error) {
          console.error("[CIIA Assistant] Bot response failed:", error);
        }
      }

      botReply(
        "Thanks — we've received your message. A member of our team will respond shortly.",
        1200,
        [],
      );
    }

    async function greetAssistant() {
      if (bot) {
        try {
          const response = await bot.greet();
          botReply(response.text, 900, response.quickReplies || []);
          return;
        } catch (error) {
          console.error("[CIIA Assistant] Greeting failed:", error);
        }
      }

      botReply(
        "Hello! 👋 I'm CIIA Assistant. How can I help you today?",
        900,
        [],
      );
    }

    if (toggle) {
      toggle.addEventListener("click", () => {
        const isOpen = container.classList.toggle("open");
        if (win) win.setAttribute("aria-hidden", !isOpen);
        toggle.setAttribute(
          "aria-label",
          isOpen ? "Close CIIA Assistant" : "Open CIIA Assistant",
        );
        if (isOpen) {
          setTimeout(() => {
            if (messages && messages.children.length === 0) {
              greetAssistant();
            }
          }, 300);
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        container.classList.remove("open");
        if (win) win.setAttribute("aria-hidden", "true");
        if (toggle) toggle.setAttribute("aria-label", "Open CIIA Assistant");
      });
    }

    if (quickBtns && quickBtns.length) {
      quickBtns.forEach((btn) => {
        btn.addEventListener("click", (event) => {
          event.preventDefault();
          const v = btn.dataset.q || btn.textContent.trim();
          container.classList.add("quick-used");
          handleUserInput(v);
        });
      });
    }

    if (sendBtn && textarea) {
      sendBtn.addEventListener("click", () => {
        const text = textarea.value.trim();
        if (!text) return;
        textarea.value = "";
        handleUserInput(text);
      });
    }

    if (textarea) {
      textarea.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          if (sendBtn) sendBtn.click();
        }
      });
    }

    if (waLink) {
      waLink.addEventListener("click", (event) => {
        event.preventDefault();
        window.open(WA_LINK, "_blank");
      });
    }
    if (mailLink) {
      // Ensure the mail button navigates to the contact page form
      mailLink.setAttribute("href", "contact.html#contactForm");
      mailLink.addEventListener("click", (event) => {
        event.preventDefault();
        const target = document.getElementById("contactForm");
        if (location.pathname.split("/").pop() === "contact.html") {
          // already on contact page -> smooth scroll
          if (target)
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          // navigate to contact page and let initHashScroll handle smooth scroll
          window.location.href = "contact.html#contactForm";
        }
      });
    }
  }

  function initSiteChatbot() {
    initChatbot();
  }

  window.initSiteChatbot = initSiteChatbot;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      if (!document.getElementById("site-chatbot")) {
        initSiteChatbot();
      }
    });
  } else if (!document.getElementById("site-chatbot")) {
    initSiteChatbot();
  }
})();
