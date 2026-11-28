# Senior Email Deliverability & Anti-Spam Engineering Guide

**Target Inboxes:**
- HR / Job Inquiries: `naveenkumarstalin1@gmail.com`
- Freelance / Business Leads: `naveenkumars.work@gmail.com`

---

## 1. Why Test Emails Land in Spam (Root Causes)

When testing contact forms from external services or automated scripts, emails often trigger Google's spam filters for three primary technical reasons:

### A. Sender Spoofing vs. Header Misalignment (SPF / DKIM / DMARC)
- **The Trap:** If a contact form tries to send an email where the **`From:`** header is forged to match the visitor's email address (e.g. `From: recruiter@amazon.com`), Google checks the IP address of your web server against Amazon's **SPF (Sender Policy Framework)** record. Since your server is not authorized by Amazon, SPF immediately fails.
- **The Correct Architecture:**
  - Always send **`From:`** your own authenticated address or verified service domain (e.g. `From: "Naveenkumar Portfolio Dispatch" <your_account@gmail.com>`).
  - Set the visitor's email strictly in the **`Reply-To:`** header (`Reply-To: recruiter@amazon.com`).
  - When you hit "Reply" in Gmail, your client replies directly to the visitor, while Google's inbound SPF/DKIM checks pass with 100% alignment!

### B. Shared IP Reputation of Third-Party Relay Endpoints
- Generic contact form services (like raw Formspree, unverified mailto proxies, or generic form forwarders) share outbound IP pools with thousands of websites. If another user on that shared IP sends spam, the IP's reputation drops, causing Gmail to funnel incoming messages into `in:spam`.
- **The Google Apps Script Advantage:** Because Google Apps Script sends emails through Google's own internal mail infrastructure (`mail-sor-f*.google.com`), Google-to-Google deliveries have native DKIM authentication and the highest possible inbox placement score.

### C. Trigger Words and Naked Links
- Subject lines containing phrases like *"Free quote"*, *"Urgent action required"*, all-caps words, or suspicious shortened links (bit.ly) trigger Bayesian spam heuristics.
- Clean, structured subject formats like `[HR INQUIRY] Jane Doe - Full-Stack Developer Role` or `[FREELANCE LEAD] Acme Corp - Full-Stack Project` signal legitimate, structured business traffic to Gmail filters.

---

## 2. Practical Deliverability Checklist & Testing Protocol

| Verification Step | Purpose & Fix | Status |
| :--- | :--- | :---: |
| **1. Header Alignment** | Ensure `From:` is your verified account and `Reply-To:` is the recruiter/client email. | ✅ Implemented |
| **2. Clean Subject Prefix** | Use deterministic tags like `[HR INQUIRY]` and `[FREELANCE LEAD]`. | ✅ Implemented |
| **3. Automated Spam Rescue** | Schedule `rescuePortfolioLeadsFromSpam()` in Google Apps Script every 10 mins. | ✅ Implemented |
| **4. Gmail Safe-List Filter** | Set up a Gmail filter with *"Never send to Spam"* (instructions below). | 🚀 User Action |
| **5. Reply-Engagement Warmup** | Immediately reply to incoming test leads so Gmail recognizes the sender as an active contact. | 🚀 User Action |

---

## 3. How to Create the "Never Send to Spam" Gmail Filter (2-Minute Safeguard)

To guarantee that no portfolio email is ever caught in spam, configure this filter in both `naveenkumarstalin1@gmail.com` and `naveenkumars.work@gmail.com`:

1. Open Gmail at [https://mail.google.com/](https://mail.google.com/).
2. In the top search bar, click the **Show search options** slider icon (on the right).
3. In the **Has the words** field, enter:
   ```text
   "[HR INQUIRY]" OR "[FREELANCE LEAD]" OR "Portfolio Dispatch"
   ```
4. Click **Create filter** (next to Search).
5. Check these 3 boxes:
   - ✅ **Never send it to Spam**
   - ✅ **Always mark it as important**
   - ✅ **Apply the label:** Choose New Label $\to$ `Portfolio Leads`
6. Click **Create filter**.

Now, even if a user writes an unusual message containing trigger words, Gmail's filter rule overrides the spam classification and forces it directly into your **Primary Inbox**.
