<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  hint: { type: String, default: '' },
  tone: {
    type: String,
    default: 'normal',
    validator: (value) => ['normal', 'ok', 'warn'].includes(value),
  },
})
</script>

<template>
  <div class="tile">
    <p class="tile-label">{{ label }}</p>
    <p class="tile-value" :class="`tone-${tone}`">{{ value }}</p>
    <p v-if="hint" class="tile-hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.tile {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 12px 16px;
}

.tile-label {
  color: var(--muted);
  font-size: 0.85rem;
}

.tile-value {
  font-variant-numeric: tabular-nums;
  font-size: 1.4rem;
  font-weight: 600;
}

.tile-hint {
  color: var(--muted);
  font-size: 0.8rem;
  margin-top: 2px;
}

.tone-ok {
  color: var(--ok);
}

.tone-warn {
  color: var(--danger);
}
</style>
