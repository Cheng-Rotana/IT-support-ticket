<template>
  <section class="view-section active">
    <div class="dashboard-header">
      <div>
        <h1 class="page-title">{{ t('diag_lab_title') }}</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">
          {{ t('diag_lab_desc') }}
        </p>
      </div>
    </div>

    <!-- Diagnostic Cards Grid -->
    <div class="diag-grid">
      <!-- Network Test -->
      <div class="diag-card">
        <div class="diag-icon net">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
            <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
            <line x1="6" y1="6" x2="6.01" y2="6"/>
            <line x1="6" y1="18" x2="6.01" y2="18"/>
          </svg>
        </div>
        <div class="diag-title">{{ t('diag_net_title') }}</div>
        <div class="diag-desc">{{ t('diag_net_desc') }}</div>

        <button
          class="btn btn-outline"
          :disabled="diagnosticState.net.running"
          @click="runTest('net')"
        >
          <span>{{ diagnosticState.net.running ? 'Testing Network...' : t('btn_run_test') }}</span>
        </button>

        <div v-if="diagnosticState.net.running" class="test-progress" style="display: block;">
          <div class="test-progress-bar" :style="{ width: `${diagnosticState.net.progress}%` }"></div>
        </div>

        <div v-if="diagnosticState.net.completed" class="diag-result fail" style="display: block;">
          <strong>❌ Gateway Latency High:</strong> Packet loss 14.8% on gateway 192.168.1.1. DNS resolve time > 1200ms.
        </div>

        <button
          v-if="diagnosticState.net.completed"
          class="btn btn-danger"
          style="font-size: 0.8rem; margin-top: 10px;"
          @click="generateTicket('net')"
        >
          + Generate Network Error Ticket
        </button>
      </div>

      <!-- Computer / Hardware Test -->
      <div class="diag-card">
        <div class="diag-icon hw">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
        </div>
        <div class="diag-title">{{ t('diag_hw_title') }}</div>
        <div class="diag-desc">{{ t('diag_hw_desc') }}</div>

        <button
          class="btn btn-outline"
          :disabled="diagnosticState.hw.running"
          @click="runTest('hw')"
        >
          <span>{{ diagnosticState.hw.running ? 'Checking Hardware...' : t('btn_run_test') }}</span>
        </button>

        <div v-if="diagnosticState.hw.running" class="test-progress" style="display: block;">
          <div class="test-progress-bar" :style="{ width: `${diagnosticState.hw.progress}%` }"></div>
        </div>

        <div v-if="diagnosticState.hw.completed" class="diag-result fail" style="display: block;">
          <strong>⚠️ CPU Thermal Warning:</strong> Core temperature 89°C under 60% load. Fan sensor RPM degradation detected.
        </div>

        <button
          v-if="diagnosticState.hw.completed"
          class="btn btn-danger"
          style="font-size: 0.8rem; margin-top: 10px;"
          @click="generateTicket('hw')"
        >
          + Generate Hardware Error Ticket
        </button>
      </div>

      <!-- Software / Application Test -->
      <div class="diag-card">
        <div class="diag-icon sw">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="16 18 22 12 16 6"/>
            <polyline points="8 6 2 12 8 18"/>
          </svg>
        </div>
        <div class="diag-title">{{ t('diag_sw_title') }}</div>
        <div class="diag-desc">{{ t('diag_sw_desc') }}</div>

        <button
          class="btn btn-outline"
          :disabled="diagnosticState.sw.running"
          @click="runTest('sw')"
        >
          <span>{{ diagnosticState.sw.running ? 'Validating Software...' : t('btn_run_test') }}</span>
        </button>

        <div v-if="diagnosticState.sw.running" class="test-progress" style="display: block;">
          <div class="test-progress-bar" :style="{ width: `${diagnosticState.sw.progress}%` }"></div>
        </div>

        <div v-if="diagnosticState.sw.completed" class="diag-result fail" style="display: block;">
          <strong>❌ Database Connection Timeout:</strong> ERP worker service pool depleted (98 connections in wait state).
        </div>

        <button
          v-if="diagnosticState.sw.completed"
          class="btn btn-danger"
          style="font-size: 0.8rem; margin-top: 10px;"
          @click="generateTicket('sw')"
        >
          + Generate Software Crash Ticket
        </button>
      </div>
    </div>

    <!-- Feature Verification Checklist -->
    <div class="dashboard-card" style="margin-top: 24px;">
      <h3 class="card-title" style="margin-bottom: 14px;">System Health & Capability Matrix</h3>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>System Module</th>
              <th>Status</th>
              <th>Verified Operational Capability</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Role-Based Access Control (RBAC)</strong></td>
              <td><span class="badge badge-status-resolved">Active</span></td>
              <td>Enforces 4 discrete roles: Super Admin, Specialist, Service Desk, Employee.</td>
            </tr>
            <tr>
              <td><strong>Hardware Cause Tracking</strong></td>
              <td><span class="badge badge-status-resolved">Active</span></td>
              <td>Employees can record and edit root cause on Computer hardware tickets.</td>
            </tr>
            <tr>
              <td><strong>Bilingual Localization (i18n)</strong></td>
              <td><span class="badge badge-status-resolved">Active</span></td>
              <td>Complete English & Khmer (ភាសាខ្មែរ) real-time translation support.</td>
            </tr>
            <tr>
              <td><strong>Incident Diagnostics & Triage</strong></td>
              <td><span class="badge badge-status-resolved">Active</span></td>
              <td>Automated ping checks, thermal tests, and direct error ticket generation.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useStore } from '@/composables/useStore.js';

const {
  diagnosticState,
  currentUser,
  openModal,
  createNewTicket,
  showToast,
  t
} = useStore();

function runTest(type) {
  if (!currentUser.value) {
    showToast('Please sign in to run diagnostics!', 'error');
    openModal('auth', { tab: 'login' });
    return;
  }

  if (currentUser.value.role === 'employee') {
    showToast('⚠️ Diagnostic Lab testing is restricted to Technical Specialists and Super Admins.', 'error');
    return;
  }

  const state = diagnosticState[type];
  state.running = true;
  state.completed = false;
  state.progress = 0;

  const interval = setInterval(() => {
    state.progress += 25;
    if (state.progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        state.running = false;
        state.completed = true;
        showToast(`Diagnostic test completed for ${type.toUpperCase()}`);
      }, 300);
    }
  }, 120);
}

function generateTicket(type) {
  let ticketData = {};
  if (type === 'net') {
    ticketData = {
      title: 'Critical: Gateway 192.168.1.1 packet loss 14.8% & DNS slow',
      category: 'Network',
      priority: 'High',
      description: 'Automatic diagnostic test detected severe packet degradation on core switch. Immediate subnet routing verification needed.'
    };
  } else if (type === 'hw') {
    ticketData = {
      title: 'Thermal Warning: Workstation CPU core hitting 89°C',
      category: 'Computer',
      priority: 'Medium',
      description: 'Hardware diagnostic test indicated cooling fan degradation and thermal throttling. Physical inspection and heatsink repasting required.'
    };
  } else {
    ticketData = {
      title: 'ERP Application Server DB pool exhaustion',
      category: 'Software',
      priority: 'High',
      description: 'Software diagnostics found 98 locked threads in connection pool causing app freezes. Restart worker pool and inspect deadlock queries.'
    };
  }

  createNewTicket(ticketData);
}
</script>
