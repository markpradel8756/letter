<script setup>
import { ref } from 'vue'
defineProps({ memory: { type: Object, required: true } })
const flipped = ref(false)
</script>

<template>
  <button type="button" class="memory-card" :class="{ 'is-flipped': flipped }"
    :aria-pressed="flipped" :aria-label="flipped ? memory.title + '. ' + memory.message : memory.title"
    @click="flipped = !flipped">
    <span class="memory-card__inner">
      <span class="memory-card__face memory-card__front">
        <svg class="memory-card__icon" viewBox="0 0 24 24" aria-hidden="true"><use :href="'#' + memory.icon" /></svg>
        <span class="memory-card__title">{{ memory.title }}</span>
      </span>
      <span class="memory-card__face memory-card__back">{{ memory.message }}</span>
    </span>
  </button>
</template>
