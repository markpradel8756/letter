<script setup>
const petals = Array.from({ length: 14 }, () => ({
  '--x': Math.random() * 96 + 'vw', '--size': 10 + Math.random() * 8 + 'px',
  '--duration': 14 + Math.random() * 12 + 's', '--delay': -Math.random() * 26 + 's',
  '--drift': Math.random() * 120 - 60 + 'px'
}))
</script>
<template>
  <div class="petals" aria-hidden="true">
    <span v-for="(style, i) in petals" :key="i" class="petal" :class="{ 'petal--heart': i % 5 === 0 }" :style="style" />
  </div>
</template>
