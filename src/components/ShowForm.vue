<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  show: { type: Object, default: null },
})

const emit = defineEmits(['save', 'cancel'])

const form = reactive({ name: '', venue: '', date: '' })
const error = ref('')

function fill(show) {
  form.name = show ? show.name : ''
  form.venue = show ? show.venue : ''
  form.date = show ? show.date : ''
  error.value = ''
}

watch(() => props.show, fill, { immediate: true })

function submit() {
  const name = form.name.trim()

  if (!name) {
    error.value = 'Zadaj názov šou.'
    return
  }

  emit('save', { name, venue: form.venue.trim(), date: form.date })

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
