<template>
  <div>
    <div v-if="fate_list.length === 0" class="empty-state">
      还未结识亲密魔人...
    </div>
    <div v-else class="fate-grid">
      <div v-for="(person, idx) in fate_list" :key="idx" class="fate-card">
        <div class="fate-head">
          <span class="fate-name">{{ person.姓名 }}</span>
          <span class="fate-meta">{{ person.性别 }} · {{ person.社会身份 }}</span>
        </div>
        <div class="fate-stats">
          <BarStat label="好感" :value="person.好感度" :max="100" color="primary" />
          <BarStat label="占有" :value="person.占有欲" :max="100" color="warning" />
          <BarStat label="情欲" :value="person.情欲值" :max="100" color="danger" />
        </div>
        <div class="fate-body">
          <span class="fate-line"><span class="fate-label">身材</span>{{ person.身材数据 || '—' }}</span>
          <span class="fate-line"><span class="fate-label">位置</span>{{ person.位置 || '—' }}</span>
          <span class="fate-line"><span class="fate-label">状态</span>{{ person.状态 || '—' }}</span>
        </div>
        <div v-if="(person.专属事件标记 || []).length > 0" class="fate-tags">
          <span v-for="(t, i) in person.专属事件标记" :key="i" class="fate-tag">{{ t }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import BarStat from './BarStat.vue';
import { useDataStore } from '../store';

const store = useDataStore();

interface FatePerson {
  姓名: string;
  性别: string;
  身材数据: string;
  社会身份: string;
  好感度: number;
  占有欲: number;
  情欲值: number;
  位置: string;
  状态: string;
  专属事件标记: string[];
}

const fate_list = computed<FatePerson[]>(() => {
  const arr = store.data?.命运纺线;
  return Array.isArray(arr) ? (arr as FatePerson[]) : [];
});
</script>

<style lang="scss" scoped>
.empty-state {
  text-align: center;
  color: var(--c-grey-olive);
  padding: 20px;
  font-style: italic;
}

.fate-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fate-card {
  border: 2px solid var(--c-granite);
  background: #fff;
  padding: 8px;
  box-shadow: 3px 3px 0 var(--c-ash-grey);
}

.fate-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 6px;
  border-bottom: 2px solid var(--c-celadon);
  padding-bottom: 4px;
}

.fate-name {
  font-weight: bold;
  font-size: 0.95rem;
  color: var(--c-granite);
  background: var(--c-celadon);
  padding: 1px 6px;
}

.fate-meta {
  font-size: 0.72rem;
  color: var(--c-grey-olive);
}

.fate-stats {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 6px;
}

.fate-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 0.78rem;
}

.fate-line { display: block; }

.fate-label {
  color: var(--c-grey-olive);
  font-size: 0.66rem;
  letter-spacing: 1px;
  margin-right: 4px;
}

.fate-tags {
  margin-top: 4px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.fate-tag {
  background: var(--c-warning);
  color: #fff;
  font-size: 0.66rem;
  padding: 1px 5px;
  font-weight: bold;
  letter-spacing: 1px;
}
</style>