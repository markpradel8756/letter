<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Illustrations from './components/Illustrations.vue'
import Petals from './components/Petals.vue'
import { playing, toggleMusic, syncMusic } from './state/music'

const route = useRoute()
const scrolled = ref(false)
function onScroll() { scrolled.value = scrollY > innerHeight / 2 }
watch(() => route.path, path => document.body.classList.toggle('is-sealed', path === '/'), { immediate: true })
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('visibilitychange', syncMusic)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('visibilitychange', syncMusic)
})
</script>
<template>
  <Illustrations />
  <Petals />
  <RouterView />
  <div class="controls">
    <button type="button" class="control control--music" :aria-pressed="playing" @click="toggleMusic">
      <svg class="control__icon control__icon--play" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-music" /></svg>
      <svg class="control__icon control__icon--pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>
      <span class="control__label">{{ playing ? 'Pause music' : 'Play music' }}</span>
    </button>
    <RouterLink v-if="route.path !== '/' && scrolled" class="control control--top is-shown" to="/read" aria-label="Back to the beginning">
      <svg class="control__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
    </RouterLink>
  </div>
</template>
