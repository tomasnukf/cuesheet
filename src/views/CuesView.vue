<script setup>
import { computed, ref, watch } from 'vue'
import { useShowsStore } from '../stores/shows'
import { formatTime } from '../utils/time'
import AlertBox from '../components/AlertBox.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import CueForm from '../components/CueForm.vue'
import CueRow from '../components/CueRow.vue'
import SectionCard from '../components/SectionCard.vue'
import StatTile from '../components/StatTile.vue'

const store = useShowsStore()

const editedCue = ref(null)
const cueToDelete = ref(null)

const songId = computed({
  get: () => (store.selectedSong ? store.selectedSong.id : ''),
  set: (id) => store.selectSong(id),
})

const songStart = computed(() => {
  const row = store.timeline.find((item) => item.song.id === songId.value)
  return row ? row.start : 0
})

const sortedCues = computed(() => {
  if (!store.selectedSong) return []
  return [...store.selectedSong.cues].sort((a, b) => a.time - b.time)
})

const lateCount = computed(() => {
  if (!store.selectedSong) return 0
  const duration = store.selectedSong.duration
  return store.selectedSong.cues.filter((cue) => cue.time > duration).length
})

watch(songId, () => {
  editedCue.value = null
})

function saveCue(data) {
  if (editedCue.value) {
    store.updateCue(songId.value, editedCue.value.id, data)
    editedCue.value = null
  } else {
    store.addCue(songId.value, data)
  }
}

function confirmDelete() {
  const id = cueToDelete.value.id
  if (editedCue.value && editedCue.value.id === id) editedCue.value = null
  store.removeCue(songId.value, id)
  cueToDelete.value = null
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <h1>Cue</h1>
      <p v-if="store.activeShow">{{ store.activeShow.name }} – svetelné cue ku každej skladbe.</p>
    </header>

    <AlertBox v-if="!store.activeShow">
      Nie je vybraná žiadna šou.
      <RouterLink :to="{ name: 'shows' }">Vyber alebo vytvor šou</RouterLink>.
    </AlertBox>

    <AlertBox v-else-if="!store.selectedSong">
      Setlist je prázdny, cue sa pridávajú ku skladbám.
      <RouterLink :to="{ name: 'setlist' }">Pridaj prvú skladbu</RouterLink>.
    </AlertBox>

    <template v-else>
      <div class="stats">
        <StatTile label="Cue v skladbe" :value="sortedCues.length" />
        <StatTile label="Cue v celej šou" :value="store.cueCount" />
        <StatTile label="Dĺžka skladby" :value="formatTime(store.selectedSong.duration)" />
        <StatTile label="Začiatok v šou" :value="formatTime(songStart)" />
      </div>

      <SectionCard title="Skladba">
        <label class="field field-wide">
          <span>Vyber skladbu zo setlistu</span>
          <select v-model="songId">
            <option v-for="(row, index) in store.timeline" :key="row.song.id" :value="row.song.id">
              {{ index + 1 }}. {{ row.song.title }} ({{ formatTime(row.song.duration) }})
            </option>
          </select>
        </label>
      </SectionCard>

      <AlertBox v-if="lateCount > 0" type="warn">
        Počet cue za koncom skladby: {{ lateCount }}. Uprav ich čas alebo predĺž skladbu.
      </AlertBox>

      <SectionCard
        title="Zoznam cue"
        subtitle="Prvý čas je od začiatku skladby, druhý od začiatku šou."
      >
        <AlertBox v-if="sortedCues.length === 0">
          Táto skladba zatiaľ nemá žiadne cue.
        </AlertBox>
        <ol v-else class="rows">
          <CueRow
            v-for="cue in sortedCues"
            :key="cue.id"
            :cue="cue"
            :song-start="songStart"
            :late="cue.time > store.selectedSong.duration"
            @edit="editedCue = cue"
            @remove="cueToDelete = cue"
          />
        </ol>
      </SectionCard>

      <SectionCard
        :title="editedCue ? 'Upraviť cue' : 'Nový cue'"
        :subtitle="editedCue ? editedCue.name : ''"
      >
        <CueForm
          :cue="editedCue"
          :max-time="store.selectedSong.duration"
          @save="saveCue"
          @cancel="editedCue = null"
        />
      </SectionCard>
    </template>

    <ConfirmDialog
      :open="cueToDelete !== null"
      title="Odstrániť cue?"
      :message="cueToDelete ? `Cue „${cueToDelete.name}“ sa odstráni.` : ''"
      @confirm="confirmDelete"
      @cancel="cueToDelete = null"
    />
  </div>
</template>
