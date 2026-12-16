<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useShowsStore } from '../stores/shows'
import { formatTime } from '../utils/time'
import AlertBox from '../components/AlertBox.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import SectionCard from '../components/SectionCard.vue'
import ShowCard from '../components/ShowCard.vue'
import ShowForm from '../components/ShowForm.vue'
import StatTile from '../components/StatTile.vue'
import TimelineBar from '../components/TimelineBar.vue'

const store = useShowsStore()
const router = useRouter()

const editedShow = ref(null)
const showToDelete = ref(null)
const resetOpen = ref(false)

const segments = computed(() =>
  store.songs.map((song) => ({ id: song.id, label: song.title, duration: song.duration })),
)

function saveShow(data) {
  if (editedShow.value) {
    store.updateShow(editedShow.value.id, data)
    editedShow.value = null
  } else {
    store.addShow(data)
  }
}

function openSetlist(show) {
  store.selectShow(show.id)
  router.push({ name: 'setlist' })
}

function confirmDelete() {
  const id = showToDelete.value.id
  if (editedShow.value && editedShow.value.id === id) editedShow.value = null
  store.removeShow(id)
  showToDelete.value = null
}

function confirmReset() {
  editedShow.value = null
  store.resetDemo()
  resetOpen.value = false
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <h1>Šou</h1>
      <p>Vyber šou, s ktorou chceš pracovať. Setlist a cue sa vždy týkajú aktívnej šou.</p>
    </header>

    <div class="stats">
      <StatTile label="Počet šou" :value="store.shows.length" />
      <StatTile
        label="Aktívna šou"
        :value="store.activeShow ? store.songs.length : '–'"
        hint="skladieb v setliste"
      />
      <StatTile
        label="Dĺžka setlistu"
        :value="store.activeShow ? formatTime(store.totalDuration) : '–'"
        :tone="store.activeShow && store.overtime > 0 ? 'warn' : 'normal'"
        :hint="store.activeShow ? `z ${store.activeShow.slotMinutes} min` : ''"
      />
      <StatTile label="Cue spolu" :value="store.activeShow ? store.cueCount : '–'" />
    </div>

    <SectionCard
      v-if="store.activeShow && store.songs.length > 0"
      :title="store.activeShow.name"
      subtitle="Časová os aktívnej šou"
    >
      <TimelineBar :segments="segments" :limit="store.slotSeconds" />
    </SectionCard>

    <SectionCard title="Zoznam šou">
      <template #actions>
        <button type="button" class="btn btn-small" @click="resetOpen = true">
          Obnoviť ukážkové dáta
        </button>
      </template>

      <AlertBox v-if="store.shows.length === 0">
        Zatiaľ nemáš žiadnu šou. Pridaj prvú vo formulári nižšie.
      </AlertBox>

      <div v-else class="show-grid">
        <ShowCard
          v-for="show in store.shows"
          :key="show.id"
          :show="show"
          :active="show.id === store.activeShowId"
          @select="store.selectShow(show.id)"
          @open="openSetlist(show)"
          @edit="editedShow = show"
          @remove="showToDelete = show"
        />
      </div>
    </SectionCard>

    <SectionCard
      :title="editedShow ? 'Upraviť šou' : 'Nová šou'"
      :subtitle="editedShow ? editedShow.name : 'Pridelený čas je dĺžka, do ktorej sa má setlist zmestiť.'"
    >
      <ShowForm :show="editedShow" @save="saveShow" @cancel="editedShow = null" />
    </SectionCard>

    <ConfirmDialog
      :open="showToDelete !== null"
      title="Odstrániť šou?"
      :message="showToDelete ? `Šou „${showToDelete.name}“ sa odstráni aj so setlistom a všetkými cue.` : ''"
      @confirm="confirmDelete"
      @cancel="showToDelete = null"
    />

    <ConfirmDialog
      :open="resetOpen"
      title="Obnoviť ukážkové dáta?"
      message="Všetky tvoje šou sa nahradia ukážkovými dátami."
      confirm-label="Obnoviť"
      @confirm="confirmReset"
      @cancel="resetOpen = false"
    />
  </div>
</template>

<style scoped>
.show-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
}
</style>
