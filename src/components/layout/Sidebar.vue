<template>
  <aside class="sidebar" :class="{ collapsed: isCollapsed }">
    <div class="sidebar-header">
      <a href="#" class="brand" @click.prevent="switchView('dashboard')">
        <div class="brand-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="4" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </div>
        <span class="brand-title">HelpDesk</span>
      </a>
      <button class="collapse-btn" @click="toggleCollapse" title="Collapse Sidebar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline :points="isCollapsed ? '9 18 15 12 9 6' : '15 18 9 12 15 6'"></polyline>
        </svg>
      </button>
    </div>

    <nav class="sidebar-nav">
      <!-- Dashboard -->
      <button
        class="nav-item"
        :class="{ active: activeView === 'dashboard' }"
        @click="switchView('dashboard')"
        title="Dashboard"
      >
        <span class="nav-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="7" height="9" x="3" y="3" rx="1"/>
            <rect width="7" height="5" x="14" y="3" rx="1"/>
            <rect width="7" height="9" x="14" y="12" rx="1"/>
            <rect width="7" height="5" x="3" y="16" rx="1"/>
          </svg>
        </span>
        <span class="nav-text">{{ t('nav_dashboard') }}</span>
      </button>

      <!-- Tickets -->
      <button
        class="nav-item"
        :class="{ active: activeView === 'tickets' }"
        @click="switchView('tickets')"
        title="My Tickets"
      >
        <span class="nav-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
            <path d="M13 5v2"/>
            <path d="M13 17v2"/>
            <path d="M13 11v2"/>
          </svg>
        </span>
        <span class="nav-text">{{ t('nav_tickets') }}</span>
        <span class="nav-badge" id="navTicketsBadge">{{ tickets.length }}</span>
      </button>

      <!-- Team -->
      <button
        class="nav-item"
        :class="{ active: activeView === 'team' }"
        @click="switchView('team')"
        title="Team Performance"
      >
        <span class="nav-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </span>
        <span class="nav-text">{{ t('nav_team') }}</span>
      </button>

      <!-- Reports -->
      <button
        class="nav-item"
        :class="{ active: activeView === 'reports' }"
        @click="switchView('reports')"
        title="Reports"
      >
        <span class="nav-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
            <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
            <path d="M10 9H8"/>
            <path d="M16 13H8"/>
            <path d="M16 17H8"/>
          </svg>
        </span>
        <span class="nav-text">{{ t('nav_reports') }}</span>
      </button>

      <!-- Analytics -->
      <button
        class="nav-item"
        :class="{ active: activeView === 'analytics' }"
        @click="switchView('analytics')"
        title="Analytics"
      >
        <span class="nav-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 3v18h18"/>
            <path d="m19 9-5 5-4-4-3 3"/>
          </svg>
        </span>
        <span class="nav-text">{{ t('nav_analytics') }}</span>
      </button>

      <!-- Diagnostics -->
      <button
        class="nav-item"
        :class="{ active: activeView === 'diagnostics' }"
        @click="switchView('diagnostics')"
        title="Diagnostics & Testing"
      >
        <span class="nav-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m12 14 4-4"/>
            <path d="m3.34 7 8.66 5 8.66-5"/>
            <path d="M12 12v9"/>
            <path d="m20 16-2-2-4 4"/>
            <circle cx="12" cy="12" r="9"/>
          </svg>
        </span>
        <span class="nav-text">{{ t('nav_diagnostics') }}</span>
      </button>

      <!-- Users & Roles -->
      <button
        class="nav-item"
        :class="{ active: activeView === 'users' }"
        @click="switchView('users')"
        title="Users & Roles"
      >
        <span class="nav-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </span>
        <span class="nav-text">{{ t('nav_users') }}</span>
        <span class="nav-badge" id="navUsersBadge">{{ users.length }}</span>
      </button>
    </nav>

    <div class="sidebar-footer">
      <button class="nav-item" @click="openModal('customize')" title="Settings">
        <span class="nav-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </span>
        <span class="nav-text">{{ t('nav_settings') }}</span>
      </button>

      <button class="nav-item text-danger" @click="logout" title="Logout">
        <span class="nav-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" x2="9" y1="12" y2="12"/>
          </svg>
        </span>
        <span class="nav-text">{{ t('nav_logout') }}</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue';
import { useStore } from '@/composables/useStore.js';

const isCollapsed = ref(false);

const {
  activeView,
  switchView,
  tickets,
  users,
  t,
  openModal,
  logout
} = useStore();

function toggleCollapse() {
  isCollapsed.value = !isCollapsed.value;
}
</script>
