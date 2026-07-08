/**
 * CIIA Chatbot Engine
 * --------------------
 * A dependency-free JS "brain" you plug into your EXISTING chat widget.
 * It does NOT render any UI — your widget already does that. This file
 * just takes the user's typed message and gives back the bot's reply
 * (+ suggested quick-reply buttons), using ciia-knowledge-base.json as
 * its knowledge source.
 *
 * INTEGRATION (3 steps):
 *
 *   1. Include this script + the knowledge base JSON on your page:
 *        <script src="ciia-chatbot-engine.js"></script>
 *
 *   2. Create one engine instance when your widget loads:
 *        const bot = new CIIAChatbotEngine({
 *          kbUrl: "/ciia-knowledge-base.json", // path on YOUR server
 *          onLeadCaptured: (lead) => {
 *            // lead = { name, email, originalQuestion, timestamp }
 *            // send this to your backend / CRM / email service here
 *            fetch("/api/leads", {
 *              method: "POST",
 *              headers: { "Content-Type": "application/json" },
 *              body: JSON.stringify(lead)
 *            });
 *          }
 *        });
 *
 *   3. Wherever your widget currently handles "user sent a message",
 *      call the engine and render its reply:
 *        widget.onUserMessage(async (userText) => {
 *          const { text, quickReplies } = await bot.respond(userText);
 *          widget.showBotMessage(text);
 *          widget.showQuickReplies(quickReplies);
 *        });
 *
 *      If your widget has a "greet on open" hook, call bot.greet() there.
 *
 * That's it — no rebuild of your widget's UI needed.
 */

class CIIAChatbotEngine {
  constructor(options = {}) {
    this.kbUrl = options.kbUrl || "ciia-knowledge-base.json";
    this.onLeadCaptured = options.onLeadCaptured || function (lead) {
      console.warn("[CIIAChatbotEngine] No onLeadCaptured handler set. Lead not saved:", lead);
    };
    // Minimum keyword-match score before we trust an FAQ answer instead of
    // falling back to lead capture. This is a raw weighted score (not a
    // 0-1 ratio) — see _findBestFAQ for how points are awarded. Tune this
    // after watching real conversations: lower = bot answers more often
    // but risks wrong matches; higher = safer but falls back more often.
    this.matchThreshold = options.matchThreshold || 3;

    this.kb = null;
    this._ready = this._loadKB();

    // Conversation state — tracks whether we're mid fallback (collecting
    // name/email) for THIS visitor session.
    this.state = { mode: "idle", pendingQuestion: null, name: null, email: null };
  }

  async _loadKB() {
    const res = await fetch(this.kbUrl);
    if (!res.ok) {
      throw new Error(`CIIAChatbotEngine: failed to load knowledge base at ${this.kbUrl} (${res.status})`);
    }
    this.kb = await res.json();
  }

  /** Call this once when the widget first opens, to show a welcome message. */
  async greet() {
    await this._ready;
    const g = this.kb.greetings[0];
    return this._reply(this._pickRandom(g.responses), g.quick_actions || this.kb.quick_actions_menu);
  }

  /**
   * Main entry point. Feed it whatever the visitor typed; get back
   * { text, quickReplies, isFallbackStep, leadCaptured } to render.
   */
  async respond(userText) {
    await this._ready;
    const text = (userText || "").trim();
    const lower = text.toLowerCase();

    if (!text) {
      return this._reply("Could you tell me a bit more about what you need help with?", []);
    }

    // 1. If we're mid-way through collecting name/email, handle that first —
    //    nothing else should interrupt this flow.
    if (this.state.mode === "awaiting_name") return this._handleNameInput(text);
    if (this.state.mode === "awaiting_email") return this._handleEmailInput(text);

    // 2. Escalation phrases ("speak to a human", "complaint", "urgent", etc.)
    //    always route straight to lead capture, even if an FAQ matches.
    if (this._matchesAny(lower, this.kb.escalation_triggers.keywords)) {
      return this._startFallback(text);
    }

    // 3. Small talk: greetings / goodbyes / thank-yous
    const greet = this._matchIntentGroup(lower, this.kb.greetings);
    if (greet) return this._reply(this._pickRandom(greet.responses), greet.quick_actions || this.kb.quick_actions_menu);

    const bye = this._matchIntentGroup(lower, this.kb.goodbyes);
    if (bye) return this._reply(this._pickRandom(bye.responses), []);

    const thanks = this._matchIntentGroup(lower, this.kb.thank_you_responses);
    if (thanks) return this._reply(this._pickRandom(thanks.responses), this.kb.quick_actions_menu);

    // 4. Try to answer from the FAQ knowledge base
    const match = this._findBestFAQ(lower);
    if (match && match.score >= this.matchThreshold) {
      return this._reply(this._formatAnswer(match.item), match.item.follow_up || []);
    }

    // 5. Nothing matched confidently enough -> start the fallback / lead flow
    return this._startFallback(text);
  }

  /** Lets your widget check mid-conversation whether the bot is waiting on name/email. */
  isCollectingLead() {
    return this.state.mode === "awaiting_name" || this.state.mode === "awaiting_email";
  }

  // ---------------------------------------------------------------------
  // Internals
  // ---------------------------------------------------------------------

  _matchIntentGroup(lower, group) {
    for (const entry of group) {
      if (this._matchesAny(lower, entry.trigger_keywords)) return entry;
    }
    return null;
  }

  /** Whole-word/phrase containment check — avoids false positives like
   *  "hi" matching inside "third" or "this". */
  _containsPhrase(text, phrase) {
    const esc = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("\\b" + esc + "\\b", "i").test(text);
  }

  _matchesAny(lower, keywords) {
    return keywords.some((k) => this._containsPhrase(lower, k.toLowerCase()));
  }

  /**
   * Very lightweight keyword-overlap scorer. Good enough for a launch;
   * swap this method out later for an embedding/Ollama similarity call
   * without touching anything else in this file (see README section
   * "Upgrading to Ollama / RAG").
   *
   * Scoring is deliberately weighted toward *specific* matches (a full
   * question match, or a multi-word keyword phrase like "third party
   * insurance") rather than single generic words like "cover" or
   * "insurance", which appear across dozens of FAQs and would otherwise
   * cause the bot to confidently answer questions it can't actually
   * answer (e.g. "does insurance cover asteroid damage to my roof").
   */
  /** Lowercase + strip punctuation, so "What is WIBA?" and "what is wiba" compare equal. */
  _normalize(str) {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  static STOPWORDS = new Set([
    "is", "a", "an", "the", "of", "to", "in", "on", "my", "for", "and", "or",
    "do", "does", "i", "you", "your", "me", "can", "what", "how", "are", "it",
    "this", "that", "with", "if", "be", "am", "was", "were", "have", "has",
  ]);

  _findBestFAQ(rawLower) {
    const normQuery = this._normalize(rawLower);
    const queryTokens = normQuery.split(" ").filter(Boolean);
    const queryTokenSet = new Set(queryTokens);
    // Only meaningfully-long, non-filler words count toward generic overlap scoring
    const queryContentTerms = queryTokens.filter((t) => t.length >= 3 && !CIIAChatbotEngine.STOPWORDS.has(t));
    let best = null;

    for (const item of this.kb.faqs) {
      let score = 0;
      const normQuestion = this._normalize(item.question);

      if (normQuery.includes(normQuestion) || normQuestion.includes(normQuery)) {
        score += 10;
      }

      const kbTerms = new Set(normQuestion.split(" "));

      for (const kw of item.keywords || []) {
        const normKw = this._normalize(kw);
        const kwWords = normKw.split(" ").filter(Boolean);
        kwWords.forEach((w) => kbTerms.add(w));

        if (normQuery.includes(normKw)) {
          // Exact phrase match — strongest signal
          score += kwWords.length > 1 ? 4 : 2;
          continue;
        }

        const meaningfulWords = kwWords.filter((w) => !CIIAChatbotEngine.STOPWORDS.has(w));
        if (meaningfulWords.length >= 2) {
          // All meaningful (non-filler) words of this keyword phrase must
          // appear somewhere in the query for a paraphrase bonus — e.g.
          // keyword "what is ira" -> meaningful ["ira"] is too weak alone,
          // but a 2+ word meaningful phrase like "policy schedule" needs
          // both words present.
          const allPresent = meaningfulWords.every((w) => queryTokenSet.has(w));
          if (allPresent) score += 3;
        } else if (meaningfulWords.length === 1 && meaningfulWords[0].length >= 3) {
          // Single distinctive keyword/acronym (e.g. "WIBA", "excess") as its own word
          if (queryTokenSet.has(meaningfulWords[0])) score += 2;
        }
      }

      // Weak general bonus for shared vocabulary with this FAQ's own
      // question wording — deliberately small, since generic insurance
      // words repeat across many FAQs and shouldn't dominate the score.
      let overlap = 0;
      for (const term of queryContentTerms) {
        if (kbTerms.has(term)) overlap += 1;
      }
      score += overlap * 0.5;

      if (!best || score > best.score) {
        best = { item, score };
      }
    }
    return best;
  }

  _formatAnswer(item) {
    let msg = item.answer;
    if (item.follow_up && item.follow_up.length) {
      msg += `\n\nWould you like to know:\n` + item.follow_up.map((q) => `• ${q}`).join("\n");
    }
    return msg;
  }

  _startFallback(originalQuestion) {
    this.state = { mode: "awaiting_name", pendingQuestion: originalQuestion, name: null, email: null };
    const step = this.kb.fallback_flow.steps[0];
    return this._reply(step.bot_message, [], true);
  }

  _handleNameInput(text) {
    const step = this.kb.fallback_flow.steps[1];
    if (!text || text.trim().length < 2) {
      return this._reply(step.bot_message_on_invalid, [], true);
    }
    this.state.name = text.trim();
    this.state.mode = "awaiting_email";
    return this._reply(step.bot_message_on_valid.replace(/{name}/g, this.state.name), [], true);
  }

  _handleEmailInput(text) {
    const step = this.kb.fallback_flow.steps[2];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const candidate = text.trim();

    if (!emailRegex.test(candidate)) {
      return this._reply(step.bot_message_on_invalid, [], true);
    }

    this.state.email = candidate;

    const lead = {
      name: this.state.name,
      email: this.state.email,
      originalQuestion: this.state.pendingQuestion,
      timestamp: new Date().toISOString(),
    };
    this.onLeadCaptured(lead);

    const finalMsg = step.bot_message_on_valid.replace(/{name}/g, this.state.name);

    // Reset state so the visitor can ask a fresh question afterward
    this.state = { mode: "idle", pendingQuestion: null, name: null, email: null };

    return this._reply(finalMsg, this.kb.quick_actions_menu, false, lead);
  }

  _reply(text, quickReplies = [], isFallbackStep = false, leadCaptured = null) {
    return { text, quickReplies, isFallbackStep, leadCaptured };
  }

  _pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
}

// Make it usable both as a plain <script> global and as a module import
if (typeof window !== "undefined") window.CIIAChatbotEngine = CIIAChatbotEngine;
if (typeof module !== "undefined" && module.exports) module.exports = CIIAChatbotEngine;
