# 🧭 Pathfinder — From Confusion to Completion

<div align="center">

![Pathfinder](https://img.shields.io/badge/Pathfinder-Live-36D6C5?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-2.0-0B1220?style=for-the-badge)
![Platform](https://img.shields.io/badge/Web-PWA-36D6C5?style=for-the-badge)
![Backend](https://img.shields.io/badge/Backend-Supabase-3ECF8E?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**Type anything. Get a real, verified, step-by-step roadmap.**

*English • हिन्दी • বাংলা • Hinglish — no Aadhaar, no bank details, no OTP, no password ever asked.*

[🚀 Live Demo](https://aryancodes-dev.github.io/pathfinder/) • [📖 How to Use](#-how-to-use) • [⚙️ Backend Setup](#️-backend-setup-supabase) • [🤝 Contributing](#-contributing)

</div>

---

## ✨ What is Pathfinder?

**Pathfinder finds the actual solution to anything you want to do in India.**

> *"Mujhe government se student ke liye paisa chahiye college fees ke liye"*
> → Pathfinder understands it, finds **Student Financial Assistance**, and builds your personal roadmap.

No more Googling for hours. No more guessing which form, which website, which documents.
**Describe anything → Pathfinder finds the actual solution.**

---

## 🎯 Features

### 🔍 Universal Search — The Core
| Feature | What it does |
|---|---|
| **Describe anything** | Type any goal in plain words — a procedure, scheme, document, complaint, anything |
| **Intent understanding** | Understands incomplete, misspelled, and mixed-language queries |
| **Spelling auto-detect** | `scholorship` → `scholarship`, `domisile certifcate` → `domicile certificate`, `addhar` → `aadhaar` — corrected instantly, with a "Use corrected words" / "Keep my words" choice |
| **Multilingual** | English, Hindi, Bengali, Hinglish — plus Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Odia, Punjabi, Assamese search-ready |
| **Voice input** | Tap the mic, speak your goal, edit the text if needed |
| **Autocomplete + Recent searches** | Faster second time, every time |
| **"I don't know what I need" mode** | Describe your problem in plain words — Pathfinder suggests possible solutions and explains the difference |

### 🗺️ Personalised Roadmaps
- **Adaptive, not generic** — your roadmap changes with your answers (state, district, student?, income range — all skippable)
- **Simple steps** — what to do, why, where, which documents, what button to tap, what to enter, what happens next, and what to do if something goes wrong
- **Document checklist** — Available / Need to obtain / Uploaded / Not applicable, with live progress
- **Alternative routes** — online / offline / CSC / office, with pros and cons of each
- **Troubleshooting** — procedure-specific help for 9 common problems ("Something went wrong")
- **Drafts** — copy, edit and download application drafts. **Never submitted without your explicit confirmation**
- **Progress saved automatically** — close the app, come back, resume where you left off

### ✅ Verified Procedures — 24 and Growing
Every procedure carries a **real official link, department, last-verified date, and honest fee/deadline text**.

| Category | Examples |
|---|---|
| 🎓 Education & Scholarships | National Scholarship Portal, student financial assistance |
| 📄 Documents & Certificates | Birth, caste, income, domicile, ration card, driving licence |
| 💰 Financial Assistance | Lakshmir Bhandar, Annapurna Bhandar, Mudra / PMEGP loans |
| 🏥 Health & Benefits | Ayushman Bharat, PM-KISAN, PMAY |
| 🏢 Jobs & Business | Udyam / MSME registration, government jobs |
| 🛡️ Legal & Complaints | Cyber-fraud (1930 / cybercrime.gov.in), electricity complaints, lost-document recovery, appeals |

> **Honesty rule:** if a procedure is not verified yet, Pathfinder says so plainly — *"Not yet verified — check the official site"* — and never invents a link, fee, deadline, or address.

### 🔔 Notifications
- Bell with unread-count badge (red for overdue / today)
- Deadlines within 7 days, due / passed reminders, completed roadmaps
- Tap a notification to open that roadmap
- Settings → Notifications: in-app / deadline / reminder toggles, browser notifications, test notification

### 👤 Real Login + User Database
- **Sign up / Sign in** with email + password
- **True email OTP** — send code + verify, no fake OTP
- **Continue with Google**
- **Forgot password** + sign out
- Every real sign-in creates a **profiles** row in Supabase (name, email, joined date, last active)
- Your roadmaps sync by user ID — **sign in on any device, see the same roadmaps**
- No fake users. No demo accounts. A profile exists only after a real sign-in.

### 🤖 AI Mode
| Mode | What it is |
|---|---|
| **Built-in only (no key)** — default | Pathfinder's own brain. Works fully, no key needed. Every user gets this. |
| **Groq / Gemini** — optional | Live AI on top, if *you* (the owner) paste your own free key. Your key stays only on your device — other users never need a key and never get yours. |

### 🎨 Design
- Dark navy `#0B1220` / `#162238`, teal `#36D6C5`, light `#E9F2FF`
- Desktop sidebar + right deadline/task/activity panel
- Mobile bottom nav (Home / My Plans / Explore / Saved) + **"+ New roadmap"** FAB
- 16px cards, Inter font, light + dark mode, low-data mode
- Mobile-first, no horizontal overflow, touch targets ≥ 44×44px

---

## 🚀 How to Use

### For Users — 30 Seconds to Your First Roadmap
1. **Open Pathfinder** — no sign-up needed to start
2. **Type anything** — e.g. `scholarship apply karna hai`, `domicile certificate`, `passport banana hai`
3. **Answer 1–2 questions** if asked (state, student? — all skippable)
4. **Follow your roadmap** — step by step, ticking each step done
5. **Save it** — it autosaves, so you can resume anytime from **My Plans**
6. **Set a reminder** — for any deadline, from the roadmap itself

### Explore Without Searching
Tap **Explore** → pick a category (Education, Documents, Health, Jobs…) → tap a Quick Start chip → your roadmap is ready.

### "I Don't Know What I Need"
Tap it on the home screen, describe your problem in plain words, and Pathfinder will suggest what you might actually need.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (single-page app) |
| PWA | Manifest + Service Worker, installable, offline-ready |
| Backend | **Supabase** (free) — Auth, PostgreSQL, Row Level Security |
| AI | Built-in rule engine + optional Groq / Gemini (owner key only) |
| Hosting | GitHub Pages |

---

## 📁 Project Structure

```
pathfinder/
├── index.html          # The app — UI, layout, all screens
├── style.css           # All styling — colours, layout, mobile + desktop
├── app.js              # All logic — search, roadmaps, auth, sync, notifications
├── manifest.json       # PWA manifest
├── sw.js               # Service worker (offline + install)
├── icon.webp           # App icon
└── README.md           # You are here
```

---

## ⚙️ Backend Setup (Supabase)

> **Only the owner does this once. Other users just open the app and use it — no Supabase account, no keys, no SQL for them.**

### Step 1 — Create the project
1. Go to https://supabase.com/ → **New project**
2. Name it **`Pathfinder`**, choose the Free plan, create it

### Step 2 — Copy the keys
1. In your Pathfinder project → **Settings → API**
2. Copy the **Project URL** — looks like `https://jfgnjsqgakweotbocujl.supabase.co`
3. Copy the **Publishable key** — starts with `sb_publishable_…`
4. ⚠️ **Never** copy the `service_role` / secret key into the app, and never send any key in chat

### Step 3 — Paste them in Pathfinder
1. Open Pathfinder → **Settings → Backend**
2. Paste the **Project URL** in the first box
3. Paste the **Publishable key** in the second box
4. Tap **Save, connect & sync**

### Step 4 — Run the setup SQL
1. In Pathfinder → Settings → Backend, tap **Copy setup SQL**
2. In Supabase → **SQL Editor → New query** → paste it → **Run**
3. It must say: **"Success. No rows returned."**
4. Back in Pathfinder, tap **Save, connect & sync** again — it should say **Connected**

> If it says **HTTP 404**, the SQL was run in the wrong project, or not run yet. Check the project name at the top of Supabase — it must say **Pathfinder**, not StudySOS — then re-run the SQL there.

### Step 5 — Enable Google sign-in (optional)
Supabase → **Authentication → Providers** → enable **Email** and **Google**.

---

## 🌐 Deploy to GitHub Pages

1. Create a **Public** repo named **`pathfinder`** on GitHub
2. Upload **all files** from this folder to the repo root (`index.html` at the root)
3. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` → Folder: `/ (root)` → **Save**
4. Your site goes live at `https://aryancodes-dev.github.io/pathfinder/`

---

## 🔒 Privacy & Security

- No API keys are hardcoded in the app — ever
- Your Supabase keys are entered by you, stored only on your device
- Pathfinder never asks for Aadhaar number, bank details, OTP, or passwords
- Your data syncs under **your** user ID only — Row Level Security means no user can see another user's data
- AI keys (Groq / Gemini) are owner-only and device-only

---

## 🤝 Contributing

Found a wrong link, a changed fee, or a missing procedure?
Open an issue with the **official source link** — verified procedures only, no invented data.

---

<div align="center">

**Built by [Aryan Kumar Shah](https://github.com/aryancodes-dev) — Aspiring Software Developer**

*From confusion to completion.* 🧭

</div>
