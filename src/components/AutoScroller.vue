<script setup>
import { onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue'

const props = defineProps({
  speech: {
    type: Object,
    required: true
  }
})

const scrollContainer = ref(null)
let interval = null

const startAutoScroll = async () => {
  await nextTick()

  const container = scrollContainer.value

  if (!container) return

  container.scrollTop = 0

  clearInterval(interval)

  interval = setInterval(() => {
    container.scrollTop += 0.4

    const reachedBottom =
      container.scrollTop + container.clientHeight >= container.scrollHeight

    if (reachedBottom) {
      clearInterval(interval)
    }
  }, 30)
}

watch(() => props.speech, startAutoScroll)

onMounted(startAutoScroll)

onBeforeUnmount(() => {
  clearInterval(interval)
})
</script>

<template>
  <div ref="scrollContainer" class="scroll-container">
    <slot />
  </div>
</template>

<style scoped>
.scroll-container {
  height: 55vh;
  overflow-y: auto;
  scroll-behavior: smooth;
  padding-right: 0.5rem;
}

.scroll-container::-webkit-scrollbar {
  width: 4px;
}

.scroll-container::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 999px;
}

@media (max-width: 768px) {
  .scroll-container {
    height: 60vh;
  }
}
</style>