<template>
  <header class="header">
    <div class="badge">Daily English Speaking Practice</div>

    <h1>SpeakFlow</h1>

    <p>
      Read slowly, breathe naturally and improve your pronunciation through
      timeless inspirational speeches.
    </p>
  </header>
</template>

<style scoped>
.header {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.badge {
  width: fit-content;
  margin: 0 auto;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--accent);
  font-size: 0.8rem;
  letter-spacing: 0.08rem;
  text-transform: uppercase;
}

h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
}

p {
  max-width: 700px;
  margin: 0 auto;
  color: var(--muted);
  line-height: 1.7;
  font-size: 1rem;
}
</style>