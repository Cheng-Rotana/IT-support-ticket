# 🎧 HelpDesk — Enterprise IT Support & Ticket Management System (Vue 3)

An enterprise-grade, responsive IT Support and Incident Management platform rebuilt with **Vue 3 (Composition API) + Vite**, featuring **Role-Based Access Control (RBAC)**, multi-tier ticket escalation, real-time analytics, hardware/network diagnostics lab, progressive vector avatars, and bilingual support (**English & Khmer ភាសាខ្មែរ**).

---

## 🌟 Feature Guide: Purpose & How Each Feature Works

### 1. 🔐 Authentication, Password Hashing & Session Guard
* **Purpose**: Protect user accounts against brute-force attacks, weak passwords, and session tampering without needing a separate backend server.
* **How it works**:
  * Passwords are hashed client-side using synchronous **FIPS 180-4 SHA-256 with per-user random salts** (`sha256$<salt>$<digest>`) in `src/utils/security.js`. Legacy plaintext passwords are automatically upgraded on load/login.
  * **Brute-Force Lockout**: 5 consecutive failed login attempts lock that email for **60 seconds**.
  * **Session Integrity & Timeout**: Login issues a signed session token (`helpdesk_session_sig`) and tracks user activity (`click`/`keydown` in `App.vue`). Idle sessions expire after **30 minutes** unless *Remember this device* is checked.
  * **Password Strength Meter**: Registration (`AuthModal.vue`) and password changes (`ChangePasswordModal.vue`) display a live 4-level strength bar.

### 2. 👥 Role-Based Access Control (RBAC) & Scalable Users Directory
* **Purpose**: Enforce strict separation of duties across IT tiers while supporting 300+ staff accounts smoothly.
* **How it works**:
  * **4 Roles**: Super Admin (`super_admin`), Specialist (`specialist`), Service Desk (`service_desk`), and Employee (`employee`).
  * **Search, Filter & Pagination (`UsersView.vue`)**: Live search by name/email/department, role filter pills with real-time counts, department filter, and pagination (`10 / 25 / 50 / 100` per page).
  * **Promotion & Protection**: Super Admin can promote users or reset temporary passwords (`PromoteUserModal.vue`, `ResetPasswordModal.vue`), while the Primary Super Admin (`chengrathana14@gmail.com`) is permanently protected from deletion, demotion, or external password resets.
  * **Security Audit Log**: Super Admin can expand the **🛡️ Security Audit Log** in `Users & Roles` to inspect logins, lockouts, password changes, role promotions, and blocked unauthorized actions.

### 3. 🎫 Ticket Management (Table + Kanban Board) & Email Notifications
* **Purpose**: Track IT incidents from creation to resolution, let technicians visually manage workload, and notify assigned staff by email.
* **How it works**:
  * **Create Ticket (`CreateTicketModal.vue`)**: Dynamically lists real Specialists and Service Desk agents from the store, previews the selected agent's email/role, and triggers `sendTicketAssignmentEmail()` via `src/composables/useEmail.js` (EmailJS-ready with simulated console fallback).
  * **Table ⇋ Kanban Toggle (`TicketsView.vue`)**: Switch between the filterable ticket table and a 5-column **Kanban Board** (`Open`, `In Progress`, `Escalated`, `Resolved`, `Closed`). Elevated roles can drag-and-drop cards between columns to update status (`updateTicketStatus()`).
  * **XSS Sanitization**: All ticket titles, descriptions, and solutions pass through `sanitizeInput()`.

### 4. 🛠️ Ticket Detail Drawer & Root Cause / Resolution Workflow
* **Purpose**: Let IT staff triage tickets and record official fixes while allowing Employees to document Computer hardware causes.
* **How it works**:
  * Clicking any ticket opens `TicketDetailDrawer.vue` with dynamic assignee selection, status/priority controls, and full activity history.
  * **Employee Computer Rule**: Employees can edit the description/cause **only** when `category === 'Computer'`; Software and Network tickets stay read-only for Employees.
  * **Official Resolutions**: Service Desk, Specialists, and Super Admin can record solutions and mark tickets **Resolved**.

### 5. 🎧 Direct Contact Service Desk Hotline
* **Purpose**: Give staff a fast emergency channel (`Ext. #4357`) for urgent IT issues.
* **How it works**: Submitting `ContactServiceDeskModal.vue` sanitizes the input, creates a tracked ticket, and auto-routes it to Tier 1 Service Desk (`Peter Parker`).

### 6. 🧪 Diagnostics & Testing Lab
* **Purpose**: Simulate hardware, network, and software health checks and convert detected faults into tracked tickets.
* **How it works**: Specialists and Super Admin run simulated tests in `DiagnosticsView.vue` and can generate pre-filled error tickets directly from test results.

### 7. 📊 Analytics, Reports & Safe CSV Export
* **Purpose**: Provide management visibility into SLA compliance, category trends, and team performance.
* **How it works**: `AnalyticsView.vue`, `ReportsView.vue`, and `TeamView.vue` render live metrics and support print/CSV export protected against **CSV Formula Injection (`CWE-1236`)** via `escapeCsvCell()`.

### 8. 🌓 Theme & Bilingual Support (English / Khmer)
* **Purpose**: Support Light/Dark mode preferences and full English + Khmer (`ភាសាខ្មែរ`) localization.
* **How it works**: Toggle from the header or `CustomizeModal.vue`; preferences persist in `localStorage` and dictionary keys live in `src/constants/i18n.js`.

---

## 👥 The 4 Roles & Permission Matrix

```
                     👑 Super Admin (chengrathana14@gmail.com)
                                 │
            ┌────────────────────┴────────────────────┐
            ▼                                         ▼
   ⚙️ Specialist (Tier 2/3)                  🎧 Service Desk (Tier 1)
   (Technical Diagnostics & Solutions)       (Hotline Triage & First Response)
            │                                         │
            └────────────────────┬────────────────────┘
                                 ▼
                         👤 Employee
                 (Self-Service & Cause Editing)
```

| Permission / Capability | 👑 Super Admin | ⚙️ Specialist | 🎧 Service Desk | 👤 Employee |
| :--- | :---: | :---: | :---: | :---: |
| **View All Tickets** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **Create New Ticket** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **Contact Service Desk Hotline** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **Edit Cause of Computer Issues** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ **Yes** |
| **Edit Cause of Software / Network** | ✅ Yes | ✅ Yes | ✅ Yes | ❌ Locked |
| **Change Status, Priority & Assignee**| ✅ Yes | ✅ Yes | ✅ Yes | ❌ Locked |
| **Document Official Solutions** | ✅ Yes | ✅ Yes | ✅ Yes | ❌ Locked |
| **Run Diagnostics & Lab Tests** | ✅ Yes | ✅ Yes | ⚠️ Restricted | ❌ Locked |
| **Promote & Assign Staff Roles** | ✅ **Yes (Exclusive)** | ❌ Locked | ❌ Locked | ❌ Locked |
| **Delete User Accounts** | ✅ Yes | ❌ Locked | ❌ Locked | ❌ Locked |

---

## 🚀 Getting Started with Vue 3

### Prerequisites
* [Node.js](https://nodejs.org/) (version 18 or newer installed).

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to the displayed Vite URL (typically **`http://localhost:5173/`**).

### 3. Build for Production
```bash
npm run build
```
Creates an optimized production bundle in the `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🔑 Default Accounts & Passwords

| Role | Name | Email | Password |
| :--- | :--- | :--- | :--- |
| **👑 Super Admin** | Cheng Rathana | `chengrathana14@gmail.com` | `Admin@12345` |
| **⚙️ Specialist** | Bruce Wayne | `bruce.wayne@wayne-corp.com` | `Specialist@123` |
| **🎧 Service Desk** | Peter Parker | `peter.parker@wayne-corp.com` | `Desk@123` |
| **👤 Employee** | John Smith | `john.smith@wayne-corp.com` | `Employee@123` |

*(Note: In accordance with enterprise security practices, demo auto-fill cards have been removed from the login screen to prevent reconnaissance. Use the credentials above or self-register).*

---

## 🧪 Feature Guide & How To Use

### 1. Log Out
* Click the user profile badge in the top header or click **Logout** at the bottom of the sidebar.
* The session is immediately cleared and the **Sign in to HelpDesk** portal appears.

### 2. Self-Registration (New Employees)
* On the Sign In portal, click the **"📝 Register"** tab (or click *"Register Employee Account &rarr;"*).
* Enter Full Name, Company Email, Department, and Password.
* Click **Create Employee Account** &rarr; You are automatically provisioned with Employee permissions and signed in.

### 3. Promote Users (Super Admin Only)
* Sign in as Super Admin (`chengrathana14@gmail.com` / `Admin@12345`).
* Navigate to **Users & Roles** in the sidebar.
* Find any staff member (e.g. John Smith) and click the **"Promote"** button.
* Select their new position:
  * 👑 Super Admin
  * ⚙️ Specialist
  * 🎧 Service Desk
  * 👤 Employee
* Add optional promotion notes and click **Confirm Promotion**.

### 4. Employee Computer Hardware Cause Editing
* Sign in as an Employee (e.g. `john.smith@wayne-corp.com`).
* On the Dashboard or Tickets view, click a ticket with category **Computer** (e.g. `#1032 Workstation monitor flicker`).
* The **Issue Description & Root Cause** field is highlighted with `✏️ Editable`.
* Update the cause text and click **Save Changes**.
* Non-computer tickets (Software/Network) remain read-only for employees.

### 5. Diagnostics Lab & Error Ticket Generation
* Sign in as Specialist or Super Admin &rarr; go to **Diagnostics & Testing**.
* Click **Run Network Test**, **Run Hardware Test**, or **Run Software Test**.
* Watch the live test progress. Once complete, click **+ Generate Error Ticket** to instantly create a tracked incident.

---

## 🛠️ Project Structure (Vue 3 Architecture)

```
d:/it ticket support/
├── src/
│   ├── assets/
│   │   └── main.css                    # Global application styles & themes
│   ├── components/
│   │   ├── auth/
│   │   │   └── AuthModal.vue           # Sign In & Self-Registration modal
│   │   ├── common/
│   │   │   ├── AvatarImg.vue           # Progressive Base64 SVG avatar component
│   │   │   └── ToastContainer.vue      # Floating notification toasts
│   │   ├── drawer/
│   │   │   └── TicketDetailDrawer.vue  # Slide-over ticket drawer with RBAC cause editing
│   │   ├── layout/
│   │   │   ├── Header.vue              # Top header, search, theme/lang switches, user dropdown
│   │   │   └── Sidebar.vue             # Collapsible navigation sidebar & badges
│   │   └── modals/
│   │       ├── ChangePasswordModal.vue # User self-service password update
│   │       ├── ContactServiceDeskModal.vue # Hotline direct request modal
│   │       ├── CreateTicketModal.vue   # New incident ticket creation
│   │       ├── CreateUserModal.vue     # Super Admin staff creation
│   │       ├── CustomizeModal.vue      # Settings & theme customization
│   │       ├── PromoteUserModal.vue    # Super Admin role promotion modal
│   │       └── ResetPasswordModal.vue  # Super Admin temporary password reset
│   ├── composables/
│   │   ├── useEmail.js                 # EmailJS ticket assignment notification integration
│   │   └── useStore.js                 # Global reactive state, RBAC rules, security audit & LocalStorage
│   ├── constants/
│   │   ├── i18n.js                     # English & Khmer translation dictionary
│   │   ├── initialData.js              # Default tickets, agents, activities
│   │   └── roles.js                    # Roles, configurations, and vector avatars
│   ├── utils/
│   │   └── security.js                 # SHA-256 salted hashing, XSS sanitizer, brute-force & session guard
│   ├── views/
│   │   ├── AnalyticsView.vue           # Category & priority charts
│   │   ├── DashboardView.vue           # Metrics, agent perf, recent tickets & activity
│   │   ├── DiagnosticsView.vue         # Hardware, network, software testing lab
│   │   ├── ReportsView.vue             # Incident logs, SLA compliance, CSV export, Print
│   │   ├── TeamView.vue                # Specialist workload & CSV export
│   │   ├── TicketsView.vue             # Ticket table + Kanban board, category/status/priority filters
│   │   └── UsersView.vue               # Searchable/paginated user directory & Security Audit Log
│   ├── App.vue                         # Root Vue component orchestrating layout, views & activity session touch
│   └── main.js                         # Application entry point
├── scripts/
│   └── seed-300-users.js               # Console seed script to test 300+ users in localStorage
├── index.html                          # Vite HTML entry point (with no-referrer policy)
├── package.json                        # Dependencies (Vue 3, Vite, @vitejs/plugin-vue)
├── vite.config.js                      # Vite configuration with '@' alias
└── README.md                           # Documentation, feature guide & automated check log
```

---

## 📝 Upgrade & Automated Check Log

* **2026-12-09 16:21 (+07:00) — High-Security & Scale Upgrade**:
  * Added `src/utils/security.js`: synchronous FIPS 180-4 SHA-256 salted password hashing (`sha256$<salt>$<digest>`), XSS input sanitizer, password strength evaluator, 5-attempt brute-force lockout (60s), and session signature + 30-minute inactivity timeout.
  * Hardened `src/composables/useStore.js`: automatic plaintext-to-SHA-256 password migration, strict Super Admin RBAC guards on `adminCreateUser`, `resetAllData`, `deleteUser`, `promoteUser`, `adminResetPassword`, and `updateTicketStatus`, plus persistent `securityLogs`.
  * Upgraded `src/components/auth/AuthModal.vue`: added live 4-level password strength meter on registration.
  * Upgraded `src/views/TicketsView.vue`: added **Table ⇋ Kanban Board** view toggle with drag-and-drop status transitions.
  * Upgraded `src/views/UsersView.vue`: added **Security Audit Log** viewer for Super Admin.
  * Verified production build with `npm run build`.
* **2026-12-09 17:15 (+07:00) — Automated Check (Iteration 1)**:
  * Protected Primary Super Admin (`chengrathana14@gmail.com`) in `adminResetPassword()` inside `src/composables/useStore.js` so no other account can reset the master admin password.
  * Added live 4-level password strength meter to `src/components/modals/ChangePasswordModal.vue`.
  * Added throttled global activity tracking (`click` / `keydown` -> `touchSession()`) in `src/App.vue` for accurate 30-minute inactivity timeout.
  * Restricted the *Reset All Data* button in `src/components/modals/CustomizeModal.vue` to `super_admin` only.
  * Verified production build with `npm run build`.
* **2026-12-09 17:36 (+07:00) — Automated Check (5-Min Iteration 1)**:
  * Added `escapeCsvCell()` in `src/utils/security.js` to prevent CSV/Spreadsheet Formula Injection (`CWE-1236`) on cells starting with `=`, `+`, `-`, `@`, `\t`, or `\r`.
  * Upgraded CSV exports in `src/views/ReportsView.vue` and `src/views/TeamView.vue` to use `escapeCsvCell()` and UTF-8 `Blob` downloads instead of `encodeURI()`.
  * Verified production build with `npm run build`.
* **2026-12-09 17:41 (+07:00) — Automated Check (5-Min Iteration 2)**:
  * Added `sanitizeInput()` sanitization to `submitContactServiceDesk()` in `src/composables/useStore.js` for hotline subjects and messages.
  * Added `<meta name="referrer" content="no-referrer">` in `index.html` to prevent referrer leakage.
  * Verified production build with `npm run build`.
* **2026-12-09 17:44 (+07:00) — README Documentation & Structure Update**:
  * Updated `README.md` to keep the full folder structure (including `scripts/seed-300-users.js`, `src/utils/security.js`, and `src/composables/useEmail.js`) and added detailed **Purpose & How It Works** documentation for all 8 core features.
* **2026-12-09 17:45 (+07:00) — Automated Check (5-Min Iteration 3)**:
  * Scanned all `.vue` and `.js` files in `src/` for unsafe DOM/eval patterns (`v-html`, `innerHTML`, `eval`, `new Function`) — 0 matches found.
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors).
* **2026-12-09 19:17 (+07:00) — Automated Check (5-Min Iteration 4)**:
  * Scanned `src/` for leftover `console.log` and `debugger` statements — 0 matches found.
  * Reviewed `PromoteUserModal.vue` and confirmed RBAC enforcement in `useStore.js`.
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors).
* **2026-12-09 19:20 (+07:00) — Automated Check (5-Min Iteration 5)**:
  * Scanned `src/` for `TODO`/`FIXME` markers and insecure `http://` URLs — 0 issues found (only W3C SVG XML namespace).
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors).
* **2026-12-09 20:17 (+07:00) — Automated Check (5-Min Iteration 6)**:
  * Verified `package.json` dependency footprint (`vue ^3.5.13`, `vite ^6.0.7`, `@vitejs/plugin-vue ^5.2.1`) and `git status -s`.
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors).
* **2026-12-09 20:20 (+07:00) — Automated Check (5-Min Iteration 7)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors). No new security or code issues found.
* **2026-12-09 20:25 (+07:00) — Automated Check (5-Min Iteration 8)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors). No new security or code issues found.
* **2026-12-11 10:17 (+07:00) — Resumed Automated Check (after server restart)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors) and restarted the 5-minute check schedule.
* **2026-12-11 10:21 (+07:00) — Automated Check (5-Min Iteration 9)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors). No new security or code issues found.
* **2026-12-11 10:26 (+07:00) — Automated Check (5-Min Iteration 10)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors). No new security or code issues found.
* **2026-12-11 10:31 (+07:00) — Automated Check (5-Min Iteration 11)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors). No new security or code issues found.
* **2026-12-11 19:05 (+07:00) — Resumed Automated Check (after server restart)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors) and restarted the 5-minute check schedule.
* **2026-12-11 19:08 (+07:00) — Automated Check (5-Min Iteration 12)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors). No new security or code issues found.
* **2026-12-11 19:13 (+07:00) — Automated Check (5-Min Iteration 13)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors). No new security or code issues found.
* **2026-12-11 19:18 (+07:00) — Automated Check (5-Min Iteration 14)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors). No new security or code issues found.
* **2026-12-11 19:38 (+07:00) — Automated Check (5-Min Iteration 15)**:
  * Verified production build with `npm run build` (`47 modules transformed`, 0 errors). No new security or code issues found.

---

**Built with Vue 3 for modern, secure IT Operations & Service Desk teams.**
