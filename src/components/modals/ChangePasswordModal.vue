<template>
  <div v-if="activeModal === 'change_password'" class="modal-overlay active" @click.self="closeModal">
    <div class="modal-dialog" style="max-width: 440px;">
      <div class="modal-header">
        <h3 class="modal-title" style="display: flex; align-items: center; gap: 8px;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span>Change Account Password</span>
        </h3>
        <button class="modal-close" @click="closeModal">&times;</button>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="modal-body">
          <div class="form-group" style="margin-bottom: 14px;">
            <label class="form-label">Current Password *</label>
            <input
              type="password"
              class="form-input"
              v-model="currentPassword"
              required
              placeholder="Enter current password"
            />
          </div>
          <div class="form-group" style="margin-bottom: 14px;">
            <label class="form-label">New Password *</label>
            <input
              type="password"
              class="form-input"
              v-model="newPassword"
              required
              placeholder="Minimum 6 characters"
              minlength="6"
            />
            <div v-if="newPassword" style="display:flex;align-items:center;gap:8px;margin-top:6px;">
              <div style="display:flex;gap:4px;flex:1;">
                <span
                  v-for="n in 4"
                  :key="n"
                  style="height:4px;flex:1;border-radius:4px;transition:background 0.2s;"
                  :style="{ background: n <= pwdStrength.score ? pwdStrength.color : 'var(--border-color)' }"
                ></span>
              </div>
              <span style="font-size:0.72rem;font-weight:700;" :style="{ color: pwdStrength.color }">
                {{ pwdStrength.label }}
              </span>
            </div>
          </div>
          <div class="form-group" style="margin-bottom: 6px;">
            <label class="form-label">Confirm New Password *</label>
            <input
              type="password"
              class="form-input"
              v-model="confirmPassword"
              required
              placeholder="Re-type new password"
              minlength="6"
            />
            <div v-if="newPassword" style="display:flex;align-items:center;gap:8px;margin-top:6px;">
              <div style="display:flex;gap:4px;flex:1;">
                <span
                  v-for="n in 4"
                  :key="n"
                  style="height:4px;flex:1;border-radius:4px;transition:background 0.2s;"
                  :style="{ background: n <= pwdStrength.score ? pwdStrength.color : 'var(--border-color)' }"
                ></span>
              </div>
              <span style="font-size:0.72rem;font-weight:700;" :style="{ color: pwdStrength.color }">
                {{ pwdStrength.label }}
              </span>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-outline" @click="closeModal">{{ t('btn_cancel') }}</button>
          <button type="submit" class="btn btn-primary">Update Password</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';
import { evaluatePasswordStrength } from '@/utils/security.js';

const { activeModal, closeModal, changePassword, showToast, t } = useStore();

const currentPassword = ref('');
const newPassword = ref('');
const confirmPassword = ref('');
const pwdStrength = computed(() => evaluatePasswordStrength(newPassword.value));

watch(
  () => activeModal.value,
  (val) => {
    if (val === 'change_password') {
      currentPassword.value = '';
      newPassword.value = '';
      confirmPassword.value = '';
    }
  }
);

function handleSubmit() {
  if (newPassword.value !== confirmPassword.value) {
    showToast('New passwords do not match.', 'error');
    return;
  }
  changePassword(currentPassword.value, newPassword.value);
}
</script>
