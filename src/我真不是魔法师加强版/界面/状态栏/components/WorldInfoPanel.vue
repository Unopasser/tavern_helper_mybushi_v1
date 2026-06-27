<template>
  <!-- 主线进度 -->
  <div class="section-head">主线进度</div>
  <div class="mainline-row">
    <span class="mainline-tag" :class="{ active: store.data.世界信息.已跳跃 }">
      {{ store.data.世界信息.已跳跃 ? '已跳跃' : '未跳跃' }}
    </span>
    <span class="mainline-progress">{{ store.data.世界信息.主线进度 || '—' }}</span>
  </div>

  <!-- 遇敌警告 -->
  <div v-if="has_enemy" class="enemy-card">
    <div class="enemy-head">⚠️ 遇敌</div>
    <div class="enemy-body">
      <span><span class="e-label">名称</span>{{ store.data.遇见敌人.名称 }}</span>
      <span><span class="e-label">战力</span>{{ store.data.遇见敌人.战力值 }}</span>
      <span><span class="e-label">状态</span>{{ store.data.遇见敌人.状态 || '—' }}</span>
      <span><span class="e-label">数量</span>×{{ store.data.遇见敌人.数量 }}</span>
    </div>
  </div>

  <!-- 活跃支线 -->
  <div class="section-head">活跃支线</div>
  <div v-if="active_branches.length > 0" class="badge-list">
    <span v-for="(b, i) in active_branches" :key="'br-' + i" class="badge branch">{{ b }}</span>
  </div>
  <div v-else class="empty-hint">— 无活跃支线 —</div>

  <!-- 世界事件 -->
  <div class="section-head">世界事件</div>
  <div v-if="world_events.length > 0" class="badge-list">
    <span v-for="(e, i) in world_events" :key="'ev-' + i" class="badge event">{{ e }}</span>
  </div>
  <div v-else class="empty-hint">— 暂无事件 —</div>

  <!-- 世界八卦 -->
  <div class="section-head">世界八卦</div>
  <div v-if="world_gossip.length > 0" class="gossip-list">
    <div v-for="(g, i) in world_gossip" :key="'go-' + i" class="gossip-item">「{{ g }}」</div>
  </div>
  <div v-else class="empty-hint">— 街角无传闻 —</div>

  <!-- 世界线索 -->
  <div class="section-head">世界线索</div>
  <div v-if="world_clues.length > 0" class="clue-list">
    <div v-for="(c, i) in world_clues" :key="'cl-' + i" class="clue-item">
      <span class="clue-marker">▸</span> {{ c }}
    </div>
  </div>
  <div v-else class="empty-hint">— 尚无线索 —</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDataStore } from '../store';

const store = useDataStore();

const has_enemy = computed(() => !!(store.data?.遇见敌人?.名称));

const asArray = (v: unknown): string[] => Array.isArray(v) ? v : [];

const active_branches = computed(() => asArray(store.data?.世界信息?.活跃支线));
const world_events = computed(() => asArray(store.data?.世界信息?.世界事件));
const world_gossip = computed(() => asArray(store.data?.世界信息?.世界八卦));
const world_clues = computed(() => asArray(store.data?.世界信息?.世界线索));
</script>

<style lang="scss" scoped>
.section-head {
  font-size: 0.92rem;
  border-bottom: 3px solid var(--c-celadon);
  display: inline-block;
  margin: 8px 0 4px;
  font-weight: bold;
}
.section-head:first-child { margin-top: 0; }

.mainline-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.mainline-tag {
  font-size: 0.66rem;
  padding: 1px 5px;
  border: 1px solid var(--c-granite);
  background: var(--c-mint-cream);
  color: var(--c-grey-olive);
  font-weight: bold;
  letter-spacing: 1px;
}

.mainline-tag.active {
  background: var(--c-warning);
  color: #fff;
}

.mainline-progress {
  font-weight: bold;
  font-size: 0.85rem;
}

.enemy-card {
  border: 2px solid var(--c-warning);
  background: var(--c-danger-bg);
  padding: 6px 8px;
  margin: 6px 0 8px;
  box-shadow: 3px 3px 0 var(--c-warning);
}

.enemy-head {
  font-weight: bold;
  color: var(--c-warning);
  letter-spacing: 1px;
  margin-bottom: 4px;
  font-size: 0.85rem;
}

.enemy-body {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 4px;
  font-size: 0.8rem;
}

.enemy-body .e-label {
  color: var(--c-granite);
  font-size: 0.66rem;
  margin-right: 4px;
}

.badge-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.badge {
  border: 1px solid var(--c-granite);
  padding: 2px 6px;
  font-size: 0.72rem;
}

.badge.branch { background: var(--c-celadon); }
.badge.event { background: var(--c-mint-cream); border-style: dashed; }

.empty-hint {
  color: var(--c-grey-olive);
  font-style: italic;
  font-size: 0.75rem;
  padding: 2px 4px;
}

.gossip-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.gossip-item {
  font-size: 0.78rem;
  font-style: italic;
  color: var(--c-granite);
  padding: 3px 6px;
  border-left: 2px solid var(--c-celadon);
  background: #fff;
}

.clue-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.clue-item {
  font-size: 0.78rem;
  padding: 3px 6px;
  border-left: 2px solid var(--c-info);
  background: #fff;
}

.clue-marker {
  color: var(--c-info);
  font-weight: bold;
  margin-right: 3px;
}
</style>