<script setup>
import DreamSky from '../components/DreamSky.vue'
import { ref, onMounted, onUnmounted } from 'vue'

const section = ref(null)
const offscreen = ref(false)
let observer
onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(([entry]) => { offscreen.value = !entry.isIntersecting })
  observer.observe(section.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
<section ref="section" class="section section--dream" :class="{ 'is-offscreen': offscreen }" id="dream" aria-labelledby="dreamTitle">
      <DreamSky />

      <div class="dream__layout">
        
        <figure class="dream__art reveal">
          <div class="dream__moon" aria-hidden="true"></div>
          <div class="dream__frame">
            <img class="dream__photo" src="../../images/dream-girl.png" width="465" height="464"
                 alt="A girl with long wavy hair tied with a white ribbon, seen from behind, standing among tall grass and trees"
                 decoding="async" fetchpriority="low">
          </div>
        </figure>

        <div class="dream__text">
          <p class="kicker kicker--light reveal">A faceless dream</p>
          <h2 class="section__title section__title--light reveal" id="dreamTitle">The Girl From My Dreams</h2>
          <p class="reveal">Long before I met you, there was someone I used to imagine in my dreams. I never really knew what she looked like. She was simply a faceless figure, someone whose presence I could only picture in my imagination.</p>
          <p class="dream__pause reveal">Then, years later, I met you.</p>
          <p class="reveal">And sometimes, whenever I see your photographs, especially the ones where you're facing away or your face isn't completely shown, I'm reminded of that old dream.</p>
          <p class="reveal">It's difficult to explain, but there's something beautiful about how someone I once imagined can remind me so much of someone real.</p>
        </div>
      </div>
    </section>
</template>
