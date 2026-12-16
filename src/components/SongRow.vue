<script setup>
import { formatTime } from '../utils/time'

defineProps({
  song: { type: Object, required: true },
  index: { type: Number, required: true },
  start: { type: Number, required: true },
  isFirst: { type: Boolean, default: false },
  isLast: { type: Boolean, default: false },
})

const emit = defineEmits(['move-up', 'move-down', 'cues', 'edit', 'remove'])
</script>

<template>
  <li class="song">
    <span class="song-order">{{ index + 1 }}</span>
    <span class="song-start">{{ formatTime(start) }}</span>
    <div class="song-main">
      <p class="song-title">{{ song.title }}</p>
      <p class="song-artist">
        {{ song.artist || 'bez interpreta' }} · {{ song.cues.length }} cue
      </p>
    </div>
    <span class="song-duration">{{ formatTime(song.duration) }}</span>
    <div class="song-actions">
      <button
        type="button"
        class="btn btn-small btn-icon"
        :disabled="isFirst"
        :aria-label="`Posunúť skladbu ${song.title} vyššie`"
        @click="emit('move-up')"
      >
        ↑
      </button>
      <button
        type="button"
        class="btn btn-small btn-icon"
        :disabled="isLast"
        :aria-label="`Posunúť skladbu ${song.title} nižšie`"
        @click="emit('move-down')"
      >
        ↓
      </button>
      <button type="button" class="btn btn-small" @click="emit('cues')">Cue</button>
      <button type="button" class="btn btn-small" @click="emit('edit')">Upraviť</button>
      <button type="button" class="btn btn-small btn-danger" @click="emit('remove')">
        Odstrániť
      </button>
    </div>
  </li>
</template>

<style scoped>
.song {
  display: grid;
  grid-template-columns: 32px 64px 1fr auto auto;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: var(--radius-small);
  background: var(--panel-2);
}

.song-order {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: var(--accent);
  color: var(--accent-ink);
  font-family: var(--mono);
  font-weight: 700;
  font-size: 0.85rem;
}

.song-start,
.song-duration {
  font-family: var(--mono);
  font-size: 0.9rem;
}

.song-start {
  color: var(--muted);
}

.song-title {
  font-weight: 600;
}

.song-artist {
  color: var(--muted);
  font-size: 0.825rem;
}

.song-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

@media (max-width: 760px) {
  .song {
    grid-template-columns: 32px 1fr auto;
  }

  .song-start {
    display: none;
  }

  .song-actions {
    grid-column: 1 / -1;
  }
}
</style>
