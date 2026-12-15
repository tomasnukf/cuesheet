import { createRouter, createWebHashHistory } from 'vue-router'
import ShowsView from '../views/ShowsView.vue'
import SetlistView from '../views/SetlistView.vue'
import CuesView from '../views/CuesView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'shows', component: ShowsView },
    { path: '/setlist', name: 'setlist', component: SetlistView },
    { path: '/cues', name: 'cues', component: CuesView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
