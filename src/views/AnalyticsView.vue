<template>
  <section class="view-section active">
    <div class="dashboard-header">
      <h1 class="page-title">{{ t('nav_analytics') }}</h1>
    </div>

    <div class="dashboard-grid">
      <!-- Tickets by Category Bar Chart -->
      <div class="dashboard-card">
        <h3 class="card-title" style="margin-bottom: 16px;">
          {{ t('chart_category_breakdown') }}
        </h3>
        <div style="height: 240px; display: flex; align-items: flex-end; gap: 40px; padding-top: 30px; justify-content: space-around;">
          <!-- Computer -->
          <div style="display: flex; flex-direction: column; align-items: center; flex: 1; height: 100%; justify-content: flex-end;">
            <div style="font-weight: 700; margin-bottom: 6px; color: var(--text-main);">{{ compCount }}</div>
            <div
              :style="{ height: `${(compCount / maxCat) * 150 + 20}px` }"
              style="width: 52px; background: linear-gradient(180deg, #38bdf8, #0284c7); border-radius: 6px 6px 0 0; transition: height 0.4s ease;"
            ></div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 8px; text-align: center; font-weight: 500;">
              Computer / Hardware
            </div>
          </div>

          <!-- Software -->
          <div style="display: flex; flex-direction: column; align-items: center; flex: 1; height: 100%; justify-content: flex-end;">
            <div style="font-weight: 700; margin-bottom: 6px; color: var(--text-main);">{{ softCount }}</div>
            <div
              :style="{ height: `${(softCount / maxCat) * 150 + 20}px` }"
              style="width: 52px; background: linear-gradient(180deg, #c084fc, #9333ea); border-radius: 6px 6px 0 0; transition: height 0.4s ease;"
            ></div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 8px; text-align: center; font-weight: 500;">
              Software / App
            </div>
          </div>

          <!-- Network -->
          <div style="display: flex; flex-direction: column; align-items: center; flex: 1; height: 100%; justify-content: flex-end;">
            <div style="font-weight: 700; margin-bottom: 6px; color: var(--text-main);">{{ netCount }}</div>
            <div
              :style="{ height: `${(netCount / maxCat) * 150 + 20}px` }"
              style="width: 52px; background: linear-gradient(180deg, #fb923c, #ea580c); border-radius: 6px 6px 0 0; transition: height 0.4s ease;"
            ></div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 8px; text-align: center; font-weight: 500;">
              Network / VPN
            </div>
          </div>
        </div>
      </div>

      <!-- Priority Distribution -->
      <div class="dashboard-card">
        <h3 class="card-title" style="margin-bottom: 16px;">
          {{ t('chart_priority_dist') }}
        </h3>
        <div style="height: 240px; display: flex; flex-direction: column; justify-content: center; gap: 20px;">
          <!-- High -->
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 6px;">
              <span style="font-weight: 600; color: #e11d48;">High Priority ({{ highCount }})</span>
              <span style="font-weight: 600;">{{ highPct }}%</span>
            </div>
            <div style="height: 10px; background: var(--bg-app); border-radius: var(--radius-full); overflow: hidden; border: 1px solid var(--border-color);">
              <div :style="{ width: `${highPct}%` }" style="height: 100%; background: #f43f5e; transition: width 0.4s ease;"></div>
            </div>
          </div>

          <!-- Medium -->
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 6px;">
              <span style="font-weight: 600; color: #d97706;">Medium Priority ({{ medCount }})</span>
              <span style="font-weight: 600;">{{ medPct }}%</span>
            </div>
            <div style="height: 10px; background: var(--bg-app); border-radius: var(--radius-full); overflow: hidden; border: 1px solid var(--border-color);">
              <div :style="{ width: `${medPct}%` }" style="height: 100%; background: #f59e0b; transition: width 0.4s ease;"></div>
            </div>
          </div>

          <!-- Low -->
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 6px;">
              <span style="font-weight: 600; color: #059669;">Low Priority ({{ lowCount }})</span>
              <span style="font-weight: 600;">{{ lowPct }}%</span>
            </div>
            <div style="height: 10px; background: var(--bg-app); border-radius: var(--radius-full); overflow: hidden; border: 1px solid var(--border-color);">
              <div :style="{ width: `${lowPct}%` }" style="height: 100%; background: #10b981; transition: width 0.4s ease;"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from '@/composables/useStore.js';

const { tickets, t } = useStore();

const compCount = computed(() => tickets.value.filter(t => (t.category || '').toLowerCase() === 'computer').length);
const softCount = computed(() => tickets.value.filter(t => (t.category || '').toLowerCase() === 'software').length);
const netCount = computed(() => tickets.value.filter(t => (t.category || '').toLowerCase() === 'network').length);

const maxCat = computed(() => Math.max(compCount.value, softCount.value, netCount.value, 1));

const highCount = computed(() => tickets.value.filter(t => (t.priority || '').toLowerCase() === 'high').length);
const medCount = computed(() => tickets.value.filter(t => (t.priority || '').toLowerCase() === 'medium').length);
const lowCount = computed(() => tickets.value.filter(t => (t.priority || '').toLowerCase() === 'low').length);

const totalPrio = computed(() => highCount.value + medCount.value + lowCount.value || 1);

const highPct = computed(() => Math.round((highCount.value / totalPrio.value) * 100));
const medPct = computed(() => Math.round((medCount.value / totalPrio.value) * 100));
const lowPct = computed(() => Math.round((lowCount.value / totalPrio.value) * 100));
</script>
