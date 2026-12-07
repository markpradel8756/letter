<script setup>
const stars = Array.from({ length: 54 }, () => ({
  left: Math.random() * 100 + '%', top: Math.random() * 100 + '%',
  '--s': 1 + Math.random() * 2 + 'px', '--t': 3 + Math.random() * 3 + 's', '--d': -Math.random() * 6 + 's'
}))
</script>
<template>
  <div class="dream__sky" aria-hidden="true">
    <span v-for="(style, i) in stars" :key="i" class="star" :style="style" />
  </div>
</template>
