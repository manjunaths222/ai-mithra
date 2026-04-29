import confetti from 'canvas-confetti'
import { motion } from 'framer-motion'
import { Mic, MicOff, Sparkles } from 'lucide-react'
import { FormEvent, useMemo, useState } from 'react'
import { getCharacter } from '../data/characters'
import { pickDailyTopic } from '../data/topics'
import { extractSimpleWords } from '../lib/rewards'
import { uid } from '../lib/utils'
import { getBuddyReply } from '../services/chat'
import { speakText } from '../services/tts'
import { useAppStore } from '../store/appStore'
import { BuddyAvatar } from './BuddyAvatar'
import { useVoiceInput } from '../hooks/useVoiceInput'

export function ChatStage() {
  const {
    child,
    characterId,
    topicLog,
    messages,
    addMessage,
    addWords,
    completeSession,
    resetChat
  } = useAppStore()
  const character = getCharacter(characterId)
  const topic = useMemo(() => pickDailyTopic(topicLog), [topicLog])
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [sessionTopic, setSessionTopic] = useState(topic)
  const [exchangeCount, setExchangeCount] = useState(0)
  const [status, setStatus] = useState('Tap the glowing mic and say hello.')
  const [typedSpeech, setTypedSpeech] = useState('')

  const speakBuddy = async (text: string, premium = false) => {
    setIsSpeaking(true)
    setStatus(`${character.name} is speaking...`)
    await speakText(text, character, premium)
    setIsSpeaking(false)
    setStatus('Your turn. Tap the mic and speak!')
  }

  const finishSession = async () => {
    completeSession(sessionTopic)
    confetti({ particleCount: 120, spread: 76, origin: { y: 0.72 } })
    await speakBuddy(`Amazing talking today! You earned a star.`, true)
    setStatus('Session complete. You earned a star!')
  }

  const handleChildSpeech = async (text: string, confidence: number) => {
    const childMessage = { id: uid('child'), role: 'child' as const, content: text, createdAt: Date.now() }
    addMessage(childMessage)
    addWords(extractSimpleWords(text))
    setStatus(`I heard: "${text}" (${Math.round(confidence * 100)}%)`)
    const reply = await getBuddyReply({
      text,
      childName: child.name,
      childAge: child.age,
      characterId,
      topicLog,
      messages: [...messages, childMessage]
    })
    setSessionTopic(reply.topic)
    const buddyMessage = { id: uid('buddy'), role: 'buddy' as const, content: reply.text, createdAt: Date.now() }
    addMessage(buddyMessage)
    addWords(extractSimpleWords(reply.text))
    setExchangeCount((count) => count + 1)
    await speakBuddy(reply.text)
    if (exchangeCount >= 4) {
      await finishSession()
    }
  }

  const { start, isListening, isSupported, confidence, lastError } = useVoiceInput({
    onResult: handleChildSpeech,
    onSilence: () => {
      const nudge = "I'm listening! Try saying something."
      addMessage({ id: uid('buddy'), role: 'buddy', content: nudge, createdAt: Date.now() })
      void speakBuddy(nudge)
    },
    silenceTimeout: 4000,
    minConfidence: 0.45
  })

  const startSession = async () => {
    if (messages.length === 0) {
      const greeting = character.greeting
        ? `${character.greeting} Hello ${child.name}! Ready to talk about ${sessionTopic}?`
        : `Hey ${child.name}! I am ${character.name}. Ready to talk about ${sessionTopic}?`
      addMessage({ id: uid('buddy'), role: 'buddy', content: greeting, createdAt: Date.now() })
      await speakBuddy(greeting, true)
    }
    start()
  }

  const submitTypedSpeech = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = typedSpeech.trim()
    if (!text) return
    setTypedSpeech('')
    void handleChildSpeech(text, 1)
  }

  return (
    <section className="chat-stage" aria-label="Voice chat">
      <div className="chat-copy">
        <p className="eyebrow">Today&apos;s topic</p>
        <h1>{sessionTopic}</h1>
        <p>{status}</p>
      </div>
      <BuddyAvatar character={character} speaking={isSpeaking} />
      <div className="speech-stack" aria-live="polite">
        {messages.slice(-3).map((message) => (
          <motion.article
            key={message.id}
            className={message.role === 'child' ? 'speech-bubble child' : 'speech-bubble buddy'}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <strong>{message.role === 'child' ? child.name : character.name}</strong>
            <span>{message.content}</span>
          </motion.article>
        ))}
      </div>
      <div className="mic-console">
        <button
          type="button"
          className={isListening ? 'mic-button listening' : 'mic-button'}
          onClick={startSession}
          disabled={isSpeaking}
          aria-label="Start speaking"
        >
          {isListening ? <Mic /> : isSupported ? <Mic /> : <MicOff />}
        </button>
        <div className="confidence-meter" aria-label={`Voice confidence ${Math.round(confidence * 100)} percent`}>
          <span style={{ width: `${Math.max(12, confidence * 100)}%` }} />
        </div>
        <button type="button" className="secondary-action compact" onClick={resetChat}>
          <Sparkles size={18} /> New chat
        </button>
      </div>
      <form className="typed-fallback" onSubmit={submitTypedSpeech}>
        <label htmlFor="typed-speech">Voice fallback</label>
        <input
          id="typed-speech"
          value={typedSpeech}
          onChange={(event) => setTypedSpeech(event.target.value)}
          placeholder="Type what the child said..."
        />
        <button type="submit">Send</button>
      </form>
      {(!isSupported || lastError) && (
        <p className="hint voice-hint">
          {lastError ?? 'Speech recognition is not available here. Chrome or Safari on mobile works best.'}
        </p>
      )}
    </section>
  )
}
