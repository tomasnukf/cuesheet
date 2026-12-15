<script setup>
import { computed } from 'vue'

const seconds = defineModel({ type: Number, default: 0 })

defineProps({
  label: { type: String, required: true },
})

function toWhole(value) {
  const number = Math.floor(Number(value))
  return Number.isFinite(number) && number > 0 ? number : 0
}

const minutesPart = computed({
  get: () => Math.floor(seconds.value / 60),
  set: (value) => {
    seconds.value = toWhole(value) * 60 + secondsPart.value
  },
})

const secondsPart = computed({
  get: () => seconds.value % 60,
  set: (value) => {
    seconds.value = minutesPart.value * 60 + Math.min(toWhole(value), 59)
  },
})
</script>

<template>
  <fieldset class="duration">
    <legend>{{ label }}</legend>
    <div class="duration-fields">
      <input v-model.number="minutesPart" type="number" min="0" aria-label="minúty" />
      <span class="duration-unit">min</span>
      <input v-model.number="secondsPart" type="number" min="0" max="59" aria-label="sekundy" />
      <span class="duration-unit">s</span>
    </div>
  </fieldset>
</template>

<style scoped>
.duration {
  border: 0;
  padding: 0;
  min-width: 0;
}

.duration legend {
  padding: 0;
  margin-bottom: 6px;
  color: var(--muted);
  font-size: 0.8rem;
}

.duration-fields {
  display: flex;
  align-items: center;
  gap: 6px;
}

.duration-fields input {
  width: 68px;
  font-variant-numeric: tabular-nums;
}

.duration-unit {
  color: var(--muted);
  font-size: 0.85rem;
}
</style>
