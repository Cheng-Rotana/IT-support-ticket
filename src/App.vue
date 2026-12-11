<template>
  <div class="app-container">
    <!-- Sidebar Navigation -->
    <Sidebar />

    <!-- Main Content Wrapper -->
    <div class="main-wrapper">
      <!-- Top Header -->
      <Header />

      <!-- Scrollable Main View Area -->
      <main class="content-area">
        <DashboardView v-if="activeView === 'dashboard'" />
        <TicketsView v-else-if="activeView === 'tickets'" />
        <TeamView v-else-if="activeView === 'team'" />
        <ReportsView v-else-if="activeView === 'reports'" />
        <AnalyticsView v-else-if="activeView === 'analytics'" />
        <DiagnosticsView v-else-if="activeView === 'diagnostics'" />
        <UsersView v-else-if="activeView === 'users'" />
        <DashboardView v-else />
      </main>
    </div>

    <!-- Slide-over Ticket Drawer -->
    <TicketDetailDrawer />

    <!-- Modals -->
    <AuthModal />
    <CreateTicketModal />
    <ContactServiceDeskModal />
    <CreateUserModal />
    <PromoteUserModal />
    <ChangePasswordModal />
    <ResetPasswordModal />
    <CustomizeModal />

    <!-- Toast Notifications -->
    <ToastContainer />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useStore } from '@/composables/useStore.js';
import Sidebar from '@/components/layout/Sidebar.vue';
import Header from '@/components/layout/Header.vue';
import ToastContainer from '@/components/common/ToastContainer.vue';
import TicketDetailDrawer from '@/components/drawer/TicketDetailDrawer.vue';

import DashboardView from '@/views/DashboardView.vue';
import TicketsView from '@/views/TicketsView.vue';
import TeamView from '@/views/TeamView.vue';
import ReportsView from '@/views/ReportsView.vue';
import AnalyticsView from '@/views/AnalyticsView.vue';
import DiagnosticsView from '@/views/DiagnosticsView.vue';
import UsersView from '@/views/UsersView.vue';

import AuthModal from '@/components/auth/AuthModal.vue';
import CreateTicketModal from '@/components/modals/CreateTicketModal.vue';
import ContactServiceDeskModal from '@/components/modals/ContactServiceDeskModal.vue';
import CreateUserModal from '@/components/modals/CreateUserModal.vue';
import PromoteUserModal from '@/components/modals/PromoteUserModal.vue';
import ChangePasswordModal from '@/components/modals/ChangePasswordModal.vue';
import ResetPasswordModal from '@/components/modals/ResetPasswordModal.vue';
import CustomizeModal from '@/components/modals/CustomizeModal.vue';

const { activeView, touchSession } = useStore();

let lastTouch = 0;
function handleUserActivity() {
  const now = Date.now();
  if (now - lastTouch > 30000) {
    lastTouch = now;
    touchSession();
  }
}

onMounted(() => {
  window.addEventListener('click', handleUserActivity, { passive: true });
  window.addEventListener('keydown', handleUserActivity, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('click', handleUserActivity);
  window.removeEventListener('keydown', handleUserActivity);
});
</script>

<style>
/* Global app-container layout */
.app-container {
  display: flex;
  min-height: 100vh;
  width: 100%;
  background-color: var(--bg-app);
}

.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow-x: hidden;
}

.content-area {
  flex: 1;
  padding: 24px 32px;
  overflow-y: auto;
}
</style>
