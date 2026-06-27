<template>
  <div class="section-head">
    <span class="title">{{ title }}</span>
    <span class="hint">{{ hint }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; hint?: string }>();
</script>

<style lang="scss" scoped>
.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-bottom: 3px solid var(--c-celadon);
  margin-bottom: 6px;
  padding-bottom: 2px;
}

.title {
  font-weight: bold;
  font-size: 0.92rem;
  letter-spacing: 1px;
}

.hint {
  font-size: 0.7rem;
  color: var(--c-grey-olive);
  font-style: italic;
}
</style>