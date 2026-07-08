# Integrating with Your Existing JS Chat Widget

Since you already have a chat widget running on your website in plain JS,
you don't need a new UI — just the two files below plugged into the widget
you already have:

```
ciia-chatbot-engine.js       # the "brain" — no UI, just logic
ciia-knowledge-base.json     # the data it reads from
```

(`demo.html` is only included so you can test the engine standalone, in a
browser, before wiring it into your real widget. It's not required for
production.)

## 1. Host the two files

Upload `ciia-chatbot-engine.js` and `ciia-knowledge-base.json` to your
server/CDN alongside your existing widget assets — e.g.:

```
/assets/chatbot/ciia-chatbot-engine.js
/assets/chatbot/ciia-knowledge-base.json
```

## 2. Include the script on your page

```html
<script src="/assets/chatbot/ciia-chatbot-engine.js"></script>
```

## 3. Create one engine instance when your widget initializes

```js
const bot = new CIIAChatbotEngine({
  kbUrl: "/assets/chatbot/ciia-knowledge-base.json",
  onLeadCaptured: (lead) => {
    // lead = { name, email, originalQuestion, timestamp }
    // Send it wherever you want the sales/support team notified:
    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    // Alternatives if you don't have a backend endpoint yet:
    //  - EmailJS / Formspree to email the lead straight to your inbox
    //  - A Google Sheets Apps Script webhook
    //  - Your CRM's API (HubSpot, Zoho, etc.)
  },
});
```

## 4. Wire it into your widget's message handler

Find the spot in your existing widget code where it currently handles
"user pressed send" or "user typed a message" — call the engine there
instead of (or in addition to) whatever logic you have now:

```js
// Pseudocode — replace `myWidget` with your actual widget object/functions
myWidget.onUserSend(async (userText) => {
  myWidget.renderUserBubble(userText);

  const { text, quickReplies } = await bot.respond(userText);

  myWidget.renderBotBubble(text);
  myWidget.renderQuickReplyButtons(quickReplies); // optional, if your widget supports buttons
});
```

If your widget has quick-reply/suggestion-chip support, clicking a chip
should just call the same `onUserSend` handler with that chip's label as
the text — the engine treats it exactly like typed input.

## 5. (Optional) Show a greeting when the widget opens

```js
myWidget.onOpen(async () => {
  const { text, quickReplies } = await bot.greet();
  myWidget.renderBotBubble(text);
  myWidget.renderQuickReplyButtons(quickReplies);
});
```

## What the engine handles for you

- Matching user questions against all 121 FAQs (keyword-based)
- Greetings / goodbyes / thank-you replies
- Escalation phrases ("speak to a human", "complaint", "urgent", etc.) that skip straight to lead capture
- The full name → email → confirmation fallback flow, including re-asking politely if the name or email look invalid
- Handing you a clean `lead` object via `onLeadCaptured` the moment both name + email are captured, so you can pipe it anywhere (email, CRM, Slack, Google Sheet)

## Tuning match sensitivity

If the bot answers too eagerly with a wrong FAQ, raise the threshold; if it
falls back to lead-capture too often for real questions it should know,
lower it:

```js
const bot = new CIIAChatbotEngine({
  kbUrl: "/assets/chatbot/ciia-knowledge-base.json",
  matchThreshold: 0.28, // default — try 0.35–0.4 to be stricter, 0.2 to be looser
  onLeadCaptured: (lead) => { /* ... */ },
});
```

## Testing before you go live

Open `demo.html` in a browser (same folder as the two files above) to try
the conversation end-to-end — greeting, a few real questions, an
unanswerable question triggering the name/email flow, and "thanks/bye".
Check your browser console to see the `lead` object logged when the flow
completes.
