<script setup>
import { computed } from 'vue'
import { formatTime } from '../utils/time'

const props = defineProps({
  segments: { type: Array, required: true },
  limit: { type: Number, default: 0 },
})

const total = computed(() =>
  props.segments.reduce((sum, segment) => sum + segment.duration, 0),
)

const scale = computed(() => Math.max(total.value, props.limit, 1))

const isOver = computed(() => props.limit > 0 && total.value > props.limit)

function percent(value) {
  return `${(value / scale.value) * 100}%`
}
</script>

<template>
  <div class="timeline">
    <div class="timeline-track" :class="{ over: isOver }">
      <div
        v-for="(segment, index) in segments"
        :key="segment.id"
        class="timeline-segment"
        :class="{ alt: index % 2 === 1 }"
        :style="{ width: percent(segment.duration) }"
        :title="`${segment.label} – ${formatTime(segment.duration)}`"
      >
        <span>{{ index + 1 }}</span>
      </div>
      <div v-if="isOver" class="timeline-limit" :style="{ left: percent(limit) }"></div>
    </div>
    <div class="timeline-scale">
      <span>0:00</span>
      <span v-if="isOver">pridelený čas {{ formatTime(limit) }}</span>
      <span>{{ formatTime(scale) }}</span>
    </div>
  </div>
</template>

<style scoped>
.timeline-track {
  position: relative;
  display: flex;
  height: 34px;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius-small);
  overflow: hidden;
}

.timeline-segment {
  display: grid;
  place-items: center;
  min-width: 2px;
  background: var(--accent);
  color: var(--accent-ink);
  font-family: var(--mono);
  font-size: 0.8rem;
  font-weight: 700;
  overflow: hidden;
  border-right: 1px solid var(--bg);
}

.timeline-segment.alt {
  background: var(--accent-dim);
}

.timeline-track.over .timeline-segment {
  background: #c9534f;
  color: #fff;
}

.timeline-track.over .timeline-segment.alt {
  background: #a8403d;
}

.timeline-limit {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 3px;
  background: #fff;
}

.timeline-scale {
  display: flex;
  justify-content: space-between;
  margin-top: 6px;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 0.78rem;
}
</style>
