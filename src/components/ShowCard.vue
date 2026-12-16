<script setup>
import { computed } from 'vue'
import { formatTime, plural } from '../utils/time'

const props = defineProps({
  show: { type: Object, required: true },
  active: { type: Boolean, default: false },
})

const emit = defineEmits(['select', 'open', 'edit', 'remove'])

const duration = computed(() =>
  props.show.songs.reduce((sum, song) => sum + song.duration, 0),
)

const songCountText = computed(() => {
  const count = props.show.songs.length
  return `${count} ${plural(count, 'skladba', 'skladby', 'skladieb')}`
})

const dateText = computed(() => {
  if (!props.show.date) return 'bez dátumu'
  return new Date(props.show.date).toLocaleDateString('sk-SK')
})
</script>

<template>
  <article class="show" :class="{ active }">
    <div class="show-top">
      <h3 class="show-name">{{ show.name }}</h3>
      <span v-if="active" class="show-flag">aktívna</span>
    </div>
    <p class="show-meta">{{ show.venue || 'bez miesta' }} · {{ dateText }}</p>
    <p class="show-numbers">
      {{ songCountText }} · {{ formatTime(duration) }} z {{ show.slotMinutes }} min
    </p>
    <div class="show-actions">
      <button v-if="!active" type="button" class="btn btn-small" @click="emit('select')">
        Vybrať
      </button>
      <button type="button" class="btn btn-small btn-primary" @click="emit('open')">
        Setlist
      </button>
      <button type="button" class="btn btn-small" @click="emit('edit')">Upraviť</button>
      <button type="button" class="btn btn-small btn-danger" @click="emit('remove')">
        Odstrániť
      </button>
    </div>
  </article>
</template>

<style scoped>
.show {
  background: var(--panel-2);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 16px;
}

.show.active {
  border-color: var(--accent);
}

.show-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}

.show-name {
  font-size: 1rem;
  font-weight: 600;
}

.show-flag {
  color: var(--accent);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.show-meta {
  color: var(--muted);
  font-size: 0.875rem;
  margin-top: 4px;
}

.show-numbers {
  font-family: var(--mono);
  font-size: 0.85rem;
  margin-top: 10px;
}

.show-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}
</style>
