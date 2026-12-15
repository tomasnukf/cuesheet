<script setup>
import { reactive, ref, watch } from 'vue'
import DurationInput from './DurationInput.vue'

const props = defineProps({
  song: { type: Object, default: null },
})

const emit = defineEmits(['save', 'cancel'])

const form = reactive({ title: '', artist: '', duration: 180 })
const error = ref('')

function fill(song) {
  form.title = song ? song.title : ''
  form.artist = song ? song.artist : ''
  form.duration = song ? song.duration : 180
  error.value = ''
}

watch(() => props.song, fill, { immediate: true })

function submit() {
  const title = form.title.trim()

  if (!title) {
    error.value = 'Zadaj názov skladby.'
    return
  }
  if (form.duration < 1) {
    error.value = 'Dĺžka skladby musí byť aspoň 1 sekunda.'
    return
  }

  emit('save', { title, artist: form.artist.trim(), duration: form.duration })

  if (!props.song) fill(null)
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <div class="form-grid">
      <label class="field">
        <span>Názov skladby</span>
        <input v-model="form.title" type="text" placeholder="napr. Nočná linka" />
      </label>
      <label class="field">
        <span>Interpret</span>
        <input v-model="form.artist" type="text" placeholder="nepovinné" />
      </label>
      <DurationInput v-model="form.duration" label="Dĺžka" />
    </div>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <div class="form-actions">
      <button type="submit" class="btn btn-primary">
        {{ song ? 'Uložiť zmeny' : 'Pridať skladbu' }}
      </button>
      <button v-if="song" type="button" class="btn" @click="emit('cancel')">Zrušiť</button>
    </div>
  </form>
</template>
