# 🎧 HelpDesk — Enterprise IT Support & Ticket Management System

An enterprise-grade, responsive IT Support and Incident Management platform featuring **Role-Based Access Control (RBAC)**, multi-tier ticket escalation, real-time analytics, a hardware/network diagnostics testing suite, progressive vector avatar rendering, and full bilingual support (**English & Khmer ភាសាខ្មែរ**).

---

## 🌟 Key Features

* **🛡️ 4 Real-World IT Roles**: Strict separation of authority between **Super Admin**, **Specialist**, **Service Desk**, and **Employee**.
* **⭐ Interactive Promotion & Position Assignment**: Super Admin can promote or reassign team members to any role with custom promotion notes and live audit logs.
* **💻 Employee Computer Issue Editing**: Employees can view all tickets across the organization, but are strictly permitted to edit only the root cause/description of **Computer hardware issues**.
* **🎧 Direct "Contact Service Desk" Dispatch**: Instant hotline dispatch channel (`Ext. #4357`) with automated routing to Tier 1 technicians.
* **🧪 Diagnostics & Testing Lab**: Simulates CPU thermal degradation, RAM health, gateway packet loss, DNS latency, and ERP memory leaks with one-click bug ticket creation.
* **📱 100% Device-Safe Base64 SVG Avatars**: Immune to attribute quote escaping errors across all desktop, tablet, and mobile browsers.
* **🌐 Network Quality Monitor**: Dynamic detection of connection speed with progressive blur-up and offline cached fallback (`HD Ready` / `Slow Connection` / `Offline Mode`).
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

### 👑 1. Super Admin
* **Primary Account**: `chengrathana14@gmail.com` (**Cheng Rathana**).
* **Sole Authority**: Only the Super Admin can promote team members, demote roles, or assign new positions.
* **Protection**: The primary Super Admin account is permanently locked from demotion or deletion to protect system integrity.

### ⚙️ 2. Specialist (Tier 2 & 3 Technical Lead)
* **Default Personnel**: **Bruce Wayne** (Hardware Support), **Sung Jinwoo** (Software Engineering).
* **Responsibilities**: Solves complex and escalated tickets, performs in-depth root cause analysis, records verified solutions, and operates the **Diagnostics & Testing Lab**.

### 🎧 3. Service Desk (Tier 1 First Responder)
* **Default Personnel**: **Peter Parker** (Network Operations), **Harry Potter** (HelpDesk Tier 1).
* **Responsibilities**: Monitors employee requests from the internal hotline (`Ext. #4357`), triages incident priority, reassigns agents, and provides first-contact resolutions or escalates to Specialists.

### 👤 4. Employee (Standard Organization Member)
* **Default Personnel**: **John Smith** (Operations), **Jane Doe** (Finance & Payroll).
* **Responsibilities**: Submits support requests either directly or via **Contact Service Desk**. Has full transparency to view all tickets in the system.
* **Specific Rule**: Cannot edit ticket status, priority, or assignee. However, if the issue is a **Computer hardware issue** (`category === 'Computer'`), the employee has permission to edit and update the **Issue Description / Root Cause** in the slide-over drawer.

---

## 🔄 SDLC (Software Development Life Cycle) Alignment

In modern software engineering, this IT Ticket Support System is the core engine of **Phase 6: Maintenance, Operations & Support**:

```
[1. Planning] ➔ [2. Architecture] ➔ [3. Development] ➔ [4. Testing] ➔ [5. Deployment]
                                                                            │
      ┌──────────── Phase 6: Maintenance & Operations (This Project) ◄──────┘
      │
      ├─► Employee / Customer encounters issue in production (e.g. ERP crash #1428)
      ├─► Service Desk triages urgency and routes to Specialist
      ├─► Specialist investigates memory leak / stack trace in Diagnostics Lab
      └─► Root cause is fed directly back into Sprint Planning for Phase 1!
```

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (version 16 or newer installed).

### Running the Project Locally

1. Clone or open the project folder in your terminal:
   ```bash
   cd "d:/it ticket support"
   ```

2. Start the local server:
   ```bash
   node serve.js
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000/
   ```

---

## 🧪 Step-by-Step Feature Testing Guide

### 1. Test Employee Permissions & Computer Issue Editing
1. Click the profile avatar in the top-right corner &rarr; select **"Switch Account"**.
2. Click **"Switch to User"** on **John Smith (👤 Employee)**.
3. On the Dashboard table, click Ticket **`#1032: Workstation monitor flicker`** (Computer category):
   * Notice the blue banner: `💻 Computer Hardware Issue (Cause Editable)`.
   * The **Issue Description / Root Cause** box is unlocked and editable (`✏️ Cause Editable by Employee`).
   * Modify the cause text and click **"Save Computer Issue Cause"** &rarr; see your update saved!
   * Notice Status, Priority, and Assignee remain locked to prevent tampering.
4. Next, click Ticket **`#1428: Enterprise ERP crashed`** (Software category):
   * Notice the warning banner: `👁️ View-Only Ticket`. All fields and save buttons are disabled.

### 2. Test Contact Service Desk Hotline
1. In the top navigation header, click the **"🎧 Contact Service Desk"** button.
2. Review the internal hotline number (`Ext. #4357`), direct support email, and location.
3. Fill in a quick request (e.g., *"Cannot connect to conference room Wi-Fi"*), select Urgency, and click **"Send to Service Desk"**.
4. The ticket is immediately routed to **Peter Parker** (Service Desk dispatch) and logged in Recent Activity.

### 3. Test Super Admin Role Promotion Dialog
1. Switch account back to **Cheng Rathana (`chengrathana14@gmail.com`)**.
2. Click **"Users & Roles"** in the sidebar.
3. In the user list, find **John Smith** or **Jane Doe** and click the vibrant **"Promote"** button.
4. The **"Promote & Assign Position"** dialog opens:
   * View the user's current role and department.
   * Choose their new position: `⚙️ Specialist` or `🎧 Service Desk`.
   * Add a promotion note (e.g. *"Completed Tier 2 Network Certification"*).
   * Click **"Confirm Promotion"**.
5. The table immediately updates their badge and logs the promotion in recent activity!
6. If you switch to an Employee and try to click Promote, it displays a secure `Locked (Super Admin Only)` indicator.

### 4. Test Diagnostics & Feature Lab
1. While logged in as **Specialist** or **Super Admin**, click **"Diagnostics & Testing"** in the sidebar.
2. Click **"Run Test"** under *Network Connectivity*, *Hardware Diagnostics*, or *Software Services*.
3. Once the test completes and flags a simulated degradation, click **"Create Error Ticket"** to auto-populate a critical ticket into the queue.

---

## 🛠️ Project Structure

```
d:/it ticket support/
├── index.html        # Main application layout, modals, drawers & templates
├── styles.css        # Responsive styling, color themes, badges & animations
├── app.js            # Core application state, RBAC rules, i18n & storage engine
├── serve.js          # Fast, zero-dependency Node.js HTTP static server
├── package.json      # Project metadata & npm start script
├── .gitignore        # Standard Git exclusion file
└── README.md         # Comprehensive project documentation & architecture guide
```

---

## 🔐 Security & Access Guarantee

* **Primary Admin Email**: `chengrathana14@gmail.com` is hardcoded as the immutable Primary Super Admin. Even if local storage is cleared or tampered with, system initialization automatically restores this master account with full authority.
* **Role Demotion Protection**: The primary Super Admin account cannot be deleted or demoted by any user.
* **Sanitized DOM Insertion**: All user-generated text inputs (tickets, titles, reasons, descriptions) pass through `escapeHtml()` sanitization before rendering.

---

**Developed with ❤️ for IT Operations & Service Excellence.**
