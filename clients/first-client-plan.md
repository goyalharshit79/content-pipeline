# First client plan

Goal: one paying client for a custom AI agent. Route: a free two-week pilot for a business you contact yourself, then a paid monthly plan agreed before the pilot starts.

Research date: 11 Nov 2026. Most of the market evidence I found is vendor blogs and company-commissioned surveys, so treat the business ranking below as my judgment backed by thin data, not as proven.

---

## 1. Who to call first

Pick businesses where all four are true: many inquiries arrive on WhatsApp or phone, each inquiry is worth real money, the owner handles them personally, and their contact details are public.

| Rank | Business type | The task to offer | Why they're receptive |
|---|---|---|---|
| 1 | Real estate brokers and small builders | Reply to every portal or WhatsApp lead in minutes, qualify it, book the site visit | One deal pays for a year of the agent. Vendor reports put typical first response at 4 hours or more, and many inquiries come in on evenings and weekends |
| 2 | Clinics, dental, physio, diagnostics | Book appointments, send reminders, answer "timings, fees, address" | Clinics and local services are the most-cited small-business agent use. A missed call is a lost patient |
| 3 | Coaching, training and study-abroad consultants | Answer course inquiries, follow up until admission, send fee reminders | Seasonal rush of inquiries the owner can't keep up with |
| 4 | CA and tax firms | Chase clients for documents, send filing-date reminders, draft routine replies | Repeating deadlines, same messages every month |
| 5 | Manufacturers, traders and distributors who sell on IndiaMART | Reply to inquiries fast, draft quotes for approval | You know this world from your day job. Stay away from your employer's customers |

Start with **one** type for the first ten contacts. The script, the demo and the case study all get reused.

Two things working for you: surveys report that about 72% of small retailers are interested in automation tools, and Nasscom reports 65% of MSMEs don't know which tools to use. They want it and don't know where to start. One thing working against you: delayed payments are a known MSME problem, so take the first month in advance.

---

## 2. Where to get people to contact

Ordered by how likely they are to say yes.

1. **People you know.** Family, friends, your doctor, your CA, your landlord's broker. Ask each for one introduction. A warm introduction beats any list.
2. **Google Maps.** Search the business type plus your area. Recent reviews show the business is alive, and the listing has the business phone number, often WhatsApp. Reviews complaining "nobody picks up" or "no reply" are your best leads.
3. **Sector listings where the owner has published a business contact:**
   - Real estate: agent listings on 99acres and MagicBricks, and your city's CREDAI chapter site (CREDAI is organised by city chapters; member lists vary by chapter)
   - Clinics: Practo and Google Maps listings
   - Manufacturers and traders: IndiaMART and TradeIndia seller pages
   - Any local service: Justdial and Sulekha
4. **Instagram and LinkedIn.** Business profiles with a contact button. A DM that mentions something specific about their business is not a cold call.
5. **Rooms where owners gather.** A BNI chapter visit, your city's chamber of commerce events, and trade association meets. I could not confirm visitor rules for these, so check locally.

Do not buy a phone-number database. They're unreliable and they put you on the wrong side of the calling rules below.

### Calling rules you need to know

India's telecom regulator (TRAI) restricts promotional calls. Reports on the current rules say sales calls from an ordinary 10-digit mobile number count as a breach, complaints can get a number disconnected, and whether business-to-business calls are covered is being argued in the Delhi High Court right now. I'm not a lawyer and could not confirm the exact text.

Practical way to stay safe:

- Go in this order: introduction, walk-in, WhatsApp or DM or email to a published business contact, then a call only after they reply or to a published business landline.
- Keep it personal and low volume. Ten hand-picked businesses, not a hundred.
- If someone says no, stop contacting them.
- Never use an auto-dialler or recorded message.

Also check that your employment contract allows freelance work before you sign a client.

---

## 3. The offer

Say this in one breath:

> "I build an AI assistant for one task in your business. I run it free for two weeks at my cost. If it saves you the time we agree on, you keep it for a fixed monthly fee. If not, I switch it off and you owe nothing."

### What "free pilot" includes

- One task only, written down
- Two weeks of live use
- All running costs paid by you
- A human approves anything risky (the agent drafts, the owner or staff sends) for at least the first week

### What you get in return

- Their real numbers before and after (inquiries per day, reply time, hours spent)
- A short WhatsApp message or voice note you may use in a reel, with or without their name
- A yes-or-no decision on day 14

### Agree these before you build, not after

Your idea was that the owner starts paying once they see the saving. That only works if the price and the test are fixed up front. Otherwise day 14 becomes a negotiation with someone who has been getting it free.

1. **The one number that defines success.** Example: "every inquiry gets a reply within 5 minutes" or "you spend under 30 minutes a day on replies instead of 2 hours".
2. **The monthly price if it works.**
3. **What happens if it doesn't.** You switch it off and delete their data.

Put all three in a one-page note and have them reply "agreed" on WhatsApp.

---

## 4. What it costs you to run

Tokens are the small part. Worked example for a reply agent handling 100 conversations a day, about 6 model calls per conversation, roughly 3,000 tokens in and 300 out per call:

| Model | Price per million tokens (in / out) | Cost per month | Two-week pilot |
|---|---|---|---|
| Claude Haiku 5.5 | $0.10 / $0.50 | about $8 (₹730) | about ₹370 |
| Claude Sonnet 5.5 | $2 / $10 | about $162 (₹14,600) | about ₹7,300 |
| Claude Opus 5.5 | $4 / $20 | about $324 (₹29,000) | about ₹14,600 |

Rupee figures assume about ₹90 to the dollar; check today's rate. Prompt caching cuts the Sonnet and Opus figures a lot, because most of the input repeats.

What this means:

- **Run routine replies on the small model** and send only the hard cases to a bigger one. A pilot then costs you a few hundred rupees in tokens.
- **Set a hard spending cap** on the API key for each client, so a bug can't run up a bill.
- **WhatsApp has its own costs.** If you use the official WhatsApp Business API, replies to customers who messaged first are free or nearly free (sources disagree on a 1,000-per-month free limit from October 2026), business-started reminder messages are roughly ₹0.12 to ₹0.15 each, and a provider platform fee is commonly ₹1,000 or more a month. Check Meta's rate card before quoting.
- **Your real cost is your time.** Limit the pilot to something you can build in two or three evenings.

---

## 5. What to charge after the pilot

These are my suggested starting points, not researched market rates. Adjust to the business size.

| Part | First client | Later clients |
|---|---|---|
| Setup fee | Waived, in exchange for the case study | ₹15,000 to ₹40,000 depending on the task |
| Monthly fee | ₹4,000 to ₹8,000 | ₹6,000 to ₹15,000 |
| Included | Running costs up to an agreed number of conversations, fixes, small changes | Same |
| Above the limit | A simple per-100-conversations top-up | Same |

Rules that protect you:

- **One flat monthly fee that includes the tokens.** Owners don't want to hear about tokens. You keep the key and the margin.
- **Price against what it saves.** If it saves a staff member two hours a day, ₹6,000 a month is cheap, and you say so.
- **First month in advance**, then monthly.
- **One month's notice** either way. No lock-in makes the yes easier.

---

## 6. Call script

Keep it under two minutes. The goal of the call is a 20-minute meeting, not a sale.

**Open (who you are, why them)**

> "Hi, is this [name]? I'm Harshit. I build small AI assistants for [clinics / brokers]. I noticed [specific thing: your Google reviews mention it's hard to get through on the phone / you list 40 properties and reply on WhatsApp yourself]. Do you have two minutes?"

**One question (let them describe the pain)**

> "When a new inquiry comes in after hours or while you're busy, what happens to it?"

Then stop talking. Follow-ups if needed:

- "Roughly how many inquiries a day?"
- "Who replies, and how long does that take them?"
- "What does one lost inquiry cost you?"

**The offer**

> "Here's what I'd like to do. I'll build an assistant that [replies to every inquiry in minutes and books the visit]. You approve the messages at first. I run it free for two weeks and cover the cost. If it does what we agree, it's ₹[X] a month. If not, I switch it off."

**The ask**

> "Can I come by for 20 minutes this week to see how inquiries come in today? I'll bring a working demo."

**If they say...**

| They say | You say |
|---|---|
| "We already have someone doing this" | "Good, this doesn't replace them. It covers nights, weekends and the rush, and they approve what goes out." |
| "AI will say something wrong to my customers" | "That's why it only drafts in the first week. Nothing goes out without your approval until you trust it." |
| "What's the catch with free?" | "I'm starting out and need one real result I can show. You get the tool, I get the proof." |
| "How much later?" | Give the number. Never say "we'll see". |
| "Send me details" | "I'll WhatsApp a one-minute demo video. Can I call Thursday to hear what you think?" |
| "Not interested" | "No problem. Thanks for your time." Don't contact them again. |

**After every call:** note the date, what they said the pain was, and the next step.

---

## 7. Two-week pilot, day by day

| When | What happens |
|---|---|
| Before day 1 | Visit, watch how inquiries arrive, collect 20 to 30 real past questions and their answers. Send the one-page note, get "agreed". Record the "before" numbers |
| Days 1 to 3 | Build. Test against the real past questions |
| Days 4 to 7 | Live in draft mode: the agent writes, a person approves and sends. Fix what's wrong each evening |
| Days 8 to 13 | Live on the routine questions, drafts only for anything unusual. Send the owner a three-line daily summary |
| Day 14 | Show before and after on the agreed number. Ask for the decision and the testimonial |
| Day 15 on | Paid plan starts, or switch off and delete their data |

Keep a screen recording of the agent working from day 4. That, plus the day-14 numbers and the owner's message, is the reel.

---

## 8. Customer data

The agent will see the business's customer names and phone numbers. Keep it simple and say it out loud to the owner:

- Their data stays theirs and is used only for their agent
- Nothing of theirs appears in your content without written permission, and customer details are always hidden
- You delete it if they stop

India's data protection law (the DPDP Act) applies to how customer data is handled. I haven't checked its current rules in detail; do that before the first paid contract.

---

## 9. Targets

- 10 hand-picked businesses of one type
- 3 meetings
- 1 pilot, with a second lined up in case the first gives no clean number
- 1 paying client and 1 case-study reel

---

## Sources

- [Vi Business sector ranking for AI adoption](https://telecomtalk.info/vi-business-predicts-ai-revolution-for-msmes/1009128/)
- [PayNearby retailer index: UPI, Aadhaar banking and AI adoption](https://www.angelone.in/news/economy/upi-and-aadhaar-banking-dominate-msme-transactions-as-ai-adoption-rises-among-retailers)
- [Semi-urban and rural retail survey, 72% interested in automation](https://cxotoday.com/startups-smes/upi-and-aadhaar-banking-account-for-61-of-transactions-at-semi-urban-and-rural-msme-retail-stores/)
- [Nasscom whitepaper on AI for MSMEs](https://www.nasscom.in/ai/ai-enablement/pdf/enablement-of-ai-for-msme-whitepaper.pdf)
- [Policy Circle on MSME delayed payments](https://www.policycircle.org/?p=51184)
- [Sell.do on real estate lead leakage](https://www.sell.do/blog/real-estate-lead-leakage-brokers-2026)
- [Fonada on lead leakage in real estate sales teams](https://www.fonada.com/blog/how-to-reduce-lead-leakage-in-real-estate-sales-teams/)
- [Rework: agent use cases for small business](https://resources.rework.com/libraries/ai-agents/ai-agents-for-small-business)
- [Upwork: state of AI within SMBs 2026](https://www.upwork.com/resources/state-of-ai-in-smbs)
- [SS Rana on TRAI's spam-call crackdown](https://ssrana.in/articles/trais-crackdown-on-spam-calls-and-ai-driven-telemarketing/)
- [Bar and Bench on the TRAI amendment](https://www.barandbench.com/view-point/trais-crackdown-on-spam-calls-and-ai-driven-telemarketing)
- [India TV on promotional call number series and fines](https://www.indiatvnews.com/technology/news/trai-new-rules-promotional-calls-sms-to-have-standardised-identifiers-fines-increased-for-violations-2025-02-17-976560)
- [TRAI: TCCCPR regulation page](https://www.trai.gov.in/tcccpr)
- [MyOperator: WhatsApp Business API pricing in India 2026](https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026)
- [AiSensy: WhatsApp pricing update October 2026](https://m.aisensy.com/blog/whatsapp-pricing-update-october-2026/)
- [LeadSquared: lead generation sites for local businesses in India](https://www.leadsquared.com/learn/sales/lead-generation-websites-in-india-for-local-businesses/)
- [Startup Grind: finding B2B customers in tier-2 cities](https://www.startupgrind.com/forum/product-market-fit-16182/topic/how-to-find-b2b-customers-in-indias-tier-2-cities-without-buying-a-database-1210/)
- [CREDAI: about and city chapters](https://credai.org/abouts)
