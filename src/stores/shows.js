import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { createId } from '../utils/time'

const STORAGE_KEY = 'cuesheet-data-v1'

function createDemoShows() {
  return [
    {
      id: createId(),
      name: 'Klubový koncert',
      venue: 'Mestský klub',
      date: '2027-01-16',
      slotMinutes: 15,
      songs: [
        {
          id: createId(),
          title: 'Intro',
          artist: 'Kapela',
          duration: 95,
          cues: [
            { id: createId(), name: 'Tma, len modrý kontra', time: 0, type: 'blackout', note: '' },
            { id: createId(), name: 'Pomalý nábeh bielej', time: 60, type: 'color', note: 'fade 8 s' },
          ],
        },
        {
          id: createId(),
          title: 'Nočná linka',
          artist: 'Kapela',
          duration: 222,
          cues: [
            { id: createId(), name: 'Červená + jantárová', time: 0, type: 'color', note: '' },
            { id: createId(), name: 'Hlavy do publika', time: 48, type: 'move', note: 'refrén' },
            { id: createId(), name: 'Strobo na bicie', time: 180, type: 'strobe', note: '4 takty' },
          ],
        },
        {
          id: createId(),
          title: 'Oceľové mesto',
          artist: 'Kapela',
          duration: 258,
          cues: [
            { id: createId(), name: 'Studená biela', time: 0, type: 'color', note: '' },
            { id: createId(), name: 'Chase na pixel lištách', time: 95, type: 'effect', note: '' },
          ],
        },
        {
          id: createId(),
          title: 'Posledný refrén',
          artist: 'Kapela',
          duration: 240,
          cues: [
            { id: createId(), name: 'Blindery', time: 200, type: 'effect', note: 'finále' },
            { id: createId(), name: 'Blackout', time: 238, type: 'blackout', note: '' },
          ],
        },
      ],
    },
    {
      id: createId(),
      name: 'Festival – vedľajšia scéna',
      venue: 'Letný festival',
      date: '2027-06-26',
      slotMinutes: 45,
      songs: [],
    },
  ]
}

function withDefaults(show) {
  return {
    ...show,
    slotMinutes: show.slotMinutes ?? 60,
    songs: show.songs.map((song) => ({
      ...song,
      cues: song.cues.map((cue) => ({ ...cue, type: cue.type ?? 'other' })),
    })),
  }
}

function loadSaved() {
  try {
    const text = localStorage.getItem(STORAGE_KEY)
    if (!text) return null
    const data = JSON.parse(text)
    if (!Array.isArray(data.shows)) return null
    return { shows: data.shows.map(withDefaults), activeShowId: data.activeShowId }
  } catch {
    return null
  }
}

export const useShowsStore = defineStore('shows', () => {
  const saved = loadSaved()
  const shows = ref(saved ? saved.shows : createDemoShows())
  const activeShowId = ref(saved ? saved.activeShowId : shows.value[0].id)
  const selectedSongId = ref(null)

  const activeShow = computed(
    () => shows.value.find((show) => show.id === activeShowId.value) ?? null,
  )

  const songs = computed(() => (activeShow.value ? activeShow.value.songs : []))

  const timeline = computed(() => {
    let start = 0
    return songs.value.map((song) => {
      const row = { song, start }
      start += song.duration
      return row
    })
  })

  const totalDuration = computed(() =>
    songs.value.reduce((sum, song) => sum + song.duration, 0),
  )

  const slotSeconds = computed(() =>
    activeShow.value ? activeShow.value.slotMinutes * 60 : 0,
  )

  const overtime = computed(() => totalDuration.value - slotSeconds.value)

  const cueCount = computed(() =>
    songs.value.reduce((sum, song) => sum + song.cues.length, 0),
  )

  const selectedSong = computed(
    () =>
      songs.value.find((song) => song.id === selectedSongId.value) ??
      songs.value[0] ??
      null,
  )

  function selectShow(id) {
    activeShowId.value = id
    selectedSongId.value = null
  }

  function addShow(data) {
    const show = { id: createId(), ...data, songs: [] }
    shows.value.push(show)
    selectShow(show.id)
  }

  function updateShow(id, data) {
    const show = shows.value.find((item) => item.id === id)
    if (show) Object.assign(show, data)
  }

  function removeShow(id) {
    shows.value = shows.value.filter((show) => show.id !== id)
    if (activeShowId.value === id) {
      selectShow(shows.value.length > 0 ? shows.value[0].id : null)
    }
  }

  function selectSong(id) {
    selectedSongId.value = id
  }

  function findSong(songId) {
    return songs.value.find((song) => song.id === songId) ?? null
  }

  function addSong(data) {
    if (!activeShow.value) return
    activeShow.value.songs.push({ id: createId(), ...data, cues: [] })
  }

  function updateSong(songId, data) {
    const song = findSong(songId)
    if (song) Object.assign(song, data)
  }

  function removeSong(songId) {
    if (!activeShow.value) return
    activeShow.value.songs = songs.value.filter((song) => song.id !== songId)
  }

  function moveSong(index, step) {
    const list = songs.value
    const target = index + step
    if (target < 0 || target >= list.length) return
    const moved = list[index]
    list[index] = list[target]
    list[target] = moved
  }

  function addCue(songId, data) {
    const song = findSong(songId)
    if (song) song.cues.push({ id: createId(), ...data })
  }

  function updateCue(songId, cueId, data) {
    const song = findSong(songId)
    const cue = song ? song.cues.find((item) => item.id === cueId) : null
    if (cue) Object.assign(cue, data)
  }

  function removeCue(songId, cueId) {
    const song = findSong(songId)
    if (song) song.cues = song.cues.filter((cue) => cue.id !== cueId)
  }

  function resetDemo() {
    shows.value = createDemoShows()
    selectShow(shows.value[0].id)
  }

  watch(
    [shows, activeShowId],
    () => {
      try {
        const data = { shows: shows.value, activeShowId: activeShowId.value }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      } catch {}
    },
    { deep: true },
  )

  return {
    shows,
    activeShowId,
    activeShow,
    songs,
    timeline,
    totalDuration,
    slotSeconds,
    overtime,
    cueCount,
    selectedSong,
    selectShow,
    addShow,
    updateShow,
    removeShow,
    selectSong,
    addSong,
    updateSong,
    removeSong,
    moveSong,
    addCue,
    updateCue,
    removeCue,
    resetDemo,
  }
})
