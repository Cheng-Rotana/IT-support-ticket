<template>
  <section class="view-section active">
    <div class="dashboard-header" style="flex-wrap: wrap; gap: 16px;">
      <div>
        <h1 class="page-title">{{ t('users_title') }}</h1>
        <p style="color: var(--text-muted); font-size: 0.88rem; margin-top: 4px;">
          {{ t('users_subtitle') }}
        </p>
      </div>
      <div style="display: flex; gap: 10px;">
        <button class="btn btn-primary" @click="handleOpenCreateUser">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          <span>{{ t('btn_add_user') }}</span>
        </button>
      </div>
    </div>

    <!-- Role Alert / Security Status Banner -->
    <div class="role-alert-banner" :class="bannerClass">
      <div style="font-size: 1.6rem;">{{ bannerIcon }}</div>
      <div style="flex: 1;">
        <div style="font-weight: 700; font-size: 0.95rem;">
          {{ bannerTitle }}
        </div>
        <div style="font-size: 0.82rem; margin-top: 3px; line-height: 1.4;">
          {{ bannerSubtitle }}
        </div>
      </div>
    </div>

    <!-- Search, Filter & Role Controls -->
    <div class="dashboard-card" style="margin-top: 20px;">
      <div class="users-control-bar">
        <!-- Live Search Input -->
        <div class="search-box">
          <svg class="search-box-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="text"
            v-model="searchQuery"
            class="form-input search-input-field"
            placeholder="Search by name, email, or department..."
          />
          <button
            v-if="searchQuery"
            class="search-clear-btn"
            @click="searchQuery = ''"
            title="Clear search"
          >
            ✕
          </button>
        </div>

        <!-- Department Filter -->
        <div class="dept-filter-box">
          <select v-model="selectedDepartment" class="form-select dept-select">
            <option value="all">🏢 All Departments</option>
            <option v-for="dept in departmentsList" :key="dept" :value="dept">
              {{ dept }}
            </option>
          </select>
        </div>

        <!-- Items Per Page -->
        <div class="per-page-box">
          <span class="per-page-label">Show:</span>
          <select v-model.number="pageSize" class="form-select per-page-select">
            <option :value="10">10 / page</option>
            <option :value="25">25 / page</option>
            <option :value="50">50 / page</option>
            <option :value="100">100 / page</option>
          </select>
        </div>
      </div>

      <!-- Role Filter Pills -->
      <div class="role-pills-row">
        <button
          class="role-pill-btn"
          :class="{ active: selectedRole === 'all' }"
          @click="selectedRole = 'all'"
        >
          All Users <span class="pill-count">{{ users.length }}</span>
        </button>

        <button
          class="role-pill-btn"
          :class="{ active: selectedRole === 'super_admin' }"
          @click="selectedRole = 'super_admin'"
        >
          👑 Super Admin <span class="pill-count">{{ adminCount }}</span>
        </button>

        <button
          class="role-pill-btn"
          :class="{ active: selectedRole === 'specialist' }"
          @click="selectedRole = 'specialist'"
        >
          ⚙️ Specialist <span class="pill-count">{{ specialistCount }}</span>
        </button>

        <button
          class="role-pill-btn"
          :class="{ active: selectedRole === 'service_desk' }"
          @click="selectedRole = 'service_desk'"
        >
          🎧 Service Desk <span class="pill-count">{{ serviceDeskCount }}</span>
        </button>

        <button
          class="role-pill-btn"
          :class="{ active: selectedRole === 'employee' }"
          @click="selectedRole = 'employee'"
        >
          👤 Employee <span class="pill-count">{{ employeeCount }}</span>
        </button>
      </div>

      <!-- User List Summary -->
      <div class="users-meta-header">
        <h3 class="card-title">{{ t('users_list_title') }}</h3>
        <div class="results-count-text">
          Showing <strong>{{ showingStart }} - {{ showingEnd }}</strong> of <strong>{{ filteredUsers.length }}</strong> users
          <span v-if="filteredUsers.length !== users.length" style="color: var(--primary); margin-left: 6px;">
            (filtered from {{ users.length }} total)
          </span>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredUsers.length === 0" class="empty-users-state">
        <div class="empty-icon">🔍</div>
        <h4>No matching users found</h4>
        <p>Try searching with another keyword or resetting the role and department filters.</p>
        <button class="btn btn-outline" @click="resetFilters">Reset Filters</button>
      </div>

      <!-- User Management Table -->
      <div v-else class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Work Email</th>
              <th>Department</th>
              <th>Assigned Role</th>
              <th>Access Level</th>
              <th>Action Controls</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in paginatedUsers" :key="user.id">
              <td>
                <div class="agent-cell">
                  <AvatarImg :user="user" customClass="agent-avatar" />
                  <div>
                    <span style="font-weight: 600; color: var(--text-main);">{{ user.name }}</span>
                    <span v-if="user.isPrimaryAdmin" style="display: block; font-size: 0.7rem; color: #d97706; font-weight: 700;">
                      👑 Master Authority
                    </span>
                  </div>
                </div>
              </td>
              <td style="color: var(--text-muted); font-size: 0.88rem;">{{ user.email }}</td>
              <td>{{ user.department || 'Operations' }}</td>
              <td>
                <span class="badge" :class="`badge-role-${(user.role || 'employee').replace('_', '')}`">
                  {{ (ROLE_CONFIG[user.role] || ROLE_CONFIG.employee).icon }}
                  {{ (ROLE_CONFIG[user.role] || ROLE_CONFIG.employee).label }}
                </span>
              </td>
              <td>
                <span v-if="user.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()" class="badge-type-primary">
                  Primary Super Admin
                </span>
                <span v-else-if="user.role === 'super_admin'" class="badge-type-promoted">
                  Promoted Super Admin
                </span>
                <span v-else-if="user.role === 'specialist'" class="badge-type-standard" style="background: #f3e8ff; color: #7e22ce;">
                  Tier 2/3 Specialist
                </span>
                <span v-else-if="user.role === 'service_desk'" class="badge-type-standard" style="background: #eff6ff; color: #1d4ed8;">
                  Tier 1 Service Desk
                </span>
                <span v-else class="badge-type-standard">
                  Employee (Standard)
                </span>
              </td>
              <td>
                <div v-if="currentUser && currentUser.id === user.id">
                  <span class="badge-active-user">✓ Current Session</span>
                </div>
                <div v-else-if="user.email.toLowerCase() === MASTER_ADMIN_EMAIL.toLowerCase()">
                  <span class="badge-active-user">Protected Master</span>
                </div>
                <div v-else-if="isSuperAdmin" style="display: flex; gap: 6px; align-items: center;">
                  <button
                    class="btn btn-primary btn-xs btn-promote-glow"
                    @click="handlePromote(user)"
                    title="Promote or assign new position"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                    Promote
                  </button>

                  <button
                    class="btn btn-outline btn-xs"
                    @click="handleResetPassword(user)"
                    title="Reset temporary password for user"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 2l-2 2m-1.5 1.5L10 13l-4 4-2-2 4-4 7.5-7.5z"/>
                    </svg>
                    Reset Pwd
                  </button>

                  <button
                    class="btn btn-outline btn-xs text-danger"
                    @click="deleteUser(user.id)"
                    title="Delete User Account"
                  >
                    ✕
                  </button>
                </div>
                <div v-else>
                  <span style="font-size: 0.75rem; color: var(--text-muted); font-style: italic;">
                    🔒 Super Admin Only
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Footer -->
      <div v-if="filteredUsers.length > 0" class="pagination-footer">
        <div class="pagination-info">
          Page <strong>{{ currentPage }}</strong> of <strong>{{ totalPages }}</strong>
        </div>

        <div class="pagination-nav">
          <button
            class="page-btn"
            :disabled="currentPage === 1"
            @click="goToPage(currentPage - 1)"
            title="Previous page"
          >
            ← Prev
          </button>

          <template v-for="page in displayedPages" :key="page">
            <span v-if="page === '...'" class="page-ellipsis">…</span>
            <button
              v-else
              class="page-btn page-num-btn"
              :class="{ active: page === currentPage }"
              @click="goToPage(page)"
            >
              {{ page }}
            </button>
          </template>

          <button
            class="page-btn"
            :disabled="currentPage === totalPages"
            @click="goToPage(currentPage + 1)"
            title="Next page"
          >
            Next →
          </button>
        </div>
      </div>
    </div>

    <!-- Security Audit Log Card (Super Admin Only) -->
    <div v-if="isSuperAdmin" class="dashboard-card" style="margin-top: 20px;">
      <div class="users-meta-header">
        <div>
          <h3 class="card-title">🛡️ Security Audit Log</h3>
          <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 2px;">
            Real-time log of logins, lockouts, password changes, role promotions, and blocked unauthorized actions.
          </p>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <button class="btn btn-outline btn-xs" @click="showAuditLog = !showAuditLog">
            {{ showAuditLog ? 'Hide Log' : `Show Log (${securityLogs.length})` }}
          </button>
          <button
            v-if="showAuditLog && securityLogs.length > 0"
            class="btn btn-outline btn-xs text-danger"
            @click="clearSecurityLogs"
          >
            Clear Log
          </button>
        </div>
      </div>

      <div v-if="showAuditLog">
        <div v-if="securityLogs.length === 0" class="empty-users-state" style="padding: 24px;">
          <p style="margin-bottom: 0;">No security events recorded yet.</p>
        </div>
        <div v-else class="table-responsive" style="max-height: 320px; overflow-y: auto;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Event</th>
                <th>Actor</th>
                <th>Details</th>
                <th>Severity</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="log in securityLogs.slice(0, 50)" :key="log.id">
                <td style="font-size: 0.78rem; color: var(--text-muted); white-space: nowrap;">{{ log.timestamp }}</td>
                <td style="font-weight: 700; font-size: 0.8rem;">{{ log.type }}</td>
                <td style="font-size: 0.82rem;">{{ log.actor }}</td>
                <td style="font-size: 0.82rem; color: var(--text-muted);">{{ log.detail }}</td>
                <td>
                  <span class="sec-severity-badge" :class="`sev-${log.severity}`">
                    {{ log.severity.toUpperCase() }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';
import { MASTER_ADMIN_EMAIL, ROLE_CONFIG } from '@/constants/roles.js';
import AvatarImg from '@/components/common/AvatarImg.vue';

const {
  users,
  securityLogs,
  currentUser,
  openModal,
  deleteUser,
  clearSecurityLogs,
  showToast,
  t
} = useStore();

const showAuditLog = ref(false);

// Search, Filter & Pagination states
const searchQuery = ref('');
const selectedRole = ref('all');
const selectedDepartment = ref('all');
const currentPage = ref(1);
const pageSize = ref(10);

const isSuperAdmin = computed(() => currentUser.value?.role === 'super_admin');

// Counts for role pills
const adminCount = computed(() => users.value.filter(u => u.role === 'super_admin').length);
const specialistCount = computed(() => users.value.filter(u => u.role === 'specialist').length);
const serviceDeskCount = computed(() => users.value.filter(u => u.role === 'service_desk').length);
const employeeCount = computed(() => users.value.filter(u => u.role === 'employee').length);

// Extract unique departments for dropdown
const departmentsList = computed(() => {
  const depts = new Set();
  users.value.forEach(u => {
    if (u.department && u.department.trim()) {
      depts.add(u.department.trim());
    }
  });
  return Array.from(depts).sort();
});

// Filtered users pipeline
const filteredUsers = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();

  return users.value.filter(user => {
    // Role filter
    if (selectedRole.value !== 'all' && user.role !== selectedRole.value) {
      return false;
    }

    // Department filter
    if (selectedDepartment.value !== 'all' && user.department !== selectedDepartment.value) {
      return false;
    }

    // Search query filter (matches name, email, department)
    if (query) {
      const name = (user.name || '').toLowerCase();
      const email = (user.email || '').toLowerCase();
      const dept = (user.department || '').toLowerCase();
      if (!name.includes(query) && !email.includes(query) && !dept.includes(query)) {
        return false;
      }
    }

    return true;
  });
});

// Reset to page 1 whenever search or filters change
watch([searchQuery, selectedRole, selectedDepartment, pageSize], () => {
  currentPage.value = 1;
});

// Pagination calculations
const totalPages = computed(() => Math.ceil(filteredUsers.value.length / pageSize.value) || 1);

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return filteredUsers.value.slice(start, start + pageSize.value);
});

const showingStart = computed(() => {
  if (filteredUsers.value.length === 0) return 0;
  return (currentPage.value - 1) * pageSize.value + 1;
});

const showingEnd = computed(() => {
  return Math.min(currentPage.value * pageSize.value, filteredUsers.value.length);
});

// Smart page numbers generator (e.g. 1, 2, 3 ... 10)
const displayedPages = computed(() => {
  const total = totalPages.value;
  const current = currentPage.value;
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = [];
  if (current <= 4) {
    pages.push(1, 2, 3, 4, 5, '...', total);
  } else if (current >= total - 3) {
    pages.push(1, '...', total - 4, total - 3, total - 2, total - 1, total);
  } else {
    pages.push(1, '...', current - 1, current, current + 1, '...', total);
  }
  return pages;
});

function goToPage(page) {
  if (page < 1 || page > totalPages.value) return;
  currentPage.value = page;
}

function resetFilters() {
  searchQuery.value = '';
  selectedRole.value = 'all';
  selectedDepartment.value = 'all';
  currentPage.value = 1;
}

// Banner info
const bannerClass = computed(() => {
  if (!currentUser.value) return 'banner-user';
  if (isSuperAdmin.value) return 'banner-admin';
  return 'banner-user';
});

const bannerIcon = computed(() => {
  if (!currentUser.value) return '🔑';
  if (isSuperAdmin.value) return '👑';
  return '🔒';
});

const bannerTitle = computed(() => {
  if (!currentUser.value) return 'Not Signed In (Guest Mode)';
  if (isSuperAdmin.value) {
    return `Super Admin Authority Active: ${currentUser.value.name} (${currentUser.value.email})`;
  }
  const cfg = ROLE_CONFIG[currentUser.value.role] || ROLE_CONFIG.employee;
  return `Logged in as ${cfg.icon} ${cfg.label}: ${currentUser.value.name}`;
});

const bannerSubtitle = computed(() => {
  if (!currentUser.value) {
    return 'Please sign in with a Super Admin account to manage roles, promote personnel, or register staff members.';
  }
  if (isSuperAdmin.value) {
    return 'You have master authority: only Super Admin can assign or change roles (Super Admin, Specialist, Service Desk, Employee) and register staff.';
  }
  return '⚠️ Role Management Restricted: Only authorized Super Administrators can promote, demote, or assign roles.';
});

function handleOpenCreateUser() {
  if (!currentUser.value) {
    showToast('Please sign in to register users.', 'error');
    openModal('auth', { tab: 'login' });
    return;
  }
  if (!isSuperAdmin.value) {
    showToast('Only Super Admin can register internal staff members.', 'error');
    return;
  }
  openModal('admin_create_user');
}

function handlePromote(user) {
  openModal('promote', { user });
}

function handleResetPassword(user) {
  openModal('reset_password', { user });
}
</script>

<style scoped>
/* Control Bar */
.users-control-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.search-box {
  position: relative;
  flex: 1;
  min-width: 260px;
  display: flex;
  align-items: center;
}

.search-box-icon {
  position: absolute;
  left: 12px;
  color: var(--text-muted);
  pointer-events: none;
}

.search-input-field {
  padding-left: 36px;
  padding-right: 32px;
  width: 100%;
}

.search-clear-btn {
  position: absolute;
  right: 10px;
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  font-size: 0.85rem;
  padding: 4px;
}
.search-clear-btn:hover {
  color: var(--text-main);
}

.dept-filter-box {
  min-width: 180px;
}
.dept-select {
  width: 100%;
}

.per-page-box {
  display: flex;
  align-items: center;
  gap: 8px;
}

.per-page-label {
  font-size: 0.82rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.per-page-select {
  min-width: 110px;
  padding: 7px 10px;
}

/* Role Filter Pills */
.role-pills-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-color);
}

.role-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 600;
  background: var(--bg-app);
  color: var(--text-muted);
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all 0.15s ease;
}

.role-pill-btn:hover {
  background: var(--bg-card);
  color: var(--text-main);
  border-color: var(--primary);
}

.role-pill-btn.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
}

.pill-count {
  display: inline-block;
  padding: 1px 6px;
  border-radius: 10px;
  font-size: 0.72rem;
  font-weight: 700;
  background: rgba(0, 0, 0, 0.08);
}
.role-pill-btn.active .pill-count {
  background: rgba(255, 255, 255, 0.25);
  color: #fff;
}

/* Meta header */
.users-meta-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
}

.results-count-text {
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* Empty State */
.empty-users-state {
  text-align: center;
  padding: 40px 20px;
  background: var(--bg-app);
  border-radius: var(--radius-md, 12px);
  margin: 10px 0;
}
.empty-icon {
  font-size: 2.2rem;
  margin-bottom: 10px;
}
.empty-users-state h4 {
  font-size: 1.05rem;
  margin-bottom: 6px;
  color: var(--text-main);
}
.empty-users-state p {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 16px;
}

/* Pagination Footer */
.pagination-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--border-color);
  flex-wrap: wrap;
  gap: 12px;
}

.pagination-info {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.pagination-nav {
  display: flex;
  align-items: center;
  gap: 5px;
}

.page-btn {
  padding: 6px 12px;
  font-size: 0.82rem;
  font-weight: 600;
  border-radius: 8px;
  background: var(--bg-app);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  cursor: pointer;
  transition: all 0.15s ease;
}

.page-btn:hover:not(:disabled) {
  background: var(--bg-card);
  border-color: var(--primary);
  color: var(--primary);
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-num-btn {
  min-width: 32px;
  padding: 6px 8px;
  text-align: center;
}

.page-num-btn.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
  box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25);
}

.page-ellipsis {
  padding: 0 4px;
  color: var(--text-muted);
  font-weight: 700;
}

.btn-xs {
  padding: 4px 8px;
  font-size: 0.75rem;
}
.btn-promote-glow {
  box-shadow: 0 0 8px rgba(37, 99, 235, 0.4);
}
.sec-severity-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
}
.sev-info { background: #eff6ff; color: #1d4ed8; }
.sev-warning { background: #fffbeb; color: #b45309; }
.sev-danger { background: #fef2f2; color: #b91c1c; }
</style>
