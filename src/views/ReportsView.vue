<template>
  <section class="view-section active">
    <div class="dashboard-header">
      <div>
        <h1 class="page-title">{{ t('reports_title') }}</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">
          {{ t('reports_subtitle') }}
        </p>
      </div>
      <div class="dashboard-actions">
        <button class="btn btn-outline" @click="handlePrint">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 6 2 18 2 18 9"></polyline>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
            <rect x="6" y="14" width="12" height="8"></rect>
          </svg>
          <span>{{ t('btn_print_report') }}</span>
        </button>
        <button class="btn btn-primary" @click="handleExportCSV">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          <span>{{ t('btn_export_csv') }}</span>
        </button>
      </div>
    </div>

    <!-- Report Summary Cards -->
    <div class="metrics-grid" style="margin-bottom: 24px;">
      <div class="dashboard-card">
        <div class="metric-title">{{ t('rpt_avg_mttr') }}</div>
        <div class="metric-value">1.4 hrs</div>
        <div class="metric-subtext">SLA Target: &lt; 2.0 hrs</div>
      </div>
      <div class="dashboard-card">
        <div class="metric-title">{{ t('rpt_first_contact') }}</div>
        <div class="metric-value">78.4 %</div>
        <div class="metric-subtext">+4.2% vs last month</div>
      </div>
      <div class="dashboard-card">
        <div class="metric-title">{{ t('rpt_sla_rate') }}</div>
        <div class="metric-value">96.8 %</div>
        <div class="metric-subtext">Within operational limits</div>
      </div>
      <div class="dashboard-card">
        <div class="metric-title">{{ t('rpt_escalation_pct') }}</div>
        <div class="metric-value">4.1 %</div>
        <div class="metric-subtext">Low severity ratio</div>
      </div>
    </div>

    <!-- Incident Report Table -->
    <div class="dashboard-card">
      <h3 class="card-title" style="margin-bottom: 16px;">{{ t('incident_log_title') }}</h3>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Issue Description</th>
              <th>Category</th>
              <th>Reported By</th>
              <th>Priority</th>
              <th>Assigned Agent</th>
              <th>Resolution Summary</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="ticket in tickets"
              :key="ticket.id"
              @click="openTicketDrawer(ticket.id)"
              style="cursor: pointer;"
            >
              <td style="font-weight: 700; color: var(--text-main);">{{ ticket.id }}</td>
              <td>
                <div style="font-weight: 600;">{{ ticket.title }}</div>
                <div style="font-size: 0.76rem; color: var(--text-muted); max-width: 240px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                  {{ ticket.description }}
                </div>
              </td>
              <td>
                <span class="badge" :class="`badge-cat-${(ticket.category || 'computer').toLowerCase()}`">
                  {{ ticket.category }}
                </span>
              </td>
              <td>{{ ticket.customer }}</td>
              <td>
                <span class="badge" :class="`badge-priority-${(ticket.priority || 'medium').toLowerCase()}`">
                  {{ ticket.priority }}
                </span>
              </td>
              <td>
                <div class="agent-cell">
                  <AvatarImg :name="ticket.assignedTo" customClass="agent-avatar" />
                  <span>{{ ticket.assignedTo }}</span>
                </div>
              </td>
              <td style="max-width: 200px;">
                <span v-if="ticket.solution" style="font-size: 0.8rem; color: var(--success); font-weight: 500;">
                  ✓ {{ ticket.solution.substring(0, 45) }}...
                </span>
                <span v-else style="font-size: 0.78rem; color: var(--text-muted); font-style: italic;">
                  In triage / diagnostics
                </span>
              </td>
              <td>
                <span class="badge" :class="`badge-status-${(ticket.status || 'open').toLowerCase().replace(' ', '-')}`">
                  {{ ticket.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useStore } from '@/composables/useStore.js';
import { escapeCsvCell } from '@/utils/security.js';
import AvatarImg from '@/components/common/AvatarImg.vue';

const { tickets, openTicketDrawer, showToast, t } = useStore();

function handlePrint() {
  window.print();
}

function handleExportCSV() {
  const headers = ['Ticket ID', 'Title', 'Category', 'Customer', 'Priority', 'Assigned To', 'Status', 'Resolution', 'Created At'];
  const rows = tickets.value.map(t => [
    escapeCsvCell(t.id),
    escapeCsvCell(t.title),
    escapeCsvCell(t.category),
    escapeCsvCell(t.customer),
    escapeCsvCell(t.priority),
    escapeCsvCell(t.assignedTo),
    escapeCsvCell(t.status),
    escapeCsvCell(t.solution || ''),
    escapeCsvCell(t.createdAt)
  ]);

  const csvContent = [headers.map(escapeCsvCell).join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `incident_report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast('Exported incident and error report to CSV');
}
</script>
