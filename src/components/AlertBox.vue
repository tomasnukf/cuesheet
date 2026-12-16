<script setup>
defineProps({
  type: {
    type: String,
    default: 'info',
    validator: (value) => ['info', 'ok', 'warn'].includes(value),
  },
})
</script>

<template>
  <div class="alert" :class="`alert-${type}`" role="status">
    <slot />
  </div>
</template>

<style scoped>
.alert {
  border: 1px solid var(--line);
  border-left-width: 4px;
  border-radius: var(--radius-small);
  padding: 10px 14px;
  font-size: 0.925rem;
  background: var(--panel-2);
}

.alert-info {
  border-left-color: var(--muted);
}

.alert-ok {
  border-left-color: var(--ok);
}

.alert-warn {
  border-left-color: var(--danger);
}
</style>
