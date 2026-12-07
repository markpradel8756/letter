import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import EnvelopeView from './views/EnvelopeView.vue'
import ReaderView from './views/ReaderView.vue'
import { chapters } from './data/chapters'
import '../style.css'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: EnvelopeView },
    { path: '/read', component: ReaderView },
    ...chapters.map(({ id }) => ({ path: '/read/' + id, component: ReaderView })),
    ...chapters.map(({ id }) => ({ path: '/' + id, redirect: '/read/' + id })),
    { path: '/top', redirect: '/read' },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, saved) {
    const id = to.path.split('/')[2]
    const target = document.getElementById(id || (to.path === '/' ? 'openLetterBtn' : 'storyTitle'))
    if (target) {
      if (!target.hasAttribute('tabindex') && target.tagName !== 'BUTTON') target.tabIndex = -1
      target.focus({ preventScroll: true })
    }
    return saved || (id ? { el: '#' + id, behavior: 'instant' } : { top: 0, behavior: 'instant' })
  }
})

createApp(App).use(router).mount('#app')
