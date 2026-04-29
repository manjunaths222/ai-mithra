import { useCallback, useEffect, useRef, useState } from 'react'

type SpeechRecognitionLike = {
  continuous: boolean
  interimResults: boolean
  lang: string
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  onend: (() => void) | null
  onerror: ((event: { error?: string }) => void) | null
}

type SpeechRecognitionEventLike = {
  results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>>
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike

type WindowWithSpeech = Window & {
  SpeechRecognition?: SpeechRecognitionConstructor
  webkitSpeechRecognition?: SpeechRecognitionConstructor
}

export function useVoiceInput(options: {
  onResult: (text: string, confidence: number) => void
  onSilence?: () => void
  silenceTimeout?: number
  minConfidence?: number
}) {
  const [isListening, setIsListening] = useState(false)
  const [confidence, setConfidence] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [isSupported, setIsSupported] = useState(true)
  const [lastError, setLastError] = useState<string | null>(null)
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const silenceRef = useRef<number | undefined>(undefined)

  const clearSilenceTimer = useCallback(() => {
    if (silenceRef.current) {
      window.clearTimeout(silenceRef.current)
    }
  }, [])

  const start = useCallback(() => {
    const SpeechRecognition = (window as WindowWithSpeech).SpeechRecognition ?? (window as WindowWithSpeech).webkitSpeechRecognition
    if (!SpeechRecognition) {
      setIsSupported(false)
      setLastError('Speech recognition is not supported in this browser.')
      return
    }

    clearSilenceTimer()
    setLastError(null)
    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-IN'
    recognition.onresult = (event) => {
      const result = event.results[0]?.[0]
      const text = result?.transcript?.trim() ?? ''
      const score = result?.confidence ?? 0.9
      setTranscript(text)
      setConfidence(score)
      if (text && score >= (options.minConfidence ?? 0.5)) {
        options.onResult(text, score)
      }
    }
    recognition.onerror = (event) => {
      const error = event.error ?? 'unknown'
      setLastError(
        error === 'not-allowed'
          ? 'Microphone permission was blocked. Allow microphone access and try again.'
          : `Voice input stopped: ${error}.`
      )
      setIsListening(false)
      clearSilenceTimer()
    }
    recognition.onend = () => {
      setIsListening(false)
      clearSilenceTimer()
    }
    recognitionRef.current = recognition
    try {
      recognition.start()
      setIsListening(true)
    } catch (error) {
      setLastError(error instanceof Error ? error.message : 'Voice input could not start.')
      setIsListening(false)
      return
    }
    silenceRef.current = window.setTimeout(() => {
      options.onSilence?.()
      recognition.stop()
      setIsListening(false)
    }, options.silenceTimeout ?? 4000)
  }, [clearSilenceTimer, options])

  const stop = useCallback(() => {
    recognitionRef.current?.stop()
    clearSilenceTimer()
    setIsListening(false)
  }, [clearSilenceTimer])

  useEffect(() => () => {
    recognitionRef.current?.abort()
    clearSilenceTimer()
  }, [clearSilenceTimer])

  return { start, stop, isListening, confidence, transcript, isSupported, lastError }
}
