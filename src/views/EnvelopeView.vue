<script setup>
import { ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { playOnOpen } from '../state/music'

const router = useRouter()
const opening = ref(false)
const leaving = ref(false)
const burst = ref(false)
const flecks = Array.from({ length: 16 }, (_, i) => {
  const angle = i * Math.PI / 8
  const distance = 70 + Math.random() * 80
  return {
    '--dx': Math.cos(angle) * distance + 'px',
    '--dy': Math.sin(angle) * distance - 40 + 'px',
    '--scale': 0.6 + Math.random() * 0.65,
    '--rot': Math.random() * 400 - 200 + 'deg'
  }
})
const stages = ref([])
const timers = []

function openLetter() {
  if (opening.value) return
  opening.value = true
  playOnOpen()
  const read = () => router.push('/read')
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return read()
  stages.value.push('is-cracking')
  timers.push(setTimeout(() => burst.value = true, 330))
  for (const [delay, stage] of [[650, 'is-flap-open'], [1400, 'is-rising'], [2550, 'is-unfolding']]) {
    timers.push(setTimeout(() => stages.value.push(stage), delay))
  }
  timers.push(setTimeout(() => leaving.value = true, 3350), setTimeout(read, 4100))
}
onUnmounted(() => timers.forEach(clearTimeout))
</script>

<template>
<section class="opening" :class="{ 'is-opening': opening, 'is-leaving': leaving }" id="opening" aria-labelledby="openingIntro">
    <div class="opening__inner">
      <p class="opening__intro" id="openingIntro">A letter I've been keeping in my heart&hellip;</p>

      <div class="envelope-float">
        <div class="envelope" id="envelope" :class="stages" @click="openLetter" aria-hidden="true">
          <div class="envelope__back"></div>
          <template v-if="burst">
            <span v-for="(style, i) in flecks" :key="i" class="burst"
              :class="{ 'burst--petal': i % 3 !== 0, 'burst--gold': i % 3 === 2 }" :style="style" />
          </template>

          <div class="envelope__glow"></div>

          <div class="envelope__letter">
            <span class="envelope__letter-crease"></span>
            <span class="envelope__letter-to">For you</span>
            <span class="envelope__letter-line"></span>
            <span class="envelope__letter-line"></span>
            <span class="envelope__letter-line envelope__letter-line--short"></span>
          </div>

          <div class="envelope__pocket"></div>
          <div class="envelope__flap"></div>

          <div class="envelope__seal">
            <svg class="seal-whole" viewBox="0 0 100 100"><use href="#wax-seal"/></svg>
            <svg class="seal-half seal-half--left" viewBox="0 0 100 100"><use href="#wax-seal"/></svg>
            <svg class="seal-half seal-half--right" viewBox="0 0 100 100"><use href="#wax-seal"/></svg>
          </div>
        </div>
      </div>

      <button type="button" class="btn btn--primary" id="openLetterBtn" :disabled="opening" @click="openLetter">
        <svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-heart"/></svg>
        Open My Letter
      </button>
      <p class="opening__hint">Tap the envelope to open it &middot; soft music will play</p>
    </div>
  </section>
</template>
