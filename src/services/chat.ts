import { getCharacter, type Character } from '../data/characters'
import { pickDailyTopic } from '../data/topics'

export type ChatMessage = {
  id: string
  role: 'child' | 'buddy' | 'system'
  content: string
  createdAt: number
}

const fallbackReplies = [
  'That sounds fun! Tell me one more thing?',
  'I love how you said that! What happened next?',
  'Wow, you are speaking so clearly! Can you describe it?',
  'That is a bright idea! What colour was it?',
  'You made me smile! Shall we say one new word?'
]

function buildLocalReply(text: string, character: Character, topic: string) {
  const clean = text.trim().toLowerCase()
  const reply = fallbackReplies[Math.abs(clean.length + character.id.length) % fallbackReplies.length]

  if (clean.includes('goed')) {
    return `You went there! ${reply}`
  }

  if (clean.split(/\s+/).length <= 2 && clean.length > 0) {
    return `${character.name} hears you. ${reply}`
  }

  return `${reply} Today's topic is ${topic}.`
}

export async function getBuddyReply(options: {
  text: string
  childName: string
  childAge: number
  characterId: string
  topicLog: string[]
  messages: ChatMessage[]
}) {
  const character = getCharacter(options.characterId)
  const todayTopic = pickDailyTopic(options.topicLog)
  const endpoint = import.meta.env.VITE_CHAT_ENDPOINT

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: options.messages.slice(-8).map(({ role, content }) => ({ role, content })),
          childName: options.childName,
          age: options.childAge,
          character,
          todayTopic,
          recentTopics: options.topicLog.slice(0, 7)
        }),
        signal: AbortSignal.timeout(7000)
      })

      if (response.ok) {
        const data = (await response.json()) as { text?: string }
        if (data.text) return { text: data.text, topic: todayTopic, source: 'cloud' as const }
      }
    } catch (error) {
      console.info('Cloud chat unavailable, using local buddy engine.', error)
    }
  }

  return { text: buildLocalReply(options.text, character, todayTopic), topic: todayTopic, source: 'local' as const }
}
