<script setup>
import { computed } from 'vue'
import { cueTypeLabel } from '../utils/cueTypes'

const props = defineProps({
  type: { type: String, required: true },
})

const label = computed(() => cueTypeLabel(props.type))
</script>

<template>
  <span class="badge" :class="`badge-${type}`">{{ label }}</span>
</template>

<style scoped>
.badge {
  display: inline-block;
  min-width: 74px;
  text-align: center;
  padding: 2px 10px;
  border-radius: 999px;
  border: 1px solid currentColor;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--muted);
}

.badge-color {
  color: #ff8fa3;
}

.badge-move {
  color: #7cc4ff;
}

.badge-strobe {
  color: #f4f4f4;
}

.badge-blackout {
  color: #a79cff;
}

.badge-effect {
  color: #5fd39a;
}
</style>
