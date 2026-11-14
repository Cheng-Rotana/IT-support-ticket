<template>
  <div v-if="activeModal === 'promote'" class="modal-overlay active" @click.self="closeModal">
    <div class="modal-dialog" style="max-width: 500px;">
      <div class="modal-header">
        <div>
          <h3 class="modal-title" style="display: flex; align-items: center; gap: 8px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            Promote & Assign Position
          </h3>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">
            Select the new position and role authority to grant to this team member.
          </p>
        </div>
        <button class="modal-close" @click="closeModal">&times;</button>
      </div>

      <form @submit.prevent="handleSubmit" v-if="targetUser">
        <div class="modal-body">
          <!-- Target user summary card -->
          <div style="background: var(--bg-app); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 14px; margin-bottom: 18px; display: flex; align-items: center; gap: 14px;">
            <AvatarImg :user="targetUser" customClass="user-avatar" style="width: 48px; height: 48px;" />
            <div style="flex: 1;">
              <div style="font-weight: 700; font-size: 0.95rem; color: var(--text-main);">
                {{ targetUser.name }}
              </div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">
                {{ targetUser.email }}
              </div>
              <div style="margin-top: 5px; display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 0.72rem; color: var(--text-muted);">Current Position:</span>
                <span class="badge" :class="`badge-role-${(targetUser.role || 'employee').replace('_', '')}`">
                  {{ (ROLE_CONFIG[targetUser.role] || ROLE_CONFIG.employee).label }}
                </span>
              </div>
            </div>
          </div>

          <!-- Position Selector -->
          <div class="form-group">
            <label class="form-label" style="font-weight: 600;">Choose Position to Promote / Assign To *</label>
            <select class="form-select" v-model="selectedRole" required style="font-weight: 600;">
              <option value="super_admin">👑 Super Admin — Master System & Role Authority</option>
              <option value="specialist">⚙️ Specialist — Tier 2/3 Tech Lead (Diagnostics & Root Cause)</option>
              <option value="service_desk">🎧 Service Desk — Tier 1 First Responder (Hotline & Triage)</option>
              <option value="employee">👤 Employee — Standard Member (View All, Edit Computer Cause)</option>
            </select>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 6px; line-height: 1.4;">
              Notice: Only authorized Super Administrators have authority to promote or assign roles.
            </div>
          </div>

          <!-- Promotion Reason / Notes -->
          <div class="form-group">
            <label class="form-label">Promotion Reason / Notes (Optional)</label>
            <textarea
              class="form-textarea"
              v-model="reason"
              rows="2"
              placeholder="e.g. Completed technical certifications or assigned to Tier 2 specialist duties..."
            ></textarea>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-outline" @click="closeModal">{{ t('btn_cancel') }}</button>
          <button type="submit" class="btn btn-primary">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            <span>Confirm Promotion</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';
import { ROLE_CONFIG } from '@/constants/roles.js';
import AvatarImg from '@/components/common/AvatarImg.vue';

const { activeModal, modalPayload, closeModal, promoteUser, t } = useStore();

const targetUser = computed(() => modalPayload.value?.user || null);
const selectedRole = ref('specialist');
const reason = ref('');

watch(
  () => targetUser.value,
  (user) => {
    if (user) {
      selectedRole.value = user.role === 'employee' ? 'service_desk' : (user.role === 'service_desk' ? 'specialist' : 'super_admin');
      reason.value = '';
    }
  }
);

function handleSubmit() {
  if (!targetUser.value) return;
  promoteUser(targetUser.value.id, selectedRole.value, reason.value.trim());
}
</script>
