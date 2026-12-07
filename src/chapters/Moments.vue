<script setup>
import memories from '../data/memories.json'
import MemoryCard from '../components/MemoryCard.vue'
</script>

<template>
<section class="section section--moments" id="moments" aria-labelledby="momentsTitle">
      <div class="section__head reveal">
        <p class="kicker">Our little world</p>
        <h2 class="section__title" id="momentsTitle">Little Moments, Meaningful Memories</h2>
        <p class="section__lead section__lead--hand">Sometimes, it's not the grandest moments that become the most unforgettable. Sometimes, it's the ordinary conversations, random jokes, shared songs, and little things that slowly become memories worth keeping.</p>
        <p class="section__hint">Tap a card to turn it over.</p>
      </div>

      <ul class="memory-grid" role="list">
        <li v-for="memory in memories" :key="memory.icon" class="reveal">
          <MemoryCard :memory="memory" />
        </li>
      </ul>
    </section>
</template>
