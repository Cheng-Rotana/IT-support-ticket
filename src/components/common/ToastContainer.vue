<template>
  <div class="toast-container" id="toastContainer" aria-live="polite">
    <div
      v-for="toast in toasts"
      :key="toast.id"
      class="toast"
      :class="`toast-${toast.type || 'info'}`"
    >
      <span class="toast-icon">
        <span v-if="toast.type === 'error'">⚠️</span>
        <span v-else-if="toast.type === 'success'">✅</span>
        <span v-else>ℹ️</span>
      </span>
      <span class="toast-msg">{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { useStore } from '@/composables/useStore.js';

const { toasts } = useStore();
</script>

<style scoped>
.toast-msg {
  display: inline-block;
  margin-left: 8px;
  word-break: break-word;
}
.toast-error {
  border-left: 4px solid var(--danger, #ef4444);
}
.toast-success {
  border-left: 4px solid var(--success, #10b981);
}
.toast-info {
  border-left: 4px solid var(--primary, #2563eb);
}
</style>
