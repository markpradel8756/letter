<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Contents from '../components/Contents.vue'
import Letter from '../chapters/Letter.vue'
import Beginning from '../chapters/Beginning.vue'
import Moments from '../chapters/Moments.vue'
import Dream from '../chapters/Dream.vue'
import Encouragement from '../chapters/Encouragement.vue'
import Hope from '../chapters/Hope.vue'
import { chapters } from '../data/chapters'

const story = ref(null)
const progress = ref(0)
const active = ref('top')
const links = [{ id: 'top', title: 'Beginning' }, ...chapters]
let sections = []
let observer
let frame

function measure() {
  const max = document.documentElement.scrollHeight - innerHeight
  progress.value = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0
  const current = sections.filter(el => el.getBoundingClientRect().top <= innerHeight * 0.4).at(-1)
  active.value = current?.id || 'top'
}
function scheduleMeasure() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(measure)
}

onMounted(() => {
  sections = links.map(({ id }) => document.getElementById(id))
  const elements = story.value.querySelectorAll('.reveal')
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }
    }, { rootMargin: '120px' })
    elements.forEach(el => observer.observe(el))
  } else {
    elements.forEach(el => el.classList.add('is-visible'))
  }
  measure()
  window.addEventListener('scroll', scheduleMeasure, { passive: true })
  window.addEventListener('resize', scheduleMeasure)
})
onUnmounted(() => {
  window.removeEventListener('scroll', scheduleMeasure)
  window.removeEventListener('resize', scheduleMeasure)
  cancelAnimationFrame(frame)
  observer?.disconnect()
})
</script>
<template>
  <RouterLink class="skip-link" to="/read/letter">Skip to the letter</RouterLink>
  <div class="progress" aria-hidden="true"><span class="progress__bar" :style="{ transform: 'scaleX(' + progress + ')' }" /></div>
  <main ref="story" class="story is-visible">
    <Contents /><Letter /><Beginning /><Moments /><Dream /><Encouragement /><Hope />
    <footer class="site-footer">
      <p>Written with sincerity &middot; kept close to the heart</p>
      <a class="site-footer__github" href="https://github.com/markpradel8756/letter" target="_blank" rel="noopener" aria-label="View the project on GitHub">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .297a12 12 0 0 0-3.793 23.387c.6.113.82-.258.82-.577 0-.285-.01-1.04-.016-2.04-3.338.726-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.81 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.333-5.466-5.931 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 6 0c2.292-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.804 5.628-5.475 5.922.43.372.814 1.103.814 2.223 0 1.606-.014 2.896-.014 3.29 0 .32.216.694.825.576A12 12 0 0 0 12 .297" />
        </svg>
      </a>
    </footer>
  </main>
  <nav class="dots" aria-label="Jump to a chapter">
    <RouterLink v-for="link in links" :key="link.id" :data-label="link.title"
      :class="{ 'is-active': active === link.id }" :aria-current="active === link.id ? 'location' : undefined"
      :to="link.id === 'top' ? '/read' : '/read/' + link.id">
      <span class="visually-hidden">{{ link.title }}</span>
    </RouterLink>
  </nav>
</template>
