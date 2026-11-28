# 🎧 HelpDesk — Enterprise IT Support & Ticket Management System (Vue 3)

An enterprise-grade, responsive IT Support and Incident Management platform rebuilt with **Vue 3 (Composition API) + Vite**, featuring **Role-Based Access Control (RBAC)**, multi-tier ticket escalation, real-time analytics, hardware/network diagnostics lab, progressive vector avatars, and bilingual support (**English & Khmer ភាសាខ្មែរ**).

---

## 🌟 Key Features

* **⚡ Modern Vue 3 Architecture**: Single File Components (`.vue`), Vue 3 Composition API, reactive state management composables (`useStore.js`), and ultra-fast Vite bundler.
* **🛡️ 4 Real-World IT Roles**: Strict separation of authority between **Super Admin**, **Specialist**, **Service Desk**, and **Employee**.
* **⭐ Interactive Promotion & Position Assignment**: Super Admin can click **"Promote"** in Users & Roles to assign any team member to Specialist, Service Desk, or Super Admin with custom notes.
* **💻 Employee Computer Issue Editing**: Employees can view all tickets across the organization, but are strictly permitted to edit the root cause of **Computer hardware issues** (`category === 'Computer'`).
* **🎧 Direct "Contact Service Desk" Dispatch**: Instant hotline dispatch channel (`Ext. #4357`) with automated routing to Tier 1 technicians.
* **🧪 Diagnostics & Testing Lab**: Simulates CPU thermal degradation, RAM health, gateway packet loss, DNS latency, and ERP memory leaks with one-click bug ticket creation.
* **🔒 Enterprise Security & Registration**:
  * **Zero Admin Disclosure**: Admin identity is never leaked on login or public screens.
  * **Employee Self-Registration**: New team members can register themselves as Employees.
  * **Working Logout**: Fully reactive session termination that clears credentials and returns to the Sign In portal.
* **🌓 Theme & Bilingual Support**: Instant toggle between Light Mode and Dark Mode, plus full English and Khmer translations.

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
│   │   └── useStore.js                 # Global reactive state, RBAC rules & LocalStorage
│   ├── constants/
│   │   ├── i18n.js                     # English & Khmer translation dictionary
│   │   ├── initialData.js              # Default tickets, agents, activities
│   │   └── roles.js                    # Roles, configurations, and vector avatars
│   ├── views/
│   │   ├── AnalyticsView.vue           # Category & priority charts
│   │   ├── DashboardView.vue           # Metrics, agent perf, recent tickets & activity
│   │   ├── DiagnosticsView.vue         # Hardware, network, software testing lab
│   │   ├── ReportsView.vue             # Incident logs, SLA compliance, CSV export, Print
│   │   ├── TeamView.vue                # Specialist workload & CSV export
│   │   ├── TicketsView.vue             # Full ticket table, category/status/priority filters
│   │   └── UsersView.vue               # User directory, access level audit, promotion actions
│   ├── App.vue                         # Root Vue component orchestrating layout & views
│   └── main.js                         # Application entry point
├── index.html                          # Vite HTML entry point
├── package.json                        # Dependencies (Vue 3, Vite, @vitejs/plugin-vue)
├── vite.config.js                      # Vite configuration with '@' alias
└── README.md                           # Documentation & user guide
```

---

**Built with Vue 3 for modern, secure IT Operations & Service Desk teams.**
