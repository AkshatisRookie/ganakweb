# Waitlist → Google Sheet setup (about 10 minutes)

The website sends each sign-up to its own server route (`/api/waitlist`). The route checks the
details, then forwards them to a small Google Apps Script attached to your Sheet. The script
URL and a shared secret live only in environment variables. They are never in the code.

## 1. Create the Sheet
1. Go to sheets.google.com and create a blank sheet named **Ganak Waitlist**.
2. You don't need to add headers. The script creates a `Waitlist` tab with headers on the first sign-up.

## 2. Add the script
1. In the Sheet, open **Extensions → Apps Script**.
2. Delete what's there and paste everything from [`google-apps-script/Code.gs`](../google-apps-script/Code.gs).
3. Click **Save**.

## 3. Set the secret
1. Make a long random string, e.g. run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
2. In Apps Script, open **Project Settings (gear icon) → Script properties → Add script property**.
   - Property: `WAITLIST_SECRET`
   - Value: your random string
3. Save.

## 4. Deploy as a web app
1. Click **Deploy → New deployment**, then the gear next to "Select type" → **Web app**.
2. Set **Execute as: Me** and **Who has access: Anyone**.
   (The secret stops anyone else from writing to your sheet.)
3. Click **Deploy**, authorise with your Google account, and copy the **Web app URL**
   (it ends in `/exec`).

> If you edit the script later: **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**.
> The URL stays the same.

## 5. Add environment variables
**On Vercel:** Project → Settings → Environment Variables. Add both for Production (and Preview if you like):

| Name | Value |
|---|---|
| `GOOGLE_SCRIPT_URL` | the Web app URL from step 4 |
| `WAITLIST_SECRET` | the same random string from step 3 |

Then redeploy (Deployments → ⋯ → Redeploy).

**Locally (optional):** copy `.env.example` to `.env.local` and fill in both values. `.env.local` is git-ignored.
Without them, local sign-ups are only printed in the terminal and not saved.

## 6. Test
Submit the form on your live site. A row should appear in the `Waitlist` tab within a few seconds.

## What's stored
Timestamp, Name, Email, Phone (10 digits), Model (`ganak` / `ganak-pro`),
Source (`form` or `footer`). If someone signs up twice with the same email, their row is updated,
not duplicated.
