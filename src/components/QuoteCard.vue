<script setup>
defineProps({
  speech: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="quote-card">
    <div class="top-section">
      <span class="category">{{ speech.category }}</span>

      <h2>{{ speech.title }}</h2>

      <div class="meta">
        <span>{{ speech.author }}</span>
        <span>•</span>
        <span>{{ speech.reference }}</span>
      </div>
    </div>

    <div class="speech-content">
      <p
        v-for="(paragraph, index) in speech.text"
        :key="index"
      >
        {{ paragraph }}
      </p>
    </div>
  </article>
</template>

<style scoped>
.quote-card {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 1.5rem;
  border-radius: 28px;
  background: var(--surface);
  border: 1px solid var(--border);
  backdrop-filter: blur(12px);
}

.top-section {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.category {
  width: fit-content;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  background: rgba(179, 139, 89, 0.18);
  color: #8b6b4a;
  font-size: 0.8rem;
  font-weight: 700;
}

h2 {
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  line-height: 1.2;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  color: var(--muted);
  font-size: 0.95rem;
}

.speech-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.speech-content p {
  /* color: #8b6b4a; */
  line-height: 2.1;
  font-size: clamp(1rem, 2vw, 1.15rem);
}
</style>