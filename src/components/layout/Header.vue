<template>
  <header class="top-header">
    <div class="header-search">
      <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.3-4.3"/>
      </svg>
      <input
        type="text"
        v-model="searchQuery"
        class="search-input"
        :placeholder="t('search_placeholder')"
        @focus="handleSearchFocus"
      />
    </div>

    <div class="header-actions">
      <!-- Adaptive Network / Device Quality Indicator -->
      <div class="net-badge fast" title="Network & Device display status">
        <span class="net-dot"></span> <span>HD Ready</span>
      </div>

      <!-- Language Selector -->
      <div class="lang-switch">
        <button
          class="lang-btn"
          :class="{ active: lang === 'en' }"
          @click="applyLanguage('en')"
        >
          EN
        </button>
        <button
          class="lang-btn"
          :class="{ active: lang === 'km' }"
          @click="applyLanguage('km')"
        >
          ខ្មែរ
        </button>
      </div>

      <!-- Theme toggle -->
      <button class="icon-btn" @click="toggleTheme" title="Toggle Dark/Light Mode">
        <svg v-if="theme === 'light'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2"/>
          <path d="M12 20v2"/>
          <path d="m4.93 4.93 1.41 1.41"/>
          <path d="m17.66 17.66 1.41 1.41"/>
          <path d="M2 12h2"/>
          <path d="M20 12h2"/>
          <path d="m6.34 17.66-1.41 1.41"/>
          <path d="m19.07 4.93-1.41 1.41"/>
        </svg>
        <svg v-else width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
        </svg>
      </button>

      <!-- Notification Bell -->
      <button class="icon-btn" @click="showToast('No new unread system alerts.')" title="Notifications">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
        </svg>
        <span class="badge-dot"></span>
      </button>

      <!-- User Profile & Dropdown -->
      <div class="user-profile-container" ref="dropdownRef">
        <div
          v-if="currentUser"
          class="user-profile"
          @click="toggleDropdown"
          title="Click to view profile & options"
        >
          <AvatarImg :user="currentUser" customClass="user-avatar" />
          <div class="user-info">
            <span class="user-name">{{ currentUser.name }}</span>
            <div style="display: flex; align-items: center; gap: 4px;">
              <span
                v-if="currentUser.role !== 'employee'"
                class="user-role-tag"
                :class="currentRoleBadgeClass"
              >
                {{ currentRoleLabel }}
              </span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>
        </div>

        <button
          v-else
          class="btn btn-primary"
          style="padding: 6px 14px; font-size: 0.85rem;"
          @click="openModal('auth', { tab: 'login' })"
        >
          Sign In
        </button>

        <!-- Profile Dropdown Menu -->
        <div v-if="currentUser && dropdownOpen" class="user-dropdown-menu show">
          <div class="user-dropdown-header">
            <AvatarImg :user="currentUser" customClass="user-avatar" />
            <div class="dropdown-user-details">
              <div class="dropdown-user-name">{{ currentUser.name }}</div>
              <div class="dropdown-user-email">{{ currentUser.email }}</div>
              <span class="dropdown-role-pill" :class="currentRoleBadgeClass">
                {{ currentUser.isPrimaryAdmin ? 'Primary Super Admin' : currentRoleLabel }}
              </span>
            </div>
          </div>

          <div class="dropdown-divider"></div>

          <button class="dropdown-item" @click="handleNavUsers">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span>{{ t('nav_users') }}</span>
          </button>

          <button class="dropdown-item" @click="handleChangePassword">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <span>Change Password</span>
          </button>

          <div class="dropdown-divider"></div>

          <button class="dropdown-item text-danger" @click="handleLogout">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" x2="9" y1="12" y2="12"/>
            </svg>
            <span>{{ t('nav_logout') }}</span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useStore } from '@/composables/useStore.js';
import { ROLE_CONFIG } from '@/constants/roles.js';
import AvatarImg from '@/components/common/AvatarImg.vue';

const {
  lang,
  theme,
  applyTheme,
  applyLanguage,
  searchQuery,
  currentUser,
  t,
  openModal,
  switchView,
  logout,
  showToast
} = useStore();

const dropdownOpen = ref(false);
const dropdownRef = ref(null);

const currentRoleConfig = computed(() => {
  if (!currentUser.value) return ROLE_CONFIG.employee;
  return ROLE_CONFIG[currentUser.value.role] || ROLE_CONFIG.employee;
});

const currentRoleLabel = computed(() => currentRoleConfig.value.label);
const currentRoleBadgeClass = computed(() => currentRoleConfig.value.pillClass || 'employee');

function toggleDropdown() {
  dropdownOpen.value = !dropdownOpen.value;
}

function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark');
}

function handleSearchFocus() {
  // If user searches, ensure they are on tickets view to see results
  // or allow global searching
}

function handleNavUsers() {
  dropdownOpen.value = false;
  switchView('users');
}

function handleChangePassword() {
  dropdownOpen.value = false;
  openModal('change_password');
}

function handleLogout() {
  dropdownOpen.value = false;
  logout();
}

function handleClickOutside(e) {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    dropdownOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.user-dropdown-menu.show {
  display: block;
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
</style>
