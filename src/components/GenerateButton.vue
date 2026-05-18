<template>
  <button class="generate-button" @click="$emit('generate')">
    Generate Random Speech
  </button>
</template>

<style scoped>
.generate-button {
  width: 100%;
  max-width: 340px;
  margin: 0 auto;
  padding: 1rem 1.2rem;
  border-radius: 18px;
  background: linear-gradient(
    135deg,
    var(--primary),
    var(--primary-light)
  );
  color: white;
  font-size: 1rem;
  font-weight: 700;
  transition: transform 0.2s ease;
  box-shadow: 0 12px 30px rgba(107, 79, 54, 0.18);
}

.generate-button:hover {
  transform: translateY(-2px);
}

.generate-button:active {
  transform: scale(0.98);
}
</style>