<template>
  <div v-if="activeModal === 'new_ticket'" class="modal-overlay active" @click.self="closeModal">
    <div class="modal-dialog">
      <div class="modal-header">
        <h3 class="modal-title">{{ t('modal_create_title') }}</h3>
        <button class="modal-close" @click="closeModal">&times;</button>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="modal-body">

          <!-- Issue Title -->
          <div class="form-group">
            <label class="form-label">{{ t('lbl_issue_title') }}</label>
            <input
              type="text"
              class="form-input"
              v-model="subject"
              required
              :placeholder="t('ph_subject') || 'e.g. Cannot connect to Office Wi-Fi / Laptop display flickering'"
            />
          </div>

          <!-- Category + Priority -->
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">{{ t('lbl_category') }}</label>
              <select class="form-select" v-model="category" required>
                <option value="Computer">Computer / Hardware (កុំព្យូទ័រ)</option>
                <option value="Software">Software / Application (កម្មវិធី)</option>
                <option value="Network">Network / Internet (បណ្ដាញ)</option>
                <option value="Access">Security &amp; Access</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">{{ t('lbl_priority') }}</label>
              <select class="form-select" v-model="priority" required>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <!-- Requester + Assign To -->
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">{{ t('lbl_customer_name') }}</label>
              <input
                type="text"
                class="form-input"
                v-model="customerName"
                required
                placeholder="e.g. Clark Kent"
              />
            </div>

            <div class="form-group">
              <label class="form-label">{{ t('lbl_assign_to') }}</label>
              <select class="form-select" v-model="assignedAgentId" required @change="onAgentChange">
                <option value="" disabled>— Select agent —</option>
                <optgroup v-if="specialists.length" label="⚙️ Specialists">
                  <option v-for="a in specialists" :key="a.id" :value="a.id">
                    {{ a.name }} — {{ a.department }}
                  </option>
                </optgroup>
                <optgroup v-if="serviceDesks.length" label="🎧 Service Desk">
                  <option v-for="a in serviceDesks" :key="a.id" :value="a.id">
                    {{ a.name }} — {{ a.department }}
                  </option>
                </optgroup>
              </select>

              <!-- Selected agent info card -->
              <div v-if="selectedAgent" class="agent-preview">
                <div class="agent-preview-avatar">{{ selectedAgent.name.charAt(0) }}</div>
                <div class="agent-preview-info">
                  <span class="agent-preview-name">{{ selectedAgent.name }}</span>
                  <span class="agent-preview-email">📧 {{ selectedAgent.email }}</span>
                  <span class="agent-preview-role">{{ roleLabel(selectedAgent.role) }}</span>
                </div>
                <div class="agent-preview-notify">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  Will be notified
                </div>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label class="form-label">{{ t('lbl_description') }}</label>
            <textarea
              class="form-textarea"
              v-model="description"
              rows="4"
              required
              :placeholder="t('ph_desc') || 'Describe the error, affected workstation or software version...'"
            ></textarea>
          </div>

          <!-- Email status banner -->
          <div v-if="emailStatus" class="email-status-banner" :class="emailStatus.type">
            <svg v-if="emailStatus.type === 'success'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            <svg v-else-if="emailStatus.type === 'warn'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
            <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" x2="9" y1="9" y2="15"/><line x1="9" x2="15" y1="9" y2="15"/></svg>
            {{ emailStatus.message }}
          </div>

        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-outline" @click="closeModal">{{ t('btn_cancel') }}</button>
          <button type="submit" class="btn btn-primary" :disabled="isSending">
            <span v-if="isSending" class="btn-spinner"></span>
            {{ isSending ? 'Submitting…' : t('btn_submit_ticket') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';
import { sendTicketAssignmentEmail, EMAILJS_CONFIGURED } from '@/composables/useEmail.js';
import { ROLE_CONFIG } from '@/constants/roles.js';

const { activeModal, closeModal, createNewTicket, currentUser, users, t, showToast } = useStore();

// Form state
const subject        = ref('');
const category       = ref('Computer');
const priority       = ref('Medium');
const customerName   = ref('');
const assignedAgentId = ref('');
const description    = ref('');
const isSending      = ref(false);
const emailStatus    = ref(null);

// Filtered agent lists from real user store
const specialists  = computed(() => users.value.filter(u => u.role === 'specialist'));
const serviceDesks = computed(() => users.value.filter(u => u.role === 'service_desk'));
const allAgents    = computed(() => [...specialists.value, ...serviceDesks.value]);

const selectedAgent = computed(() =>
  assignedAgentId.value ? allAgents.value.find(a => a.id === assignedAgentId.value) : null
);

function roleLabel(role) {
  return ROLE_CONFIG[role]?.label || role;
}

function onAgentChange() {
  emailStatus.value = null;
}

// Reset form when modal opens
watch(
  () => activeModal.value,
  (val) => {
    if (val === 'new_ticket') {
      subject.value      = '';
      category.value     = 'Computer';
      priority.value     = 'Medium';
      customerName.value = currentUser.value ? currentUser.value.name : '';
      description.value  = '';
      emailStatus.value  = null;
      isSending.value    = false;
      // Default to first available agent
      assignedAgentId.value = allAgents.value[0]?.id || '';
    }
  }
);

async function handleSubmit() {
  if (!subject.value.trim() || !description.value.trim()) return;
  if (!selectedAgent.value) {
    showToast('Please select an agent to assign this ticket.', 'error');
    return;
  }

  isSending.value  = true;
  emailStatus.value = null;

  const ticket = createNewTicket({
    title:       subject.value.trim(),
    category:    category.value,
    priority:    priority.value,
    customer:    customerName.value.trim() || (currentUser.value?.name || 'Staff'),
    assignedTo:  selectedAgent.value.name,
    description: description.value.trim()
  });

  // Send email notification to assigned agent
  const submitter = {
    name:  currentUser.value?.name  || 'HelpDesk System',
    email: currentUser.value?.email || 'noreply@helpdesk.local'
  };

  const result = await sendTicketAssignmentEmail(ticket || { id: '#???', title: subject.value, category: category.value, priority: priority.value, description: description.value }, selectedAgent.value, submitter);

  isSending.value = false;

  if (result.simulated) {
    showToast(`✅ Ticket created! (Email to ${selectedAgent.value.name} simulated — configure EmailJS to send real emails)`, 'info');
  } else if (result.success) {
    showToast(`✅ Ticket created & email sent to ${selectedAgent.value.name}!`, 'success');
  } else {
    showToast(`⚠️ Ticket created but email failed: ${result.message}`, 'warn');
  }

  closeModal();
}
</script>

<style scoped>
/* Agent preview card */
.agent-preview {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  padding: 10px 12px;
  background: var(--bg-app);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  animation: fadeIn 0.18s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: translateY(0); }
}

.agent-preview-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.agent-preview-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.agent-preview-name {
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--text-main);
}

.agent-preview-email {
  font-size: 0.75rem;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.agent-preview-role {
  font-size: 0.72rem;
  color: var(--primary);
  font-weight: 600;
}

.agent-preview-notify {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.72rem;
  color: #16a34a;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
}

/* Email status banner */
.email-status-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 500;
  margin-top: 12px;
}
.email-status-banner.success {
  background: #f0fdf4;
  color: #15803d;
  border: 1px solid #bbf7d0;
}
.email-status-banner.warn {
  background: #fffbeb;
  color: #92400e;
  border: 1px solid #fde68a;
}
.email-status-banner.error {
  background: #fff1f2;
  color: #be123c;
  border: 1px solid #fecdd3;
}

/* Spinner on submit button */
.btn-spinner {
  width: 13px;
  height: 13px;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  display: inline-block;
  margin-right: 4px;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
