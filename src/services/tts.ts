import type { Character } from '../data/characters'

function selectBestVoice(gender: Character['voice']['gender']) {
  const voices = window.speechSynthesis?.getVoices?.() ?? []
  if (gender === 'female') {
    return voices.find((voice) => /female|samantha|zira|google uk english female/i.test(voice.name)) ?? voices[0]
  }

  if (gender === 'male') {
    return voices.find((voice) => /male|daniel|david|google uk english male/i.test(voice.name)) ?? voices[0]
  }

  return voices.find((voice) => /english|india|uk|us/i.test(`${voice.name} ${voice.lang}`)) ?? voices[0]
}

export function speakWithWebSpeech(text: string, character: Character) {
  return new Promise<void>((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve()
      return
    }

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.pitch = character.voice.pitch
    utterance.rate = character.voice.rate
    utterance.volume = 1
    utterance.voice = selectBestVoice(character.voice.gender) ?? null
    utterance.onend = () => resolve()
    utterance.onerror = () => resolve()
    window.speechSynthesis.speak(utterance)
  })
}

export async function speakText(text: string, character: Character, premiumMoment = false) {
  const endpoint = import.meta.env.VITE_TTS_ENDPOINT

  if (premiumMoment && endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, characterId: character.id }),
        signal: AbortSignal.timeout(5000)
      })

      if (response.ok) {
        const audio = await response.arrayBuffer()
        const blob = new Blob([audio], { type: 'audio/mpeg' })
        const url = URL.createObjectURL(blob)
        const player = new Audio(url)
        await player.play()
        URL.revokeObjectURL(url)
        return
      }
    } catch (error) {
      console.info('Premium TTS unavailable, falling back to Web Speech.', error)
    }
  }

  await speakWithWebSpeech(text, character)
}
