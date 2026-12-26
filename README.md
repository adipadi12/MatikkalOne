# Matikkal One

**Sales Force Automation (SFA) & HR Platform for Matikkal Ayurveda Pharmaceuticals**

Matikkal One is a web-based tool that helps the Matikkal team manage day-to-day sales operations, HR tasks, and business analytics — all in one place. It runs in any modern browser and works on both desktop and mobile.

---

## What Can It Do?

| Module | What it's for |
|---|---|
| **Dashboard** | See a high-level overview of sales, team performance, and key numbers at a glance |
| **Doctor CRM** | Keep track of doctors — who was visited, what products were discussed, follow-up dates |
| **Chemist Management** | Manage chemist (pharmacy) details, orders, and stock availability |
| **Stockist Portal** | Monitor distributor inventory, low-stock alerts, and near-expiry batches |
| **Daily Performance Report (DPR)** | Field reps submit daily visit reports; managers review and approve them |
| **Attendance & Field Tracking** | GPS-verified check-in/check-out with selfie capture for the field team |
| **Target & Incentives** | Set monthly sales targets, track achievement, and view the incentive leaderboard |
| **Expense Management** | Submit, review, and approve expense claims (3-tier approval: Manager → Accounts → Payment) |
| **HR & Employees** | Manage employee records, leave requests, and leave balances |
| **Sales Analytics** | Charts and reports on sales trends, product performance, and territory analysis |

---

## User Roles

Each person logs in with their email and sees only what's relevant to their role:

| Role | Who | What they see |
|---|---|---|
| **Admin / Owner** | Company management | Everything — full dashboard, all modules, all data |
| **MR (Medical Representative)** | Field sales reps | Their own dashboard, attendance, DPR, assigned doctors/chemists, targets, expenses |
| **ASM (Area Sales Manager)** | Area-level managers | Territory overview, team DPRs, expense approvals, doctor/chemist data for their area |
| **RSM (Regional Sales Manager)** | Regional heads | Regional analytics, all ASM territories, DPR reviews, expense approvals |
| **Stockist** | Distributors | Their own inventory portal — stock levels, orders, near-expiry items |
| **HR / Accounts** | HR and accounts team | Employee management, leave approvals, attendance reports, expense processing & payments |

---

## Getting Started

### What You Need

- **Node.js** version 18 or higher — [download here](https://nodejs.org/)
- A terminal / command prompt

### Step-by-Step Setup

1. **Download or clone the project**
   ```bash
   git clone <your-repo-url>
   cd MatikkalOne
   ```

2. **Install dependencies** (only needed the first time, or when `package.json` changes)
   ```bash
   npm install
   ```

3. **Start the app** (for local development)
   ```bash
   npm run dev
   ```
   The app will open automatically at **http://localhost:3000**

4. **Build for production** (creates optimised files ready for hosting)
   ```bash
   npm run build
   ```
   The built files will be in the `dist/` folder.

5. **Preview the production build** (to test the built version locally)
   ```bash
   npm run preview
   ```

---

## How to Log In

Open the app in your browser and enter your **company email** and **password**.

> **For IT / Admin:** User accounts are defined in `src/data/mockData.ts` under the `users` array. In production, replace this with your API integration. Each user object needs at minimum:
> ```
> { id, name, email, phone, role, designation, isActive: true }
> ```
> Valid roles: `admin`, `mr`, `asm`, `rsm`, `stockist`, `hr`

---

## Folder Structure (for developers)

```
MatikkalOne/
├── public/                  # Static assets (logo, icons)
├── src/
│   ├── components/          # Reusable UI pieces
│   │   ├── attendance/      #   Attendance-related (camera, GPS, tour planner)
│   │   ├── common/          #   Shared (modals, cards, badges, search bars)
│   │   ├── doctor/          #   Doctor form modal
│   │   ├── dpr/             #   DPR form and review modals
│   │   ├── expense/         #   Expense claim modal
│   │   ├── hr/              #   Employee forms, leave modals, attendance table
│   │   └── layout/          #   Navbar, Sidebar, Mobile navigation
│   ├── context/             # App-wide state (auth + data)
│   │   ├── AuthContext.tsx   #   Login/logout, current user
│   │   └── AppContext.tsx    #   All business data + CRUD operations
│   ├── data/                # Initial data & localStorage helpers
│   │   ├── mockData.ts       #   Users, employees, products
│   │   ├── mockDataExtended.ts # Doctors, chemists, stockists, targets, attendance, leave
│   │   ├── mockDataComplete.ts # DPRs, expenses, tour plans, inventory, leaderboard
│   │   ├── index.ts          #   Re-exports everything from the above
│   │   └── storage.ts        #   LocalStorage read/write utilities
│   ├── pages/               # Full-page views (one per module)
│   ├── types/               # TypeScript type definitions
│   │   ├── auth.ts           #   User, roles, login
│   │   ├── hr.ts             #   Employee, attendance, leave
│   │   ├── sfa.ts            #   Doctor, chemist, DPR, tour plan
│   │   ├── sales.ts          #   Product, stockist, target, incentive
│   │   └── expense.ts        #   Expense claim, items
│   ├── utils/               # Helpers (PDF export, Excel export, formatters)
│   ├── App.tsx              # Main app shell (routing by role)
│   ├── main.tsx             # Entry point
│   └── index.css            # Tailwind CSS + custom styles
├── index.html               # HTML shell
├── package.json             # Dependencies & scripts
├── tailwind.config.js       # Tailwind theme (brand colours, fonts)
├── tsconfig.json            # TypeScript config
└── vite.config.ts           # Vite build config (dev server on port 3000)
```

---

## How Data Works

Right now, all data lives in your browser's **localStorage**. That means:

- ✅ Data survives page refreshes
- ✅ You can add doctors, submit DPRs, approve expenses — everything works
- ⚠️ Data is **per-browser** — if you open a different browser or clear your cache, you start fresh
- ⚠️ Other team members can't see each other's data

### To connect a real backend (next step)

The app is designed to make this easy. All data flows through two files:

1. **`src/context/AuthContext.tsx`** — handles login. Replace the `login()` function with an API call.
2. **`src/context/AppContext.tsx`** — handles all business data. Each `add___()` / `update___()` function is a single place to wire up an API call (POST/PUT).
3. **`src/data/storage.ts`** — localStorage helpers. In a backend setup, this becomes your caching layer or can be removed entirely.

---

## Deploying to Production

After running `npm run build`, you'll have a `dist/` folder with static HTML/CSS/JS files. You can host these on:

- **Any static hosting** — Netlify, Vercel, AWS S3 + CloudFront, Firebase Hosting
- **Your own server** — just point nginx/apache to serve the `dist/` folder

Example with Netlify:
```bash
# Install Netlify CLI (one time)
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

---

## Quick Tips

- **Clearing data**: Open browser DevTools → Application → Local Storage → Clear all `matikkal_*` keys
- **Exporting reports**: Most pages have "Export PDF" and "Export Excel" buttons in the top-right
- **Mobile**: The app has a bottom navigation bar on mobile screens — no separate mobile app needed

---

## Tech Stack (for developers)

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| Tailwind CSS | Styling |
| Recharts | Charts & graphs |
| Lucide React | Icons |
| jsPDF + autoTable | PDF export |
| SheetJS (xlsx) | Excel export |

---

## Need Help?

- **App issues**: Contact the IT team
- **Code changes**: See the folder structure above to find the right file
- **Adding a new user**: Add an entry to the `users` array in `src/data/mockData.ts` (or via your backend API once integrated)

---

*Matikkal Ayurveda Pharmaceuticals Pvt Ltd — Excellence in Ayurvedic Healthcare*
