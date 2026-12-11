# Everything MCA

> **One platform. Your entire MCA journey.**

A complete, responsive **frontend prototype** of a SaaS academic and placement portal for MCA students.
React + Tailwind + React Router + Lucide + `localStorage` — no backend required.

---

## Project Overview

- **Goal**: Give MCA students one calm workspace for syllabus notes, placement research and interview prep.
- **Type**: Frontend prototype with demo auth and demo data persisted in the browser.
- **Design**: Notion/Linear-inspired minimalist UI — off-white surfaces, deep navy text, violet/electric-blue
  accents, soft shadows, generous whitespace, Inter + Plus Jakarta Sans.
- **Hard constraint honoured**: **no attendance, grades, CGPA or exam-result tracking anywhere** — not in the UI,
  the data model, or the admin tools.

> ⚠️ **All student, company, CTC, eligibility and interview data is fictional sample content.** Company names are
> used for realism only. Nothing here represents a real college placement claim.

---

## URLs

| Environment | URL |
| --- | --- |
| Sandbox preview | `https://3000-sbx-afe5a28be89f5a4efbe9e99a2d5b49cb.sandbox.westus2-prod.sspark.ai` |
| Production | _not deployed yet — ask which Cloudflare target to use_ |

---

## Demo Accounts

| Role | Email | Password |
| --- | --- | --- |
| Student | `animesh@mca.edu` | `demo1234` |
| Admin | `admin@mca.edu` | `admin1234` |

Registration accepts `@mca.edu`, `@college.edu` and `@university.edu` (configured in `src/data/colleges.js`).

---

## Tech Stack

- **React 19** (JavaScript, no TypeScript) + Vite 8
- **Tailwind CSS 3.4** with a custom design token set (`tailwind.config.js`)
- **React Router 7** (`BrowserRouter`, protected routes, SPA fallback via `public/_redirects`)
- **lucide-react** icons
- **jsPDF** — client-side PDF generation for topic notes
- **localStorage** for auth session, users, content and bookmarks

---

## Feature Checklist

### 1. Authentication (split-screen)
- Branding panel + tagline *"Everything you need for your MCA journey."*
- **Login**: college email, password, remember me, forgot password, one-click demo credential fill
- **Register**: full name, domain-validated college email, password + confirm (live strength meter and match
  indicator), semester selector, demo-terms checkbox
- **Forgot password**: demo reset-link flow (no email is actually sent)

### 2. Main Dashboard
- Collapsible sidebar (desktop rail collapses to icons; mobile is a slide-over drawer)
- Sidebar nav: Overview, Academics, Placement Hub, Resources, Bookmarks, Announcements, Profile, Settings
  (+ Admin Dashboard for admins)
- Top bar: global search (⌘K / Ctrl+K command palette), notification dropdown, user avatar menu
- Welcome banner with time-aware greeting and live counts
- Two hero cards (**Academics**, **Placement Hub**)
- Feeds: recent notes, viewed subjects, upcoming placements, announcements

### 3. Academics
- **Subject grid** (6 subjects): DBMS, DSA, Python Programming, Operating Systems, Computer Networks,
  Web Technologies — name, code, semester, unit count, description, tags, PDF/video/FAQ indicators
- Search + semester filter
- **Subject detail**: breadcrumbs, topic search, expandable syllabus units
- **Topic detail** with three tabs:
  - *Written Notes* — paragraphs, key points, code snippet, PDF download/print (generated with jsPDF)
  - *Video Notes* — embedded player, title, description, duration, related links
  - *FAQs* — expandable Q&A with **Important** badges
- Bookmark any subject or topic; previous/next topic navigation

### 4. Placement Hub
- Overview: *"Your career starts here."*, KPI stats, multi-filter search (text, CTC band, location, role, skill,
  eligibility), persistent demo-data notice
- **Company directory** (12): TCS, Infosys, Accenture, Wipro, Capgemini, Deloitte, Cognizant, IBM, LTIMindtree,
  Tech Mahindra, HCLTech, Amazon — logo tile, industry, roles, CTC, location, last visited year
- **Company detail** with seven sections:
  1. Overview — bio, industry, size, website/careers links
  2. Open Roles — title, description, CTC, location, job type, openings
  3. Eligibility — degree, academic cutoffs, backlog rules, gap, additional conditions
  4. Skills — interactive Core / Plus tags linking into the resource library
  5. Selection Process — visual numbered stage timeline (OA → Aptitude → Coding → Tech/Managerial/HR)
  6. Prep Guide — aptitude / coding / technical tracks
  7. Alumni Experiences — fictional demo profiles with rounds, questions, strategy, advice and consent notes
- **Experiences feed**: filter by company, year, round type and outcome; expandable cards
- **Prep hub**: 9 categorised tracks (Aptitude, Reasoning, Verbal, DSA, Programming, DBMS, OS, CN,
  Technical & HR Interviews) + recommended path

### 5. Resources & Bookmarks
- Centralised searchable library across notes, PDFs, videos, company prep and experiences
- Type filters with counts, subject filter, one-click bookmarking
- **Bookmarks**: per-user saved list, kind filters (subject/topic/company/resource), remove items

### 6. Admin Dashboard (localStorage-backed CRUD)
- KPI strip (subjects, units, topics, companies, experiences, students)
- **Subjects**: create/edit/delete with all metadata and tags
- **Units & Topics**: hierarchical manager — add/edit/delete units and topics, edit notes, code, video and FAQ
- **Companies**: create/edit/delete with roles (pipe-delimited `Title | CTC | Location`) and skills
  (`Skill | Core/Plus`); auto-defaults for stages, eligibility and prep guide
- **Experiences**: create/edit/delete linked to companies
- **Students**: view, suspend/reactivate, remove accounts
- Confirmation dialogs for every delete + toast notifications for every mutation

### 7. Also included
Announcements (pinned notices, category filters), Profile (inline editing), Settings (appearance density,
notification preferences, password change, reset demo content, clear bookmarks), Help page,
landing page, 404 page.

---

## Routes

| Path | Description |
| --- | --- |
| `/` | Public landing page |
| `/login` | Split-screen login |
| `/register` | Split-screen registration |
| `/forgot-password` | Demo password reset |
| `/dashboard` | Overview + feeds |
| `/academics` | Subject grid |
| `/academics/:subjectId` | Syllabus / units |
| `/academics/:subjectId/topics/:topicId` | Notes · Video · FAQ tabs |
| `/placement` | Company directory + filters |
| `/placement/companies/:companyId` | Seven-section company profile |
| `/placement/experiences` | Filterable experience feed |
| `/placement/prep` | Categorised prep hub |
| `/resources` | Searchable resource library (`?q=`) |
| `/bookmarks` | Saved items |
| `/announcements` | Notice board |
| `/profile`, `/settings`, `/help` | Account + docs |
| `/admin` | Admin CRUD dashboard (admin role only) |

---

## Data Architecture

```
src/
├── data/
│   ├── colleges.js        # demo college, allowed email domains, password strength
│   ├── users.js           # demo accounts (student + admin)
│   ├── subjects/          # one file per subject + builder.js, index.js
│   ├── companies.js       # 12 company profiles (roles, stages, eligibility, prep)
│   ├── experiences.js     # 15 fictional interview experiences
│   ├── resources.js       # resource library + prep categories
│   └── announcements.js   # notices + notification seeds
├── context/
│   ├── AuthContext.jsx    # login / register / logout / profile / password
│   ├── DataContext.jsx    # content CRUD + per-user bookmarks + seed versioning
│   ├── ToastContext.jsx   # toast notifications
│   └── UIContext.jsx      # sidebar, search, notifications, density
├── lib/
│   ├── storage.js         # namespaced `emca:` localStorage wrapper
│   ├── dataClient.js      # ← the backend seam (see below)
│   ├── pdf.js             # jsPDF notes generator
│   └── utils.js           # formatting, search, debounce helpers
```

### Backend integration seam

Every read/write goes through `src/lib/storage.js` → `src/lib/dataClient.js`. Views never touch
`localStorage` directly, so swapping in a Node/Express + MongoDB API requires **no page-level changes**:

```
GET    /api/subjects          POST   /api/subjects
PATCH  /api/subjects/:id      DELETE /api/subjects/:id
GET    /api/companies         POST   /api/companies
GET    /api/experiences       POST   /api/experiences
GET    /api/resources         GET    /api/announcements
GET    /api/users             PATCH  /api/users/:id
GET    /api/bookmarks?user=:id
POST   /api/auth/login        POST   /api/auth/register
```

**Storage keys**: `emca:users`, `emca:session`, `emca:subjects`, `emca:companies`, `emca:experiences`,
`emca:resources`, `emca:announcements`, `emca:bookmarksByUser:<userId>`, `emca:seedVersion`.

Seed data is versioned (`SEED_VERSION` in `DataContext.jsx`); bumping it re-seeds content without touching
accounts or bookmarks.

---

## User Guide

1. Open `/` and click **Explore the demo** (or go to `/login`).
2. Click a demo credential card to auto-fill, then **Sign in**.
3. **Academics** → pick a subject → expand a unit → open a topic → switch between Notes / Video / FAQs.
   Use **Download PDF** to generate the notes file.
4. **Placement Hub** → filter the directory → open a company → step through the seven sections.
5. Use the **bookmark icon** anywhere, then check **Bookmarks**.
6. Press **⌘K** / **Ctrl+K** to search subjects, topics, companies and resources.
7. Sign in as **admin** (`admin@mca.edu`) to open **Admin Dashboard** and exercise CRUD.
8. **Settings → Data & demo** resets seed content if you want a clean slate.

---

## Local Development

```bash
npm install
npm run build          # vite build → dist/
pm2 start ecosystem.config.cjs   # serves dist on :3000 via wrangler pages dev
curl http://localhost:3000
```

`public/_redirects` (`/* /index.html 200`) gives SPA deep-link support on Cloudflare Pages.

---

## Deployment Status

- **Platform target**: Cloudflare Pages (static SPA — no server runtime needed)
- **Status**: ⏳ Not deployed. Two paths are available (user's own Cloudflare account via wrangler, or
  Genspark-hosted). Awaiting user choice.
- **Build verified**: `vite build` passes; all routes (`/`, `/login`, `/dashboard`, `/academics/dbms`,
  `/placement/companies/tcs`, `/admin`) return 200 with zero browser console errors.

---

## Known Limitations (prototype scope)

- Passwords are stored in plain text in `localStorage` — **demo only**, never for production.
- No backend, no real PDF assets (PDFs are generated client-side from topic content).
- Video player uses placeholder demo media.
- Dark mode is intentionally out of scope.
- Notification preferences are stored but not enforced (no email pipeline).
