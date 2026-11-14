<template>
  <div v-if="activeModal === 'reset_password'" class="modal-overlay active" @click.self="closeModal">
    <div class="modal-dialog" style="max-width: 440px;">
      <div class="modal-header">
        <h3 class="modal-title" style="display: flex; align-items: center; gap: 8px;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 2l-2 2m-1.5 1.5L10 13l-4 4-2-2 4-4 7.5-7.5z"/>
          </svg>
          <span>Reset User Password</span>
        </h3>
        <button class="modal-close" @click="closeModal">&times;</button>
      </div>

      <form @submit.prevent="handleSubmit" v-if="targetUser">
        <div class="modal-body">
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px;">
            Set a new temporary password for <strong>{{ targetUser.name }}</strong> ({{ targetUser.email }}).
          </p>
          <div class="form-group">
            <label class="form-label">New Temporary Password *</label>
            <input
              type="password"
              class="form-input"
              v-model="tempPassword"
              required
              placeholder="Minimum 6 characters"
              minlength="6"
            />
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-outline" @click="closeModal">{{ t('btn_cancel') }}</button>
          <button type="submit" class="btn btn-primary">Save New Password</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';

const { activeModal, modalPayload, closeModal, adminResetPassword, t } = useStore();

const targetUser = computed(() => modalPayload.value?.user || null);
const tempPassword = ref('TempPass@2026');

watch(
  () => activeModal.value,
  (val) => {
    if (val === 'reset_password') {
      tempPassword.value = 'TempPass@2026';
    }
  }
);

function handleSubmit() {
  if (!targetUser.value || !tempPassword.value.trim()) return;
  adminResetPassword(targetUser.value.id, tempPassword.value.trim());
}
</script>
