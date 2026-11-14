<template>
  <div v-if="activeModal === 'contact_service_desk'" class="modal-overlay active" @click.self="closeModal">
    <div class="modal-dialog" style="max-width: 520px;">
      <div class="modal-header">
        <div>
          <h3 class="modal-title" style="display: flex; align-items: center; gap: 8px;">
            <span>🎧</span> Contact Service Desk
          </h3>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">
            Direct line to Tier 1 IT HelpDesk support technicians
          </p>
        </div>
        <button class="modal-close" @click="closeModal">&times;</button>
      </div>

      <div class="modal-body">
        <!-- Service Desk Status Card -->
        <div style="background: var(--bg-app); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 14px; margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <strong style="font-size: 0.9rem; color: var(--text-main);">Service Desk Hotline & Dispatch</strong>
            <span class="badge" style="background: #e6f6ee; color: #059669; font-size: 0.7rem;">🟢 Agents Online</span>
          </div>
          <div style="font-size: 0.82rem; color: var(--text-main); display: flex; flex-direction: column; gap: 5px;">
            <div>📞 <strong>Internal Hotline:</strong> Ext. #4357 (HELP) &nbsp;|&nbsp; Direct: (555) 019-4357</div>
            <div>✉️ <strong>Support Email:</strong> servicedesk@wayne-corp.com</div>
            <div>📍 <strong>Service Desk Location:</strong> Building B, Floor 1 - IT Hub</div>
          </div>
        </div>

        <!-- Quick Request Form -->
        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label class="form-label">Subject / Issue Summary *</label>
            <input
              type="text"
              class="form-input"
              v-model="subject"
              required
              placeholder="e.g. Need urgent password reset or monitor won't turn on"
            />
          </div>

          <div class="form-group">
            <label class="form-label">Category</label>
            <select class="form-select" v-model="category">
              <option value="Computer">Computer / Hardware (Workstation, Display, Cables)</option>
              <option value="Software">Software / Application (Office 365, ERP, Email)</option>
              <option value="Network">Network / Wi-Fi (VPN, Latency, Router)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Urgency Level</label>
            <select class="form-select" v-model="priority">
              <option value="Medium">Medium - Normal Work Affected</option>
              <option value="High">High - Work Blocked / Urgent</option>
              <option value="Low">Low - General Inquiry</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Message / Workstation Details *</label>
            <textarea
              class="form-textarea"
              v-model="message"
              rows="3"
              required
              placeholder="Describe what happened, error message, or your workstation/desk number..."
            ></textarea>
          </div>

          <div class="modal-footer" style="padding: 12px 0 0 0;">
            <button type="button" class="btn btn-outline" @click="closeModal">Cancel</button>
            <button type="submit" class="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
              <span>Send to Service Desk</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';

const { activeModal, closeModal, submitContactServiceDesk } = useStore();

const subject = ref('');
const category = ref('Computer');
const priority = ref('Medium');
const message = ref('');

watch(
  () => activeModal.value,
  (val) => {
    if (val === 'contact_service_desk') {
      subject.value = '';
      category.value = 'Computer';
      priority.value = 'Medium';
      message.value = '';
    }
  }
);

function handleSubmit() {
  if (!subject.value.trim() || !message.value.trim()) return;

  const success = submitContactServiceDesk({
    subject: subject.value.trim(),
    category: category.value,
    priority: priority.value,
    message: message.value.trim()
  });

  if (success) {
    closeModal();
  }
}
</script>
