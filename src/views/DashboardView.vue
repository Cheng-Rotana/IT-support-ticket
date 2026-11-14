<template>
  <section class="view-section active">
    <div class="dashboard-header">
      <h1 class="page-title">{{ t('dashboard_title') }}</h1>
      <div class="dashboard-actions">
        <button class="btn btn-outline" @click="openModal('customize')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="7" height="7" x="3" y="3" rx="1"/>
            <rect width="7" height="7" x="14" y="3" rx="1"/>
            <rect width="7" height="7" x="14" y="14" rx="1"/>
            <rect width="7" height="7" x="3" y="14" rx="1"/>
          </svg>
          <span>{{ t('btn_customize') }}</span>
        </button>

        <button class="btn btn-outline btn-contact-desk" @click="openModal('contact_service_desk')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
          </svg>
          <span>{{ t('btn_contact_service_desk') }}</span>
        </button>

        <button class="btn btn-primary" @click="openModal('new_ticket')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          <span>{{ t('btn_new_ticket') }}</span>
        </button>
      </div>
    </div>

    <!-- Section: Ticket status -->
    <div class="section-label">{{ t('ticket_status_title') }}</div>

    <!-- 4 Metric Cards -->
    <div class="metrics-grid">
      <!-- Open Tickets -->
      <div class="metric-card open-tickets" @click="filterStatus('Open')">
        <div class="metric-title">{{ t('metric_open') }}</div>
        <div class="metric-value">{{ openTicketsCount }}</div>
        <div class="metric-footer">
          <span class="metric-subtext">{{ t('metric_total') }}</span>
          <span class="metric-badge up">▲ 2.4%</span>
        </div>
      </div>

      <!-- In Progress -->
      <div class="metric-card in-progress" @click="filterStatus('In Progress')">
        <div class="metric-title">{{ t('metric_inprogress') }}</div>
        <div class="metric-value">{{ inProgressCount }}</div>
        <div class="metric-footer">
          <span class="metric-subtext">{{ t('metric_1avg') }}</span>
          <span class="metric-badge down">▼ 1.8%</span>
        </div>
      </div>

      <!-- Resolved -->
      <div class="metric-card resolved" @click="filterStatus('Resolved')">
        <div class="metric-title">{{ t('metric_resolved') }}</div>
        <div class="metric-value">{{ resolvedCount }}</div>
        <div class="metric-footer">
          <span class="metric-subtext">{{ t('metric_total') }}</span>
          <span class="metric-badge up">▲ 3.5%</span>
        </div>
      </div>

      <!-- Escalated -->
      <div class="metric-card escalated" @click="filterStatus('Escalated')">
        <div class="metric-title">{{ t('metric_escalated') }}</div>
        <div class="metric-value">{{ escalatedCount }}</div>
        <div class="metric-footer">
          <span class="metric-subtext">{{ t('metric_5days') }}</span>
          <span class="metric-badge down">▼ 5.0%</span>
        </div>
      </div>
    </div>

    <!-- Dashboard Grid: 2 columns -->
    <div class="dashboard-grid">
      <!-- Left Column: Agent Performance & Tickets Details -->
      <div class="grid-col">
        <!-- Agent Performance -->
        <div class="dashboard-card">
          <div class="card-header-flex">
            <h3 class="card-title">{{ t('agent_perf_title') }}</h3>
            <a href="#" class="card-link" @click.prevent="switchView('team')">{{ t('view_all') }}</a>
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th class="sortable" @click="sortBy('name')">{{ t('th_agent') }}</th>
                  <th class="sortable" @click="sortBy('responseTime')">{{ t('th_response_time') }}</th>
                  <th class="sortable" @click="sortBy('resRate')">{{ t('th_resolution_rate') }}</th>
                  <th class="sortable" @click="sortBy('pending')">{{ t('th_pending') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="agent in sortedAgents"
                  :key="agent.name"
                  @click="handleAgentClick(agent.name)"
                  style="cursor: pointer;"
                >
                  <td>
                    <div class="agent-cell">
                      <AvatarImg :name="agent.name" customClass="agent-avatar" />
                      <span class="agent-name">{{ agent.name }}</span>
                    </div>
                  </td>
                  <td>{{ agent.responseTime }}</td>
                  <td>{{ agent.resRate }}</td>
                  <td>{{ agent.pending }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Tickets Details -->
        <div class="dashboard-card">
          <div class="card-header-flex">
            <h3 class="card-title">{{ t('ticket_details_title') }}</h3>
            <a href="#" class="card-link" @click.prevent="switchView('tickets')">{{ t('view_all_tickets') }}</a>
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>{{ t('th_ticket_no') }}</th>
                  <th>{{ t('th_customer') }}</th>
                  <th>{{ t('th_priority') }}</th>
                  <th>{{ t('th_assigned') }}</th>
                  <th>{{ t('th_status') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="ticket in recentTickets"
                  :key="ticket.id"
                  @click="openTicketDrawer(ticket.id)"
                  style="cursor: pointer;"
                >
                  <td style="font-weight: 600; color: var(--text-main);">{{ ticket.id }}</td>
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
      </div>

      <!-- Right Column: Recent Activity & Resolution Rate -->
      <div class="grid-col">
        <!-- Recent Activity -->
        <div class="dashboard-card">
          <div class="card-header-flex">
            <h3 class="card-title">{{ t('recent_activity_title') }}</h3>
          </div>
          <div class="activity-list">
            <div
              v-for="(act, index) in activities.slice(0, 5)"
              :key="index"
              class="activity-item"
            >
              <AvatarImg
                v-if="act.iconType === 'avatar'"
                :name="act.avatarUser || act.title"
                customClass="activity-avatar"
              />
              <div v-else class="activity-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div class="activity-content">
                <div class="activity-title">{{ act.title }}</div>
                <div class="activity-desc">{{ act.desc }}</div>
              </div>
              <div class="activity-time">{{ act.time }}</div>
            </div>
          </div>
        </div>

        <!-- Resolution Rate -->
        <div class="dashboard-card resolution-rate-card">
          <div>
            <h3 class="card-title">{{ t('resolution_rate_title') }}</h3>
            <div class="resolution-huge-number">95 %</div>
            <div class="resolution-subinfo">
              <span>🎯 SLA Met: <strong>98.2%</strong></span>
              <span>⚡ Avg Handling: <strong>14m</strong></span>
              <span>📞 First Contact: <strong>82%</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from '@/composables/useStore.js';
import AvatarImg from '@/components/common/AvatarImg.vue';

const {
  tickets,
  agents,
  activities,
  openTicketDrawer,
  openModal,
  switchView,
  selectedStatus,
  t
} = useStore();

const sortColumn = ref('name');
const sortAsc = ref(true);

const openTicketsCount = computed(() => {
  const count = tickets.value.filter(t => t.status === 'Open').length;
  return count > 0 ? count : 128;
});

const inProgressCount = computed(() => {
  const count = tickets.value.filter(t => t.status === 'In Progress').length;
  return count > 0 ? count : 56;
});

const resolvedCount = computed(() => {
  const count = tickets.value.filter(t => t.status === 'Resolved').length;
  return count > 0 ? count : 314;
});

const escalatedCount = computed(() => {
  const count = tickets.value.filter(t => t.status === 'Escalated').length;
  return count > 0 ? count : 21;
});

const recentTickets = computed(() => {
  return tickets.value.slice(0, 4);
});

const sortedAgents = computed(() => {
  const list = [...agents.value];
  list.sort((a, b) => {
    let valA = a[sortColumn.value];
    let valB = b[sortColumn.value];

    if (sortColumn.value === 'pending') {
      valA = Number(valA) || 0;
      valB = Number(valB) || 0;
    }

    if (valA < valB) return sortAsc.value ? -1 : 1;
    if (valA > valB) return sortAsc.value ? 1 : -1;
    return 0;
  });
  return list;
});

function sortBy(col) {
  if (sortColumn.value === col) {
    sortAsc.value = !sortAsc.value;
  } else {
    sortColumn.value = col;
    sortAsc.value = true;
  }
}

function filterStatus(status) {
  selectedStatus.value = status;
  switchView('tickets');
}

function handleAgentClick(agentName) {
  switchView('team');
}
</script>

<style scoped>
.metric-card {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}
.metric-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
}
.resolution-subinfo {
  display: flex;
  gap: 16px;
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-top: 14px;
  flex-wrap: wrap;
}
</style>
