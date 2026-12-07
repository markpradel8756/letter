<script setup>
import { chapters } from '../data/chapters'
</script>

<template>
<header class="hero" id="top">
      <div class="hero__inner">
        <svg class="hero__rose" viewBox="0 0 64 64" aria-hidden="true"><use href="#rose"/></svg>
        <h1 class="hero__title" id="storyTitle" tabindex="-1">To Someone Who Stayed in My Heart</h1>
        <p class="hero__subtitle">A story of a beautiful encounter, an unexpected friendship, and feelings that remained.</p>
        <div class="ornament" aria-hidden="true"><span></span><svg viewBox="0 0 24 24"><use href="#i-heart"/></svg><span></span></div>

        <nav class="chapters" aria-label="Chapters of this letter">
          <p class="chapters__label">Inside this letter</p>
          <ol class="chapters__list">
            <li v-for="chapter in chapters" :key="chapter.id"><RouterLink :to="'/read/' + chapter.id">{{ chapter.title }}</RouterLink></li>
          </ol>
        </nav>

        <RouterLink class="scroll-cue" to="/read/letter">
          <span>Begin reading</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </RouterLink>
      </div>
    </header>
</template>
