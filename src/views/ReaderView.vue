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
    <footer class="site-footer">Written with sincerity &middot; kept close to the heart</footer>
  </main>
  <nav class="dots" aria-label="Jump to a chapter">
    <RouterLink v-for="link in links" :key="link.id" :data-label="link.title"
      :class="{ 'is-active': active === link.id }" :aria-current="active === link.id ? 'location' : undefined"
      :to="link.id === 'top' ? '/read' : '/read/' + link.id">
      <span class="visually-hidden">{{ link.title }}</span>
    </RouterLink>
  </nav>
</template>
