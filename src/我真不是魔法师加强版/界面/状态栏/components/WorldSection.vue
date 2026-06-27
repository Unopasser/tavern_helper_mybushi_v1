<template>
  <div class="world-section">
    <div class="meta-row">
      <span><span class="meta-label">DATE</span> {{ store.data.数据面板.时间.日期 }}</span>
      <span><span class="meta-label">TIME</span> {{ store.data.数据面板.时间.时间 }}</span>
      <span><span class="meta-label">LOC</span> {{ store.data.数据面板.时间.地点 }}</span>
    </div>
    <div class="meta-row alt">
      <span><span class="meta-label">WEATHER</span> {{ store.data.数据面板.时间.天气 }}</span>
      <span :class="['countdown', countdown_critical ? 'critical' : '']">
        <span class="meta-label">COUNTDOWN</span> 剩余 {{ store.data.数据面板.时间.倒计时 }} 天
      </span>
    </div>
    <div v-if="has_world_events" class="event-list">
      <div v-for="(ev, idx) in world_events" :key="idx" class="event-badge">
        <span class="event-title">{{ ev }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const store = useDataStore();

const countdown_critical = computed(() => store.data.数据面板.时间.倒计时 <= 30);
const world_events = computed<string[]>(() => {
  const arr = store.data?.世界信息?.世界事件;
  return Array.isArray(arr) ? arr : [];
});
const has_world_events = computed(() => world_events.value.length > 0);
</script>

<style lang="scss" scoped>
.world-section {
  border-bottom: 3px solid var(--c-granite);
  padding: 10px;
  background-color: var(--c-mint-cream);
}

.meta-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  font-weight: bold;
  font-size: 0.9rem;
  border-bottom: 1.5px dashed var(--c-grey-olive);
  padding-bottom: 6px;
  flex-wrap: wrap;
  gap: 6px;
}

.meta-row.alt {
  border-bottom: none;
  margin-bottom: 4px;
  padding-bottom: 0;
}

.meta-label {
  color: var(--c-grey-olive);
  font-size: 0.72rem;
  letter-spacing: 1px;
  margin-right: 3px;
}

.countdown.critical {
  color: var(--c-warning);
  animation: pulse 1.2s infinite alternate;
}

@keyframes pulse {
  from { opacity: 0.6; }
  to { opacity: 1; }
}

.event-list {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-top: 4px;
}

.event-badge {
  background: #fff;
  border: 1.5px solid var(--c-info);
  padding: 4px 8px;
  min-width: 130px;
  flex: 1;
  position: relative;
}

.event-badge::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background-color: var(--c-info);
}

.event-title {
  display: block;
  font-weight: bold;
  font-size: 0.78rem;
  padding-left: 6px;
}

@media (max-width: 600px) {
  .meta-row {
    flex-direction: column;
    gap: 5px;
  }
  .event-list {
    flex-direction: column;
  }
  .event-badge {
    min-width: auto;
  }
}
</style>