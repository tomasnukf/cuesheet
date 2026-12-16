<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  show: { type: Object, default: null },
})

const emit = defineEmits(['save', 'cancel'])

const form = reactive({ name: '', venue: '', date: '', slotMinutes: 60 })
const error = ref('')

function fill(show) {
  form.name = show ? show.name : ''
  form.venue = show ? show.venue : ''
  form.date = show ? show.date : ''
  form.slotMinutes = show ? show.slotMinutes : 60
  error.value = ''
}

watch(() => props.show, fill, { immediate: true })

function submit() {
  const name = form.name.trim()
  const slotMinutes = Number(form.slotMinutes)

  if (!name) {
    error.value = 'Zadaj názov šou.'
    return
  }
  if (!Number.isFinite(slotMinutes) || slotMinutes < 1) {
    error.value = 'Pridelený čas musí byť aspoň 1 minúta.'
    return
  }

  emit('save', {
    name,
    venue: form.venue.trim(),
    date: form.date,
    slotMinutes: Math.round(slotMinutes),
  })

  if (!props.show) fill(null)
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <div class="form-grid">
      <label class="field">
        <span>Názov šou</span>
        <input v-model="form.name" type="text" placeholder="napr. Klubový koncert" />
      </label>
      <label class="field">
        <span>Miesto</span>
        <input v-model="form.venue" type="text" placeholder="napr. Mestský klub" />
      </label>
      <label class="field">
        <span>Dátum</span>
        <input v-model="form.date" type="date" />
      </label>
      <label class="field">
        <span>Pridelený čas (min)</span>
        <input v-model.number="form.slotMinutes" type="number" min="1" />
      </label>
    </div>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <div class="form-actions">
      <button type="submit" class="btn btn-primary">
        {{ show ? 'Uložiť zmeny' : 'Pridať šou' }}
      </button>
      <button v-if="show" type="button" class="btn" @click="emit('cancel')">Zrušiť</button>
    </div>
  </form>
</template>
