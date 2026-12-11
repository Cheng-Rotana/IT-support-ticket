<template>
  <div v-if="activeModal === 'customize'" class="modal-overlay active" @click.self="closeModal">
    <div class="modal-dialog">
      <div class="modal-header">
        <h3 class="modal-title">{{ t('modal_customize_title') }}</h3>
        <button class="modal-close" @click="closeModal">&times;</button>
      </div>

      <div class="modal-body">
        <div class="form-group">
          <label class="form-label">{{ t('lbl_theme_pref') }}</label>
          <select class="form-select" v-model="selectedTheme" @change="applyTheme(selectedTheme)">
            <option value="light">Light Theme (Default)</option>
            <option value="dark">Dark Theme</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Language / ភាសា</label>
          <select class="form-select" v-model="selectedLang" @change="applyLanguage(selectedLang)">
            <option value="en">English (US)</option>
            <option value="km">ខ្មែរ (Khmer)</option>
          </select>
        </div>

        <div
          v-if="currentUser?.role === 'super_admin'"
          class="form-group"
          style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--border-color);"
        >
          <button
            type="button"
            class="btn btn-outline"
            style="width: 100%; color: var(--danger); justify-content: center;"
            @click="handleResetData"
          >
            ⚠️ Reset All Data to System Defaults
          </button>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn btn-primary" @click="closeModal">{{ t('btn_done') }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useStore } from '@/composables/useStore.js';

const {
  activeModal,
  closeModal,
  theme,
  lang,
  applyTheme,
  applyLanguage,
  resetAllData,
  currentUser,
  t
} = useStore();

const selectedTheme = ref(theme.value);
const selectedLang = ref(lang.value);

watch(
  () => activeModal.value,
  (val) => {
    if (val === 'customize') {
      selectedTheme.value = theme.value;
      selectedLang.value = lang.value;
    }
  }
);

function handleResetData() {
  if (confirm('Are you sure you want to reset all tickets, agents, and users back to initial data?')) {
    resetAllData();
  }
}
</script>
