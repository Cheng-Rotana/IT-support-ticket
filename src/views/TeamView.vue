<template>
  <section class="view-section active">
    <div class="dashboard-header">
      <div>
        <h1 class="page-title">{{ t('team_perf_title') }}</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">
          Specialist workload, resolution speeds, and frontline service desk metrics.
        </p>
      </div>
      <button class="btn btn-outline" @click="exportCSV">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        <span>{{ t('btn_export_csv') }}</span>
      </button>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-bottom: 24px;">
      <div
        v-for="agent in agents"
        :key="agent.name"
        class="dashboard-card"
      >
        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
          <AvatarImg :name="agent.name" customClass="agent-avatar" style="width: 52px; height: 52px; border-radius: 50%;" />
          <div>
            <div style="font-weight: 700; font-size: 1.1rem; color: var(--text-main);">{{ agent.name }}</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">IT Support Specialist</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; background: var(--bg-app); padding: 12px; border-radius: var(--radius-md);">
          <div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">Avg Response</div>
            <div style="font-weight: 700; font-size: 1rem; color: var(--text-main);">{{ agent.responseTime }}</div>
          </div>
          <div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">Resolution Rate</div>
            <div style="font-weight: 700; font-size: 1rem; color: var(--success);">{{ agent.resRate }}</div>
          </div>
          <div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">Pending Tickets</div>
            <div style="font-weight: 700; font-size: 1rem; color: var(--warning);">{{ agent.pending }}</div>
          </div>
          <div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">Assigned in DB</div>
            <div style="font-weight: 700; font-size: 1rem; color: var(--text-main);">{{ getAgentTicketCount(agent.name) }}</div>
          </div>
        </div>

        <button
          class="btn btn-outline"
          style="width: 100%; font-size: 0.85rem; justify-content: center;"
          @click="filterByAgent(agent.name)"
        >
          View Assigned Tickets &rarr;
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useStore } from '@/composables/useStore.js';
import { escapeCsvCell } from '@/utils/security.js';
import AvatarImg from '@/components/common/AvatarImg.vue';

const {
  agents,
  tickets,
  searchQuery,
  switchView,
  showToast,
  t
} = useStore();

function getAgentTicketCount(agentName) {
  return tickets.value.filter(t => t.assignedTo === agentName).length;
}

function filterByAgent(agentName) {
  searchQuery.value = agentName;
  switchView('tickets');
}

function exportCSV() {
  const headers = ['Agent Name', 'Avg Response Time', 'Resolution Rate', 'Pending Tickets', 'Total Assigned'];
  const rows = agents.value.map(a => [
    escapeCsvCell(a.name),
    escapeCsvCell(a.responseTime),
    escapeCsvCell(a.resRate),
    escapeCsvCell(a.pending),
    escapeCsvCell(getAgentTicketCount(a.name))
  ]);

  const csvContent = [headers.map(escapeCsvCell).join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `team_performance_report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast('Exported team performance report to CSV');
}
</script>
