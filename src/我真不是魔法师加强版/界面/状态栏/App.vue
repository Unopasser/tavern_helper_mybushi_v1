<template>
  <div class="card">
    <WorldSection />

    <TabNav v-model="active_tab" :tabs="tabs" />

    <div v-if="active_tab" class="content-area">
      <div v-if="active_tab === '角色'" class="tab-pane active">
        <CharacterPanel />
      </div>
      <div v-else-if="active_tab === '包裹'" class="tab-pane active">
        <InventoryPanel />
      </div>
      <div v-else-if="active_tab === '命运纺线'" class="tab-pane active">
        <FateStringPanel />
      </div>
      <div v-else-if="active_tab === '世界'" class="tab-pane active">
        <WorldInfoPanel />
      </div>
    </div>
    <div v-else class="content-area placeholder">
      &gt; 选择上方标签查看详情
    </div>
  </div>
</template>

<script setup lang="ts">
import CharacterPanel from './components/CharacterPanel.vue';
import FateStringPanel from './components/FateStringPanel.vue';
import InventoryPanel from './components/InventoryPanel.vue';
import TabNav from './components/TabNav.vue';
import WorldInfoPanel from './components/WorldInfoPanel.vue';
import WorldSection from './components/WorldSection.vue';

const tabs = [
  { id: '角色', label: '角色' },
  { id: '包裹', label: '包裹' },
  { id: '命运纺线', label: '命运纺线' },
  { id: '世界', label: '世界' },
];

const active_tab = useLocalStorage<string | null>('status_bar:active_tab', null);
</script>

<style lang="scss" scoped>
.card {
  width: 100%;
  max-width: 720px;
  background-color: var(--c-mint-cream);
  border: 3px solid var(--c-granite);
  box-shadow: 5px 5px 0px rgba(60, 73, 63, 0.16);
  display: flex;
  flex-direction: column;
  font-family: var(--font-archive);
  color: var(--c-granite);
  font-size: 13px;
  line-height: 1.35;
  margin: 0 auto;
}

.content-area {
  padding: 12px;
  min-height: 60px;
}

.placeholder {
  color: var(--c-grey-olive);
  font-style: italic;
  text-align: center;
  letter-spacing: 1px;
}

.tab-pane {
  display: none;
  animation: fadeEffect 0.4s;
}

.tab-pane.active {
  display: block;
}

@keyframes fadeEffect {
  from {
    opacity: 0;
    transform: translateY(5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>