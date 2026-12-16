<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useShowsStore } from '../stores/shows'
import { formatTime } from '../utils/time'
import AlertBox from '../components/AlertBox.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import SectionCard from '../components/SectionCard.vue'
import SongForm from '../components/SongForm.vue'
import SongRow from '../components/SongRow.vue'
import StatTile from '../components/StatTile.vue'
import TimelineBar from '../components/TimelineBar.vue'

const store = useShowsStore()
const router = useRouter()

const editedSong = ref(null)
const songToDelete = ref(null)

const segments = computed(() =>
  store.songs.map((song) => ({ id: song.id, label: song.title, duration: song.duration })),
)

function saveSong(data) {
  if (editedSong.value) {
    store.updateSong(editedSong.value.id, data)
    editedSong.value = null
  } else {
    store.addSong(data)
  }
}

function openCues(song) {
  store.selectSong(song.id)
  router.push({ name: 'cues' })
}

function confirmDelete() {
  const id = songToDelete.value.id
  if (editedSong.value && editedSong.value.id === id) editedSong.value = null
  store.removeSong(id)
  songToDelete.value = null
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <h1>Setlist</h1>
      <p v-if="store.activeShow">
        {{ store.activeShow.name }} – poradie skladieb a ich časy od začiatku šou.
      </p>
    </header>

    <AlertBox v-if="!store.activeShow">
      Nie je vybraná žiadna šou.
      <RouterLink :to="{ name: 'shows' }">Vyber alebo vytvor šou</RouterLink>.
    </AlertBox>

    <template v-else>
      <div class="stats">
        <StatTile label="Skladby" :value="store.songs.length" />
        <StatTile label="Dĺžka setlistu" :value="formatTime(store.totalDuration)" />
        <StatTile label="Pridelený čas" :value="formatTime(store.slotSeconds)" />
        <StatTile
          :label="store.overtime > 0 ? 'Prekročenie' : 'Rezerva'"
          :value="formatTime(Math.abs(store.overtime))"
          :tone="store.overtime > 0 ? 'warn' : 'ok'"
        />
      </div>

      <AlertBox v-if="store.overtime > 0" type="warn">
        Setlist je o {{ formatTime(store.overtime) }} dlhší než pridelený čas. Skráť ho alebo
        uprav čas šou.
      </AlertBox>
      <AlertBox v-else-if="store.songs.length > 0" type="ok">
        Setlist sa zmestí do prideleného času, rezerva je {{ formatTime(-store.overtime) }}.
      </AlertBox>

      <SectionCard title="Poradie skladieb" subtitle="Čas vľavo je začiatok skladby od štartu šou.">
        <AlertBox v-if="store.songs.length === 0">
          Setlist je prázdny. Pridaj prvú skladbu vo formulári nižšie.
        </AlertBox>

        <template v-else>
          <TimelineBar :segments="segments" :limit="store.slotSeconds" />
          <ol class="rows">
            <SongRow
              v-for="(row, index) in store.timeline"
              :key="row.song.id"
              :song="row.song"
              :index="index"
              :start="row.start"
              :is-first="index === 0"
              :is-last="index === store.timeline.length - 1"
              @move-up="store.moveSong(index, -1)"
              @move-down="store.moveSong(index, 1)"
              @cues="openCues(row.song)"
              @edit="editedSong = row.song"
              @remove="songToDelete = row.song"
            />
          </ol>
        </template>
      </SectionCard>

      <SectionCard
        :title="editedSong ? 'Upraviť skladbu' : 'Nová skladba'"
        :subtitle="editedSong ? editedSong.title : ''"
      >
        <SongForm :song="editedSong" @save="saveSong" @cancel="editedSong = null" />
      </SectionCard>
    </template>

    <ConfirmDialog
      :open="songToDelete !== null"
      title="Odstrániť skladbu?"
      :message="songToDelete ? `Skladba „${songToDelete.title}“ sa odstráni aj so svojimi cue.` : ''"
      @confirm="confirmDelete"
      @cancel="songToDelete = null"
    />
  </div>
</template>
