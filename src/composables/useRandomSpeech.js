import { ref } from 'vue'
import { speeches } from '../data/speeches'

const getRandomIndex = (max) => {
  return Math.floor(Math.random() * max)
}

export function useRandomSpeech() {
  const currentSpeech = ref(speeches[getRandomIndex(speeches.length)])

  const generateRandomSpeech = () => {
    let nextSpeech = currentSpeech.value

    while (nextSpeech.id === currentSpeech.value.id) {
      nextSpeech = speeches[getRandomIndex(speeches.length)]
    }

    currentSpeech.value = nextSpeech
  }

  return {
    currentSpeech,
    generateRandomSpeech
  }
}