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
        </div>
      </div>

      <!-- Full Ticket Table -->
      <div class="table-responsive">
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

      <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 14px; font-size: 0.82rem; color: var(--text-muted);">
        <span>Showing <strong>{{ filteredTickets.length }}</strong> tickets</span>
        <span>Click any ticket row to view root cause, update details, or record solutions.</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useStore } from '@/composables/useStore.js';
import AvatarImg from '@/components/common/AvatarImg.vue';

const {
  selectedCategory,
  selectedStatus,
  selectedPriority,
  searchQuery,
  filteredTickets,
  openTicketDrawer,
  openModal,
  t
} = useStore();

function resetFilters() {
  selectedCategory.value = 'all';
  selectedStatus.value = 'all';
  selectedPriority.value = 'all';
  searchQuery.value = '';
}
</script>
