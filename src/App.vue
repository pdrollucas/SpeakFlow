<script setup>
import AppHeader from './components/AppHeader.vue'
import QuoteCard from './components/QuoteCard.vue'
import GenerateButton from './components/GenerateButton.vue'
import AutoScroller from './components/AutoScroller.vue'
import { useRandomSpeech } from './composables/useRandomSpeech'

const {
  currentSpeech,
  generateRandomSpeech
} = useRandomSpeech()
</script>

<template>
  <main class="app-container">
    <AppHeader />

    <section class="content-wrapper">
      <GenerateButton @generate="generateRandomSpeech" />

      <AutoScroller :speech="currentSpeech">
        <QuoteCard :speech="currentSpeech" />
      </AutoScroller>
    </section>
  </main>
</template>

<style scoped>
.app-container {
  width: 100%;
  min-height: 100vh;
  padding: 2rem 1rem 3rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.content-wrapper {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

@media (max-width: 768px) {
  .app-container {
    padding: 1rem 0.8rem 2rem;
  }
}
</style>