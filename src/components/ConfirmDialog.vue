<script setup>
defineProps({
  open: { type: Boolean, required: true },
  title: { type: String, default: 'Naozaj odstrániť?' },
  message: { type: String, default: '' },
  confirmLabel: { type: String, default: 'Odstrániť' },
})

const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <div v-if="open" class="overlay" @click.self="emit('cancel')">
    <div class="dialog" role="alertdialog" aria-modal="true" :aria-label="title">
      <h2 class="dialog-title">{{ title }}</h2>
      <p v-if="message" class="dialog-message">{{ message }}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" @click="emit('cancel')">Zrušiť</button>
        <button type="button" class="btn btn-danger" @click="emit('confirm')">
          {{ confirmLabel }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  padding: 16px;
  background: rgba(5, 6, 9, 0.72);
}

.dialog {
  width: min(420px, 100%);
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 22px;
}

.dialog-title {
  font-size: 1.1rem;
}

.dialog-message {
  color: var(--muted);
  margin-top: 8px;
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 20px;
}
</style>
