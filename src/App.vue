<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useShowsStore } from './stores/shows'

const store = useShowsStore()
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner">
      <RouterLink :to="{ name: 'shows' }" class="brand">
        <span class="brand-mark" aria-hidden="true"></span>
        CueSheet
      </RouterLink>

      <nav class="nav" aria-label="Hlavná navigácia">
        <RouterLink :to="{ name: 'shows' }">Šou</RouterLink>
        <RouterLink :to="{ name: 'setlist' }">Setlist</RouterLink>
        <RouterLink :to="{ name: 'cues' }">Cue</RouterLink>
      </nav>

      <p class="topbar-show">
        <span>Aktívna šou</span>
        <strong>{{ store.activeShow ? store.activeShow.name : 'žiadna' }}</strong>
      </p>
    </div>
  </header>

  <main class="content">
    <RouterView />
  </main>

  <footer class="footer">CueSheet – plánovač setlistu a svetelných cue · Vue 3, Vue Router, Pinia</footer>
</template>
