<template>
  <div v-if="activeModal === 'admin_create_user'" class="modal-overlay active" @click.self="closeModal">
    <div class="modal-dialog">
      <div class="modal-header">
        <h3 class="modal-title">{{ t('modal_create_user_title') }}</h3>
        <button class="modal-close" @click="closeModal">&times;</button>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">{{ t('lbl_user_fullname') }}</label>
            <input
              type="text"
              class="form-input"
              v-model="name"
              required
              placeholder="e.g. Tony Stark / Clark Kent"
            />
          </div>

          <div class="form-group">
            <label class="form-label">{{ t('lbl_user_email') }}</label>
            <input
              type="email"
              class="form-input"
              v-model="email"
              required
              placeholder="e.g. user@wayne-corp.com"
            />
          </div>

          <div class="form-group">
            <label class="form-label">{{ t('lbl_user_department') }}</label>
            <select class="form-select" v-model="department">
              <option value="IT HelpDesk Tier 1">IT HelpDesk Tier 1</option>
              <option value="Hardware Support">Hardware Support</option>
              <option value="Network Operations">Network Operations</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Security Operations">Security Operations</option>
              <option value="Operations & Staff">Operations & Staff</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Initial Account Password *</label>
            <input
              type="password"
              class="form-input"
              v-model="password"
              required
              placeholder="Minimum 6 characters"
              minlength="6"
            />
            <span style="font-size: 0.74rem; color: var(--text-muted); margin-top: 3px; display: block;">
              Default temporary password for first sign-in: <code>Welcome@2026</code>
            </span>
          </div>

          <div class="form-group">
            <label class="form-label">{{ t('lbl_user_initial_role') }}</label>
            <select class="form-select" v-model="role">
              <option value="employee">👤 Employee (Standard User)</option>
              <option value="service_desk">🎧 Service Desk (Tier 1 Support)</option>
              <option value="specialist">⚙️ Specialist (Tier 2/3 Tech)</option>
              <option value="super_admin">👑 Super Admin (Full Control)</option>
            </select>
            <span style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px; display: block;">
              Notice: Only authorized Super Administrators can assign elevated roles.
            </span>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-outline" @click="closeModal">{{ t('btn_cancel') }}</button>
          <button type="submit" class="btn btn-primary">{{ t('btn_create_user_submit') }}</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';

const { activeModal, closeModal, adminCreateUser, t } = useStore();

const name = ref('');
const email = ref('');
const department = ref('Operations & Staff');
const password = ref('Welcome@2026');
const role = ref('employee');

watch(
  () => activeModal.value,
  (val) => {
    if (val === 'admin_create_user') {
      name.value = '';
      email.value = '';
      department.value = 'Operations & Staff';
      password.value = 'Welcome@2026';
      role.value = 'employee';
    }
  }
);

function handleSubmit() {
  if (!name.value.trim() || !email.value.trim()) return;

  adminCreateUser({
    name: name.value.trim(),
    email: email.value.trim(),
    department: department.value,
    password: password.value,
    role: role.value
  });
}
</script>
