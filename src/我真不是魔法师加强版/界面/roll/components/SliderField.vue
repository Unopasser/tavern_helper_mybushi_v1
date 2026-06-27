<template>
  <div class="slider-field">
    <label class="lf">{{ label }}</label>
    <input type="range" :min="min" :max="max" :value="model" @input="update" />
    <span class="val">{{ model }}{{ suffix }}</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string;
  min: number;
  max: number;
  suffix?: string;
}>();

const model = defineModel<number>({ required: true });

function update(e: Event) {
  model.value = Number((e.target as HTMLInputElement).value);
}
</script>

<style lang="scss" scoped>
.slider-field {
  display: grid;
  grid-template-columns: 80px 1fr 70px;
  gap: 8px;
  align-items: center;
  font-size: 0.78rem;
}

.lf {
  font-weight: bold;
  letter-spacing: 1px;
  font-size: 0.72rem;
  color: var(--c-grey-olive);
}

input[type='range'] {
  width: 100%;
  cursor: pointer;
  accent-color: var(--c-celadon);
}

.val {
  text-align: right;
  font-weight: bold;
}
</style>