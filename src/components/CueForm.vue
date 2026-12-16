<script setup>
import { reactive, ref, watch } from 'vue'
import { cueTypes } from '../utils/cueTypes'
import { formatTime } from '../utils/time'
import DurationInput from './DurationInput.vue'

const props = defineProps({
  cue: { type: Object, default: null },
  maxTime: { type: Number, required: true },
})

const emit = defineEmits(['save', 'cancel'])

const form = reactive({ name: '', time: 0, type: 'color', note: '' })
const error = ref('')

function fill(cue) {
  form.name = cue ? cue.name : ''
  form.time = cue ? cue.time : 0
  form.type = cue ? cue.type : 'color'
  form.note = cue ? cue.note : ''
  error.value = ''
}

watch(() => props.cue, fill, { immediate: true })

function submit() {
  const name = form.name.trim()

  if (!name) {
    error.value = 'Zadaj, čo sa má v cue stať.'
    return
  }
  if (form.time > props.maxTime) {
    error.value = `Čas cue je za koncom skladby (skladba trvá ${formatTime(props.maxTime)}).`
    return
  }

  emit('save', { name, time: form.time, type: form.type, note: form.note.trim() })

  if (!props.cue) fill(null)
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <div class="form-grid">
      <label class="field">
        <span>Čo sa stane</span>
        <input v-model="form.name" type="text" placeholder="napr. Strobo na bicie" />
      </label>
      <DurationInput v-model="form.time" label="Čas v skladbe" />
      <label class="field">
        <span>Typ</span>
        <select v-model="form.type">
          <option v-for="type in cueTypes" :key="type.id" :value="type.id">
            {{ type.label }}
          </option>
        </select>
      </label>
      <label class="field">
        <span>Poznámka</span>
        <input v-model="form.note" type="text" placeholder="nepovinné" />
      </label>
    </div>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <div class="form-actions">
      <button type="submit" class="btn btn-primary">
        {{ cue ? 'Uložiť zmeny' : 'Pridať cue' }}
      </button>
      <button v-if="cue" type="button" class="btn" @click="emit('cancel')">Zrušiť</button>
    </div>
  </form>
</template>
