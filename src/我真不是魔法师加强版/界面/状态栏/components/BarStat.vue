<template>
  <div class="bar-stat">
    <span class="bar-label">{{ label }}</span>
    <div class="bar-track">
      <div class="bar-fill" :class="color" :style="{ width: percent + '%' }"></div>
      <span class="bar-value">{{ value }}<span v-if="max">/{{ max }}</span></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  label: string;
  value: number;
  max?: number;
  color?: 'primary' | 'danger' | 'warning' | 'info';
}>();

const percent = computed(() => {
  if (!props.max) return 100;
  return Math.max(0, Math.min(100, (props.value / props.max) * 100));
});
</script>

<style lang="scss" scoped>
.bar-stat {
  display: flex;
  align-items: center;
  gap: 6px;
}

.bar-label {
  width: 38px;
  font-weight: bold;
  font-size: 0.78rem;
  letter-spacing: 1px;
  color: var(--c-granite);
}

.bar-track {
  flex: 1;
  height: 18px;
  border: 1.5px solid var(--c-granite);
  background: var(--c-mint-cream);
  position: relative;
  overflow: hidden;
}

.bar-fill {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  transition: width 0.25s ease;
}

.bar-fill.primary { background: var(--c-celadon); }
.bar-fill.danger { background: var(--c-warning); }
.bar-fill.warning {
  background: repeating-linear-gradient(
    45deg,
    var(--c-ash-grey),
    var(--c-ash-grey) 4px,
    var(--c-grey-olive) 4px,
    var(--c-grey-olive) 8px
  );
}
.bar-fill.info { background: var(--c-info); }

.bar-value {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.72rem;
  font-weight: bold;
  color: var(--c-granite);
  mix-blend-mode: difference;
  filter: invert(1) grayscale(1) brightness(1.5);
}
</style>