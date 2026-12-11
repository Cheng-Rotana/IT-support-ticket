<template>
  <section class="view-section active">
    <div class="dashboard-header">
      <div>
        <h1 class="page-title">{{ t('nav_tickets') }}</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">
          {{ t('tickets_subtitle') }}
        </p>
      </div>
      <div style="display: flex; gap: 8px;">
        <button class="btn btn-outline btn-contact-desk" @click="openModal('contact_service_desk')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
          </svg>
          <span>{{ t('btn_contact_service_desk') }}</span>
        </button>
        <button class="btn btn-primary" @click="openModal('new_ticket')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          <span>{{ t('btn_new_ticket') }}</span>
        </button>
      </div>
    </div>

    <!-- Filter & Controls Bar -->
    <div class="dashboard-card" style="margin-bottom: 20px;">
      <div class="filter-bar">
        <div class="filter-group">
          <button
            class="filter-pill"
            :class="{ active: selectedCategory === 'all' }"
            @click="selectedCategory = 'all'"
          >
            {{ t('cat_all') }}
          </button>
          <button
            class="filter-pill"
            :class="{ active: selectedCategory === 'Computer' }"
            @click="selectedCategory = 'Computer'"
          >
            {{ t('cat_computer') }}
          </button>
          <button
            class="filter-pill"
            :class="{ active: selectedCategory === 'Software' }"
            @click="selectedCategory = 'Software'"
          >
            {{ t('cat_software') }}
          </button>
          <button
            class="filter-pill"
            :class="{ active: selectedCategory === 'Network' }"
            @click="selectedCategory = 'Network'"
          >
            {{ t('cat_network') }}
          </button>
        </div>

        <div class="filter-group">
          <select class="select-control" v-model="selectedStatus">
            <option value="all">{{ t('filter_all_status') }}</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Escalated">Escalated</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>

          <select class="select-control" v-model="selectedPriority">
            <option value="all">{{ t('filter_all_priority') }}</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <div class="view-mode-switch" role="group" aria-label="Ticket view mode">
            <button
              type="button"
              class="view-mode-btn"
              :class="{ active: viewMode === 'table' }"
              @click="viewMode = 'table'"
              title="Table View"
            >
              📋 Table
            </button>
            <button
              type="button"
              class="view-mode-btn"
              :class="{ active: viewMode === 'kanban' }"
              @click="viewMode = 'kanban'"
              title="Kanban Board View"
            >
              🗂️ Kanban
            </button>
          </div>
        </div>
      </div>

      <!-- Full Ticket Table -->
      <div v-if="viewMode === 'table'" class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>{{ t('th_ticket_no') }}</th>
              <th>{{ t('th_title') }}</th>
              <th>{{ t('th_category') }}</th>
              <th>{{ t('th_customer') }}</th>
              <th>{{ t('th_priority') }}</th>
              <th>{{ t('th_assigned') }}</th>
              <th>{{ t('th_status') }}</th>
              <th>{{ t('th_actions') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="ticket in filteredTickets"
              :key="ticket.id"
              @click="openTicketDrawer(ticket.id)"
              style="cursor: pointer;"
            >
              <td style="font-weight: 700; color: var(--text-main);">{{ ticket.id }}</td>
              <td>
                <div style="font-weight: 600; color: var(--text-main);">{{ ticket.title }}</div>
                <div style="font-size: 0.78rem; color: var(--text-muted); max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                  {{ ticket.description }}
                </div>
              </td>
              <td>
                <span class="badge" :class="`badge-cat-${(ticket.category || 'computer').toLowerCase()}`">
                  {{ ticket.category }}
                </span>
              </td>
              <td>
                <div style="font-weight: 500;">{{ ticket.customer }}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">{{ ticket.customerEmail || 'user@company.com' }}</div>
              </td>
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
              <td>
                <button
                  class="btn btn-outline"
                  style="padding: 4px 10px; font-size: 0.78rem;"
                  @click.stop="openTicketDrawer(ticket.id)"
                >
                  View Details &rarr;
                </button>
              </td>
            </tr>

            <tr v-if="filteredTickets.length === 0">
              <td colspan="8" style="text-align: center; padding: 36px 12px; color: var(--text-muted);">
                🔍 No tickets found matching your current filter criteria.
                <button
                  class="btn btn-outline"
                  style="margin: 12px auto 0; display: block;"
                  @click="resetFilters"
                >
                  Clear Filters
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Kanban Board View -->
      <div v-else class="kanban-board">
        <div
          v-for="col in kanbanColumns"
          :key="col.status"
          class="kanban-col"
          :class="{ 'drag-over': dragOverCol === col.status }"
          @dragover.prevent="dragOverCol = col.status"
          @dragleave="dragOverCol = null"
          @drop="handleDrop($event, col.status)"
        >
          <div class="kanban-col-header">
            <span class="kanban-col-title">{{ col.icon }} {{ col.status }}</span>
            <span class="kanban-col-count">{{ ticketsByStatus(col.status).length }}</span>
          </div>

          <div class="kanban-cards">
            <div
              v-for="ticket in ticketsByStatus(col.status)"
              :key="ticket.id"
              class="kanban-card"
              :draggable="canMoveTickets"
              @dragstart="handleDragStart($event, ticket.id)"
              @click="openTicketDrawer(ticket.id)"
            >
              <div class="kanban-card-top">
                <span class="kanban-ticket-id">{{ ticket.id }}</span>
                <span class="badge" :class="`badge-priority-${(ticket.priority || 'medium').toLowerCase()}`">
                  {{ ticket.priority }}
                </span>
              </div>
              <div class="kanban-card-title">{{ ticket.title }}</div>
              <div class="kanban-card-meta">
                <span class="badge" :class="`badge-cat-${(ticket.category || 'computer').toLowerCase()}`">
                  {{ ticket.category }}
                </span>
                <span class="kanban-assignee">
                  <AvatarImg :name="ticket.assignedTo" customClass="agent-avatar" />
                  <span>{{ ticket.assignedTo }}</span>
                </span>
              </div>
            </div>

            <div v-if="ticketsByStatus(col.status).length === 0" class="kanban-empty">
              No tickets
            </div>
          </div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 14px; font-size: 0.82rem; color: var(--text-muted);">
        <span>Showing <strong>{{ filteredTickets.length }}</strong> tickets</span>
        <span>Click any ticket row to view root cause, update details, or record solutions.</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from '@/composables/useStore.js';
import AvatarImg from '@/components/common/AvatarImg.vue';

const {
  selectedCategory,
  selectedStatus,
  selectedPriority,
  searchQuery,
  filteredTickets,
  currentUser,
  openTicketDrawer,
  updateTicketStatus,
  openModal,
  t
} = useStore();

const viewMode = ref('table');
const draggedTicketId = ref(null);
const dragOverCol = ref(null);

const canMoveTickets = computed(() => currentUser.value && currentUser.value.role !== 'employee');

const kanbanColumns = [
  { status: 'Open', icon: '🟡' },
  { status: 'In Progress', icon: '🔵' },
  { status: 'Escalated', icon: '🔴' },
  { status: 'Resolved', icon: '🟢' },
  { status: 'Closed', icon: '⚫' }
];

function ticketsByStatus(status) {
  return filteredTickets.value.filter(
    tkt => (tkt.status || 'Open').toLowerCase() === status.toLowerCase()
  );
}

function handleDragStart(event, ticketId) {
  if (!canMoveTickets.value) return;
  draggedTicketId.value = ticketId;
  event.dataTransfer.effectAllowed = 'move';
}

function handleDrop(event, targetStatus) {
  dragOverCol.value = null;
  if (!draggedTicketId.value || !canMoveTickets.value) return;
  updateTicketStatus(draggedTicketId.value, targetStatus);
  draggedTicketId.value = null;
}

function resetFilters() {
  selectedCategory.value = 'all';
  selectedStatus.value = 'all';
  selectedPriority.value = 'all';
  searchQuery.value = '';
}
</script>

<style scoped>
.view-mode-switch {
  display: inline-flex;
  background: var(--bg-app);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 2px;
  gap: 2px;
}

.view-mode-btn {
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.view-mode-btn.active {
  background: var(--primary);
  color: #fff;
}

.kanban-board {
  display: grid;
  grid-template-columns: repeat(5, minmax(210px, 1fr));
  gap: 12px;
  overflow-x: auto;
  padding: 8px 0 4px;
}

.kanban-col {
  background: var(--bg-app);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 10px;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.kanban-col.drag-over {
  border-color: var(--primary);
  background: rgba(37, 99, 235, 0.05);
}

.kanban-col-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-color);
}

.kanban-col-title {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-main);
}

.kanban-col-count {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--bg-card);
  color: var(--text-muted);
  border: 1px solid var(--border-color);
}

.kanban-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.kanban-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 10px;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
}

.kanban-card:hover {
  transform: translateY(-2px);
  border-color: var(--primary);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.kanban-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.kanban-ticket-id {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--primary);
}

.kanban-card-title {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-main);
  margin-bottom: 8px;
  line-height: 1.35;
}

.kanban-card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}

.kanban-assignee {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  color: var(--text-muted);
}

.kanban-empty {
  text-align: center;
  padding: 24px 8px;
  font-size: 0.78rem;
  color: var(--text-muted);
  border: 1px dashed var(--border-color);
  border-radius: 8px;
}
</style>
