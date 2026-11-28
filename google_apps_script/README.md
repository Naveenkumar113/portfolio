# Google Apps Script Setup Guide (Inbox Placement & Spam Rescue)

This script provides 100% Google-to-Google inbox placement for **Naveenkumar S.**'s portfolio inquiries, complete with automatic labeling and a scheduled spam rescue engine.

---

### Step 1: Create the Google Apps Script
1. Go to [https://script.google.com/](https://script.google.com/) while logged into your Google account (`naveenkumarstalin1@gmail.com` or `naveenkumars.work@gmail.com`).
2. Click **New Project**.
3. Rename the project to **Portfolio Contact Webhook**.
4. In the editor, delete any placeholder code in `Code.gs` and paste the full contents of [`Code.gs`](./Code.gs).
5. Click **Save** (disk icon or `Ctrl + S`).

---

### Step 2: Deploy as a Web App
1. At the top right of the editor, click **Deploy** > **New deployment**.
2. Click the gear icon (Select type) and choose **Web app**.
3. Configure the deployment settings:
   - **Description:** `Portfolio Lead Webhook v1`
   - **Execute as:** `Me (your email)`
   - **Who has access:** **`Anyone`** *(Important: Must be 'Anyone' so submissions from your website can reach the script)*.
4. Click **Deploy**.
5. When prompted, click **Authorize Access**, select your Google account, and click **Allow**.
6. Copy the **Web App URL** (it will look like `https://script.google.com/macros/s/AKfycb.../exec`).

---

### Step 3: Wire into Your Portfolio Frontend
In your portfolio root directory, open or create `.env`:
```env
VITE_INQUIRY_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```
*(On Vercel, add `VITE_INQUIRY_WEBHOOK_URL` under **Project Settings > Environment Variables**)*.

---

### Step 4: Activate Automated Spam Rescue
1. In the Google Apps Script editor, open the function dropdown at the top toolbar (next to "Debug").
2. Select **`setupSpamRescueTrigger`** and click **Run**.
3. This creates a time-driven background job that automatically scans `in:spam` every 10 minutes, rescues any misplaced portfolio threads back to the **Inbox**, marks them as **Important**, and applies the `Portfolio/HR` or `Portfolio/Freelance` label!
