<template>
  <div v-if="activeModal === 'auth'" class="modal-overlay auth-overlay active" style="z-index: 9999;">
    <div class="auth-dialog">
      <!-- Close button (only when already logged in) -->
      <button
        v-if="currentUser"
        class="modal-close"
        style="position: absolute; right: 16px; top: 16px; z-index: 10;"
        @click="closeModal"
      >
        &times;
      </button>

      <!-- Gradient accent top bar -->
      <div class="auth-top-bar"></div>

      <div class="auth-header">
        <div class="auth-brand-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="4"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
        </div>
        <h2 class="auth-title">
          {{ currentTab === 'login' ? 'Sign in to HelpDesk' : 'Create Your Account' }}
        </h2>
        <p class="auth-sub">
          Enterprise IT Incident &amp; Support Management Portal
        </p>
      </div>

      <div class="auth-body">
        <!-- Error Banner -->
        <div v-if="errorMessage" class="auth-error-banner">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
          {{ errorMessage }}
        </div>

        <!-- Slide transition between login and register -->
        <Transition :name="slideDir" mode="out-in">

          <!-- SIGN IN FORM -->
          <form v-if="currentTab === 'login'" key="login" @submit.prevent="handleLogin" class="auth-form">
            <div class="form-group">
              <label class="form-label" for="loginEmail">Work Email Address</label>
              <div class="input-with-icon">
                <span class="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <input
                  type="email"
                  id="loginEmail"
                  v-model="loginEmail"
                  class="form-input"
                  placeholder="name@company.com"
                  required
                  autocomplete="email"
                />
              </div>
            </div>

            <div class="form-group">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <label class="form-label" for="loginPassword" style="margin-bottom: 0;">Password</label>
                <a href="#" class="forgot-link" @click.prevent="handleForgotPassword">Forgot password?</a>
              </div>
              <div class="input-with-icon">
                <span class="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>
                <input
                  :type="showPassword ? 'text' : 'password'"
                  id="loginPassword"
                  v-model="loginPassword"
                  class="form-input"
                  placeholder="Enter your password"
                  required
                  autocomplete="current-password"
                />
                <button type="button" class="password-toggle-btn" @click="showPassword = !showPassword" title="Toggle password visibility">
                  <svg v-if="!showPassword" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>
                  </svg>
                  <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
              </div>
            </div>

            <div class="form-group remember-row">
              <label class="checkbox-label">
                <input type="checkbox" v-model="rememberMe" />
                <span>Remember this device</span>
              </label>
            </div>

            <button type="submit" class="btn-submit-auth" :disabled="isSubmitting">
              <span v-if="isSubmitting" class="spinner"></span>
              {{ isSubmitting ? 'Signing in…' : 'Sign In' }}
            </button>

            <p class="auth-switch-text">
              New team member?
              <button type="button" class="inline-link" @click="switchTab('register')">Create an account →</button>
            </p>
          </form>

          <!-- REGISTER FORM -->
          <form v-else key="register" @submit.prevent="handleRegister" class="auth-form">
            <div class="form-group">
              <label class="form-label" for="regName">Full Name</label>
              <div class="input-with-icon">
                <span class="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/></svg>
                </span>
                <input type="text" id="regName" v-model="regName" class="form-input" placeholder="e.g. Sarah Connor" required />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="regEmail">Company Email</label>
              <div class="input-with-icon">
                <span class="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <input type="email" id="regEmail" v-model="regEmail" class="form-input" placeholder="sconnor@company.com" required />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="regDepartment">Department / Team</label>
              <div class="input-with-icon">
                <span class="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="8" height="8" x="2" y="2" rx="1"/><rect width="8" height="8" x="14" y="2" rx="1"/><rect width="8" height="8" x="14" y="14" rx="1"/><rect width="8" height="8" x="2" y="14" rx="1"/></svg>
                </span>
                <select id="regDepartment" v-model="regDepartment" class="form-select" required>
                  <option value="Operations &amp; Staff">Operations &amp; Staff</option>
                  <option value="Finance &amp; Accounting">Finance &amp; Accounting</option>
                  <option value="Marketing &amp; Sales">Marketing &amp; Sales</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Engineering &amp; Design">Engineering &amp; Design</option>
                  <option value="Legal &amp; Compliance">Legal &amp; Compliance</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="regPassword">Password</label>
              <div class="input-with-icon">
                <span class="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>
                <input
                  :type="showRegPassword ? 'text' : 'password'"
                  id="regPassword"
                  v-model="regPassword"
                  class="form-input"
                  placeholder="Minimum 6 characters"
                  minlength="6"
                  required
                />
                <button type="button" class="password-toggle-btn" @click="showRegPassword = !showRegPassword" title="Toggle password visibility">
                  <svg v-if="!showRegPassword" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>
                  </svg>
                  <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
              </div>
              <div v-if="regPassword" class="pwd-strength-wrap">
                <div class="pwd-strength-bars">
                  <span
                    v-for="n in 4"
                    :key="n"
                    class="pwd-bar"
                    :style="{ background: n <= pwdStrength.score ? pwdStrength.color : 'var(--border-color)' }"
                  ></span>
                </div>
                <span class="pwd-strength-label" :style="{ color: pwdStrength.color }">
                  {{ pwdStrength.label }}
                </span>
              </div>
            </div>

            <div class="role-notice-box">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              <span>Self-registered accounts start with <strong>Employee</strong> access. IT admins can grant elevated roles after verification.</span>
            </div>

            <button type="submit" class="btn-submit-auth" :disabled="isSubmitting">
              <span v-if="isSubmitting" class="spinner"></span>
              {{ isSubmitting ? 'Creating Account…' : 'Create Account' }}
            </button>

            <p class="auth-switch-text">
              Already have an account?
              <button type="button" class="inline-link" @click="switchTab('login')">← Sign In</button>
            </p>
          </form>

        </Transition>
      </div>

      <div class="auth-footer">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
        <span>SHA-256 Auth &amp; Role-Based Access Control Active</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';
import { evaluatePasswordStrength } from '@/utils/security.js';

const {
  activeModal,
  modalPayload,
  currentUser,
  login,
  registerEmployee,
  closeModal,
  showToast
} = useStore();

const currentTab = ref('login');
const slideDir = ref('slide-left');

const loginEmail = ref('');
const loginPassword = ref('');
const rememberMe = ref(false);
const showPassword = ref(false);

const regName = ref('');
const regEmail = ref('');
const regDepartment = ref('Operations & Staff');
const regPassword = ref('');
const showRegPassword = ref(false);
const pwdStrength = computed(() => evaluatePasswordStrength(regPassword.value));

const errorMessage = ref('');
const isSubmitting = ref(false);

watch(
  () => activeModal.value,
  (newVal) => {
    if (newVal === 'auth') {
      errorMessage.value = '';
      if (modalPayload.value && modalPayload.value.tab) {
        currentTab.value = modalPayload.value.tab;
      }
    }
  }
);

function switchTab(tab) {
  slideDir.value = tab === 'register' ? 'slide-left' : 'slide-right';
  errorMessage.value = '';
  currentTab.value = tab;
}

function handleLogin() {
  errorMessage.value = '';
  isSubmitting.value = true;
  setTimeout(() => {
    const res = login(loginEmail.value, loginPassword.value, rememberMe.value);
    isSubmitting.value = false;
    if (!res.success) {
      errorMessage.value = res.message || 'Invalid work email or password.';
    } else {
      loginPassword.value = '';
    }
  }, 200);
}

function handleRegister() {
  errorMessage.value = '';
  isSubmitting.value = true;
  setTimeout(() => {
    const res = registerEmployee({
      name: regName.value,
      email: regEmail.value,
      password: regPassword.value,
      department: regDepartment.value
    });
    isSubmitting.value = false;
    if (!res.success) {
      errorMessage.value = res.message || 'Registration failed.';
    } else {
      regPassword.value = '';
      regEmail.value = '';
      regName.value = '';
    }
  }, 250);
}

function handleForgotPassword() {
  showToast('Please contact your IT Super Admin or Service Desk to reset your credentials.');
}
</script>

<style scoped>
/* ── Dialog Shell ─────────────────────────────── */
.auth-dialog {
  background: var(--bg-card);
  border-radius: 20px;
  width: 100%;
  max-width: 420px;
  max-height: calc(100vh - 40px);
  max-height: calc(100dvh - 40px);
  margin: auto;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.22), 0 0 0 1px var(--border-color);
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  position: relative;
  animation: modalIn 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.auth-dialog::-webkit-scrollbar {
  display: none;
}

@keyframes modalIn {
  from { opacity: 0; transform: scale(0.93) translateY(-16px); }
  to   { opacity: 1; transform: scale(1)   translateY(0); }
}

/* ── Gradient top accent ──────────────────────── */
.auth-top-bar {
  height: 4px;
  background: linear-gradient(90deg, #2563eb 0%, #7c3aed 50%, #0ea5e9 100%);
}

/* ── Header ───────────────────────────────────── */
.auth-header {
  padding: 28px 32px 12px;
  text-align: center;
}

.auth-brand-icon {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%);
  color: #fff;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  box-shadow: 0 8px 24px rgba(37, 99, 235, 0.35);
}

.auth-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--text-main);
  margin-bottom: 4px;
  letter-spacing: -0.3px;
}

.auth-sub {
  font-size: 0.8rem;
  color: var(--text-muted);
  line-height: 1.4;
  margin-bottom: 0;
}

/* ── Body ─────────────────────────────────────── */
.auth-body {
  padding: 20px 32px 24px;
}

/* ── Error Banner ─────────────────────────────── */
.auth-error-banner {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: #fff1f2;
  color: #be123c;
  border-left: 3px solid #f43f5e;
  border-radius: 0 8px 8px 0;
  padding: 10px 12px;
  font-size: 0.82rem;
  font-weight: 500;
  margin-bottom: 16px;
  line-height: 1.4;
}

/* ── Inputs ───────────────────────────────────── */
.input-with-icon {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 12px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  pointer-events: none;
  opacity: 0.65;
}

.input-with-icon .form-input,
.input-with-icon .form-select {
  padding-left: 38px;
  width: 100%;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.input-with-icon .form-input:focus,
.input-with-icon .form-select:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  outline: none;
}

.password-toggle-btn {
  position: absolute;
  right: 10px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--text-muted);
  padding: 4px;
  display: flex;
  align-items: center;
  border-radius: 4px;
  transition: color 0.15s;
}

.password-toggle-btn:hover { color: var(--text-main); }

/* ── Remember / Checkbox ─────────────────────── */
.remember-row { margin: 10px 0 14px; }

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.83rem;
  color: var(--text-muted);
  cursor: pointer;
  user-select: none;
}

/* ── Forgot link ──────────────────────────────── */
.forgot-link {
  font-size: 0.8rem;
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
}
.forgot-link:hover { text-decoration: underline; }

/* ── Submit Button ────────────────────────────── */
.btn-submit-auth {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 16px;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: #fff;
  background: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
  transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
}

.btn-submit-auth:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.38);
}

.btn-submit-auth:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
}

.btn-submit-auth:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

/* ── Spinner ──────────────────────────────────── */
.spinner {
  width: 15px;
  height: 15px;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  flex-shrink: 0;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Bottom switch prompt ─────────────────────── */
.auth-switch-text {
  margin-top: 18px;
  text-align: center;
  font-size: 0.82rem;
  color: var(--text-muted);
}

.inline-link {
  background: none;
  border: none;
  padding: 0;
  color: var(--primary, #2563eb);
  font-weight: 700;
  font-size: inherit;
  cursor: pointer;
  text-decoration: none;
  transition: color 0.15s, text-decoration 0.15s;
}
.inline-link:hover { text-decoration: underline; }

/* ── Role notice ──────────────────────────────── */
.role-notice-box {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 9px 12px;
  background: var(--bg-app);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-bottom: 14px;
  line-height: 1.45;
}

/* ── Footer ───────────────────────────────────── */
.auth-footer {
  background: var(--bg-app);
  padding: 10px 24px;
  border-top: 1px solid var(--border-color);
  font-size: 0.72rem;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  letter-spacing: 0.01em;
}

/* ── Slide transitions ────────────────────────── */
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-left-enter-from  { opacity: 0; transform: translateX(28px); }
.slide-left-leave-to    { opacity: 0; transform: translateX(-28px); }
.slide-right-enter-from { opacity: 0; transform: translateX(-28px); }
.slide-right-leave-to   { opacity: 0; transform: translateX(28px); }

/* ── Form label ───────────────────────────────── */
.auth-form .form-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-main);
  display: block;
  margin-bottom: 6px;
}

.auth-form .form-group {
  margin-bottom: 14px;
}

.pwd-strength-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}
.pwd-strength-bars {
  display: flex;
  gap: 4px;
  flex: 1;
}
.pwd-bar {
  height: 4px;
  flex: 1;
  border-radius: 4px;
  transition: background 0.2s ease;
}
.pwd-strength-label {
  font-size: 0.72rem;
  font-weight: 700;
  min-width: 58px;
  text-align: right;
}
</style>
