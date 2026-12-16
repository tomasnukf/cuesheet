<script setup>
import { formatTime } from '../utils/time'
import TypeBadge from './TypeBadge.vue'

defineProps({
  cue: { type: Object, required: true },
  songStart: { type: Number, default: 0 },
  late: { type: Boolean, default: false },
})

const emit = defineEmits(['edit', 'remove'])
</script>

<template>
  <li class="cue" :class="{ late }">
    <span class="cue-time">{{ formatTime(cue.time) }}</span>
    <span class="cue-absolute">{{ formatTime(songStart + cue.time) }}</span>
    <TypeBadge :type="cue.type" />
    <div class="cue-main">
      <p class="cue-name">{{ cue.name }}</p>
      <p v-if="cue.note || late" class="cue-note">
        <span v-if="late" class="cue-late">za koncom skladby</span>
        {{ cue.note }}
      </p>
    </div>
    <div class="cue-actions">
      <button type="button" class="btn btn-small" @click="emit('edit')">Upraviť</button>
      <button type="button" class="btn btn-small btn-danger" @click="emit('remove')">
        Odstrániť
      </button>
    </div>
  </li>
</template>

<style scoped>
.cue {
  display: grid;
  grid-template-columns: 56px 64px auto 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: var(--radius-small);
  background: var(--panel-2);
}

.cue.late {
  border-color: var(--danger);
}

.cue-time,
.cue-absolute {
  font-family: var(--mono);
  font-size: 0.9rem;
}

.cue-absolute {
  color: var(--muted);
}

.cue-name {
  font-weight: 600;
}

.cue-note {
  color: var(--muted);
  font-size: 0.825rem;
}

.cue-late {
  color: var(--danger);
  font-weight: 600;
  margin-right: 6px;
}

.cue-actions {
  display: flex;
  gap: 6px;
}

@media (max-width: 760px) {
  .cue {
    grid-template-columns: 56px auto 1fr;
  }

  .cue-absolute {
    display: none;
  }

  .cue-actions {
    grid-column: 1 / -1;
  }
}
</style>
