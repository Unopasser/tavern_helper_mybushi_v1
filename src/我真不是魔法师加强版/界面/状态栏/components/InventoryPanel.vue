<template>
  <div>
    <!-- 装备槽 -->
    <div class="section-head">装备</div>
    <div class="equip-grid">
      <div class="equip-slot">
        <span class="equip-icon">⚔</span>
        <div class="equip-detail">
          <span class="equip-label">武器</span>
          <span class="equip-name">{{ store.data.包裹空间.装备.武器 || '—' }}</span>
        </div>
      </div>
      <div class="equip-slot">
        <span class="equip-icon">🛡</span>
        <div class="equip-detail">
          <span class="equip-label">防具</span>
          <span class="equip-name">{{ store.data.包裹空间.装备.防具 || '—' }}</span>
        </div>
      </div>
      <div class="equip-slot">
        <span class="equip-icon">💎</span>
        <div class="equip-detail">
          <span class="equip-label">饰品</span>
          <span class="equip-name">{{ store.data.包裹空间.装备.饰品 || '—' }}</span>
        </div>
      </div>
    </div>

    <!-- 物品分类 -->
    <div class="section-head">物品</div>
    <div v-for="cat in categories" :key="cat.key" class="item-category">
      <div class="cat-title">{{ cat.label }}</div>
      <div v-if="(itemsOf(cat.key) as string[]).length > 0" class="item-tags">
        <span v-for="(it, idx) in itemsOf(cat.key)" :key="idx" class="item-tag">{{ it }}</span>
      </div>
      <div v-else class="empty-hint">— 空 —</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

const store = useDataStore();

const categories = [
  { key: '药品', label: '药品' },
  { key: '材料', label: '材料' },
  { key: '书籍', label: '书籍' },
  { key: '杂物', label: '杂物' },
  { key: '任务物品', label: '任务物品' },
] as const;

function itemsOf(key: string): unknown[] {
  const arr = (store.data.包裹空间.物品 as Record<string, unknown[]>)[key];
  return Array.isArray(arr) ? arr : [];
}
</script>

<style lang="scss" scoped>
.section-head {
  font-size: 0.92rem;
  border-bottom: 3px solid var(--c-celadon);
  display: inline-block;
  margin-bottom: 6px;
  margin-top: 6px;
  font-weight: bold;
}

.equip-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-bottom: 8px;
}

.equip-slot {
  border: 1.5px solid var(--c-granite);
  padding: 6px;
  background: #fff;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 2px 2px 0 var(--c-ash-grey);
}

.equip-icon { font-size: 1.1rem; }

.equip-detail { display: flex; flex-direction: column; flex: 1; min-width: 0; }

.equip-label {
  font-size: 0.66rem;
  letter-spacing: 1px;
  color: var(--c-grey-olive);
}

.equip-name {
  font-size: 0.78rem;
  font-weight: bold;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-category { margin-bottom: 6px; }

.cat-title {
  font-size: 0.8rem;
  font-weight: bold;
  margin-bottom: 4px;
  color: var(--c-granite);
}

.item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.item-tag {
  background: var(--c-celadon);
  border: 1px solid var(--c-granite);
  padding: 2px 6px;
  font-size: 0.72rem;
}

.empty-hint {
  color: var(--c-grey-olive);
  font-style: italic;
  font-size: 0.75rem;
  padding-left: 4px;
}

@media (max-width: 600px) {
  .equip-grid {
    grid-template-columns: 1fr;
  }
}
</style>