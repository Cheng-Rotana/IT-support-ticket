<template>
  <div v-if="isDrawerOpen && currentTicket" class="drawer-overlay active" @click.self="closeTicketDrawer">
    <div class="drawer">
      <div class="drawer-header">
        <div>
          <span class="drawer-ticket-id" id="drawerTicketId">{{ currentTicket.id }}</span>
          <h2 class="drawer-title" id="drawerTicketTitle">{{ currentTicket.title }}</h2>
        </div>
        <button class="modal-close" @click="closeTicketDrawer">&times;</button>
      </div>

      <div class="drawer-body">
        <!-- Role & Permission Notice in Drawer -->
        <div class="drawer-role-notice" :class="roleNoticeClass">
          {{ roleNoticeText }}
        </div>

        <!-- Category & Badges -->
        <div style="display: flex; gap: 8px; margin-bottom: 20px; align-items: center; flex-wrap: wrap;">
          <span class="badge" :class="`badge-cat-${(currentTicket.category || 'computer').toLowerCase()}`">
            {{ currentTicket.category }}
          </span>
          <span class="badge" :class="`badge-priority-${(currentTicket.priority || 'medium').toLowerCase()}`">
            {{ currentTicket.priority }}
          </span>
          <span class="badge" :class="`badge-status-${(currentTicket.status || 'open').toLowerCase().replace(' ', '-')}`">
            {{ currentTicket.status }}
          </span>
        </div>

        <!-- Quick Status & Priority Changers -->
        <div class="form-row" style="margin-bottom: 20px;">
          <div>
            <label class="form-label">{{ t('lbl_update_status') }}</label>
            <select
              class="form-select"
              v-model="formStatus"
              :disabled="!canEditStatusAndPriority"
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Escalated">Escalated</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          <div>
            <label class="form-label">{{ t('lbl_update_priority') }}</label>
            <select
              class="form-select"
              v-model="formPriority"
              :disabled="!canEditStatusAndPriority"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">{{ t('lbl_assigned_to') }}</label>
          <select
            class="form-select"
            v-model="formAssignedTo"
            :disabled="!canEditStatusAndPriority"
          >
            <option v-if="specialistsList.length" disabled class="select-opt-header">── ⚙️ Specialists ──</option>
            <option v-for="u in specialistsList" :key="u.id" :value="u.name">
              {{ u.name }} (Specialist)
            </option>

            <option v-if="serviceDeskList.length" disabled class="select-opt-header">── 🎧 Service Desk ──</option>
            <option v-for="u in serviceDeskList" :key="u.id" :value="u.name">
              {{ u.name }} (Service Desk)
            </option>

            <option v-if="adminList.length" disabled class="select-opt-header">── 👑 Super Admins ──</option>
            <option v-for="u in adminList" :key="u.id" :value="u.name">
              {{ u.name }} (Super Admin)
            </option>

            <option v-if="otherStaffList.length" disabled class="select-opt-header">── 👤 Staff / Others ──</option>
            <option v-for="u in otherStaffList" :key="u.id" :value="u.name">
              {{ u.name }} ({{ u.department || 'Staff' }})
            </option>
          </select>
        </div>

        <!-- Customer Info -->
        <div style="background: var(--bg-app); padding: 14px; border-radius: var(--radius-md); margin-bottom: 20px;">
          <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--text-light); font-weight: 700; margin-bottom: 6px;">
            {{ t('lbl_customer_info') }}
          </div>
          <div style="font-weight: 600; font-size: 0.95rem;">{{ currentTicket.customer }}</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">{{ currentTicket.customerEmail || 'user@company.com' }}</div>
        </div>

        <!-- Description & Cause -->
        <div class="form-group">
          <label class="form-label" style="display: flex; justify-content: space-between; align-items: center;">
            <span>{{ t('lbl_issue_desc') }}</span>
            <span v-if="canEditCause" style="font-size: 0.72rem; font-weight: 600; color: var(--success);">
              ✏️ Editable
            </span>
            <span v-else style="font-size: 0.72rem; font-weight: 600; color: var(--text-muted);">
              🔒 Read Only
            </span>
          </label>

          <textarea
            v-if="canEditCause"
            class="form-textarea"
            v-model="formDescription"
            rows="3"
            placeholder="Describe the cause of the computer issue..."
          ></textarea>
          <div
            v-else
            style="font-size: 0.9rem; color: var(--text-main); line-height: 1.5; padding: 12px; background: var(--bg-app); border-radius: var(--radius-md); border: 1px solid var(--border-light); white-space: pre-wrap;"
          >
            {{ currentTicket.description || 'No description provided.' }}
          </div>
        </div>

        <!-- Solution & Resolution Log (កត់ត្រាដំណោះស្រាយ) -->
        <div class="form-group">
          <label class="form-label" style="display: flex; justify-content: space-between; align-items: center;">
            <span>{{ t('lbl_resolution_solution') }}</span>
            <span v-if="currentTicket.solution" style="font-size: 0.75rem; color: var(--success); font-weight: 600;">
              ✓ Resolved
            </span>
          </label>

          <div v-if="canRecordResolution">
            <textarea
              class="form-textarea"
              v-model="solutionText"
              rows="3"
              placeholder="Document root cause and resolution steps taken..."
            ></textarea>
            <button
              type="button"
              class="btn btn-success"
              style="margin-top: 8px; width: 100%; justify-content: center;"
              @click="handleSaveSolution"
              :disabled="!solutionText.trim()"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>{{ t('btn_record_solution') }}</span>
            </button>
          </div>
          <div
            v-else
            style="font-size: 0.88rem; padding: 12px; background: var(--bg-app); border-radius: var(--radius-md); border: 1px solid var(--border-light); color: var(--text-muted);"
          >
            <span v-if="currentTicket.solution" style="color: var(--text-main);">
              {{ currentTicket.solution }}
            </span>
            <span v-else>
              Only Specialists, Service Desk, or Super Admins can record official resolutions.
            </span>
          </div>
        </div>

        <!-- Work Notes Activity -->
        <div class="form-group" style="margin-top: 24px;">
          <label class="form-label">{{ t('lbl_activity_history') }}</label>
          <div v-if="currentTicket.history && currentTicket.history.length" style="display: flex; flex-direction: column; gap: 10px;">
            <div
              v-for="(hist, idx) in currentTicket.history"
              :key="idx"
              style="padding: 10px 12px; background: var(--bg-app); border-radius: 8px; font-size: 0.82rem; border-left: 3px solid var(--primary);"
            >
              <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                <strong style="color: var(--text-main);">{{ hist.user }}</strong>
                <span style="color: var(--text-muted); font-size: 0.75rem;">{{ hist.time }}</span>
              </div>
              <div style="color: var(--text-muted);">{{ hist.action }}</div>
            </div>
          </div>
          <div v-else style="font-size: 0.82rem; color: var(--text-muted); padding: 8px 0;">
            No history recorded yet.
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn btn-outline" @click="closeTicketDrawer">{{ t('btn_close') }}</button>
        <button
          v-if="canEditCause || canEditStatusAndPriority"
          class="btn btn-primary"
          @click="handleSaveChanges"
        >
          {{ t('btn_save_changes') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';

const {
  currentTicket,
  isDrawerOpen,
  closeTicketDrawer,
  currentUser,
  users,
  saveDrawerTicketChanges,
  saveTicketSolution,
  t
} = useStore();

const specialistsList = computed(() => (users.value || []).filter(u => u.role === 'specialist'));
const serviceDeskList = computed(() => (users.value || []).filter(u => u.role === 'service_desk'));
const adminList = computed(() => (users.value || []).filter(u => u.role === 'super_admin'));
const otherStaffList = computed(() => (users.value || []).filter(u => u.role === 'employee').slice(0, 30));

const formStatus = ref('Open');
const formPriority = ref('Medium');
const formAssignedTo = ref('Peter Parker');
const formDescription = ref('');
const solutionText = ref('');

watch(
  () => currentTicket.value,
  (tkt) => {
    if (tkt) {
      formStatus.value = tkt.status || 'Open';
      formPriority.value = tkt.priority || 'Medium';
      formAssignedTo.value = tkt.assignedTo || 'Peter Parker';
      formDescription.value = tkt.description || '';
      solutionText.value = tkt.solution || '';
    }
  },
  { immediate: true }
);

const isEmployee = computed(() => currentUser.value?.role === 'employee');
const isComputerIssue = computed(() => (currentTicket.value?.category || '').toLowerCase() === 'computer');

// RBAC Permissions:
// Employee can ONLY edit description/cause if it's Computer issue.
// Super Admin, Specialist, Service Desk can always edit description, status, priority, assignee.
const canEditCause = computed(() => {
  if (!currentUser.value) return false;
  if (!isEmployee.value) return true;
  return isComputerIssue.value;
});

const canEditStatusAndPriority = computed(() => {
  if (!currentUser.value) return false;
  return !isEmployee.value;
});

const canRecordResolution = computed(() => {
  if (!currentUser.value) return false;
  return currentUser.value.role !== 'employee';
});

const roleNoticeClass = computed(() => {
  if (!currentUser.value) return 'warning';
  if (isEmployee.value) {
    return isComputerIssue.value ? 'success' : 'info';
  }
  return 'primary';
});

const roleNoticeText = computed(() => {
  if (!currentUser.value) return '⚠️ You are currently in guest mode. Please sign in to edit tickets.';
  if (isEmployee.value) {
    if (isComputerIssue.value) {
      return '🟢 Employee Access: You are authorized to record & edit the root cause of this Computer hardware issue.';
    }
    return 'ℹ️ Read-Only Mode: Employees can edit causes for Computer issues only. For software or network changes, contact Service Desk.';
  }
  return `👑 ${currentUser.value.name} (${currentUser.value.role}): Elevated permissions active. You can modify status, priority, assignment, and solutions.`;
});

function handleSaveChanges() {
  saveDrawerTicketChanges({
    status: formStatus.value,
    priority: formPriority.value,
    assignedTo: formAssignedTo.value,
    description: formDescription.value
  });
}

function handleSaveSolution() {
  if (!solutionText.value.trim()) return;
  saveTicketSolution(currentTicket.value.id, solutionText.value.trim());
}
</script>

<style scoped>
.drawer-role-notice {
  padding: 10px 14px;
  border-radius: var(--radius-sm, 8px);
  font-size: 0.8rem;
  font-weight: 500;
  line-height: 1.4;
  margin-bottom: 16px;
  border: 1px solid transparent;
}
.drawer-role-notice.success {
  background: #ecfdf5;
  color: #065f46;
  border-color: #a7f3d0;
}
.drawer-role-notice.info {
  background: #f0fdf4;
  color: #1e3a8a;
  border-color: #bfdbfe;
}
.drawer-role-notice.primary {
  background: #eff6ff;
  color: #1e40af;
  border-color: #bfdbfe;
}
.drawer-role-notice.warning {
  background: #fffbeb;
  color: #92400e;
  border-color: #fde68a;
}
</style>
