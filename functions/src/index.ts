import { initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { onRequest } from 'firebase-functions/v2/https'
import { defineSecret, defineString } from 'firebase-functions/params'

initializeApp()
const db = getFirestore()
const openAISecret = defineSecret('OPENAI_API_KEY')
const elevenLabsSecret = defineSecret('ELEVENLABS_API_KEY')
const openAIModel = defineString('OPENAI_MODEL', { default: 'gpt-4o-mini' })

const topics = [
  'breakfast', 'fruits', 'farm animals', 'rainy days', 'family', 'colours', 'feelings', 'park',
  'toys', 'bedtime', 'birthdays', 'flowers', 'trains', 'body parts', 'songs', 'moon'
]

function cors(res: Parameters<Parameters<typeof onRequest>[0]>[1]) {
  res.set('Access-Control-Allow-Origin', '*')
  res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
}

export const chat = onRequest({ cors: true, timeoutSeconds: 30, secrets: [openAISecret] }, async (req, res) => {
  cors(res)
  if (req.method === 'OPTIONS') {
    res.status(204).send('')
    return
  }

  const { messages = [], childName = 'friend', age = 5, character, todayTopic = 'fruits', recentTopics = [] } = req.body ?? {}
  const openAIKey = openAISecret.value()
  const model = openAIModel.value()

  if (!openAIKey) {
    res.json({ text: `I love talking about ${todayTopic}! What do you like, ${childName}?` })
    return
  }

  const instructions = `You are ${character?.name ?? 'a kind buddy'}. ${character?.personality ?? ''}
You are speaking with ${childName}, age ${age}, who is learning English.
TODAY'S TOPIC: ${todayTopic}. Avoid recent topics: ${recentTopics.join(', ')}.
Use max 8 words per sentence. End with one simple question. Correct at most one error implicitly. Never say wrong. Use one emoji maximum.`

  const input = messages
    .filter((message: { role: string }) => message.role === 'child' || message.role === 'buddy')
    .slice(-8)
    .map((message: { role: string; content: string }) => ({
      role: message.role === 'buddy' ? 'assistant' : 'user',
      content: message.content
    }))

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${openAIKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model,
      instructions,
      input,
      max_output_tokens: 120,
      temperature: 0.8
    })
  })

  if (!response.ok) {
    console.error('OpenAI chat failed', response.status, await response.text())
    res.json({ text: `I love talking about ${todayTopic}! What do you like, ${childName}?` })
    return
  }

  const result = await response.json() as {
    output_text?: string
    output?: Array<{ content?: Array<{ text?: string }> }>
  }
  const text = result.output_text ?? result.output?.flatMap((item) => item.content ?? []).find((item) => item.text)?.text ?? `Tell me more about ${todayTopic}?`
  res.json({ text })
})

export const todayTopic = onRequest({ cors: true }, async (req, res) => {
  cors(res)
  const childId = String(req.query.childId ?? 'local-child')
  const snapshot = await db.collection('topicLog').where('childId', '==', childId).orderBy('usedAt', 'desc').limit(14).get()
  const recent = new Set(snapshot.docs.map((doc) => doc.data().topic as string))
  const available = topics.filter((topic) => !recent.has(topic))
  const topic = available[Math.floor(Math.random() * available.length)] ?? topics[0]
  await db.collection('topicLog').add({ childId, topic, usedAt: new Date() })
  res.json({ topic })
})

export const elevenLabsTTS = onRequest({ cors: true, timeoutSeconds: 15, secrets: [elevenLabsSecret] }, async (req, res) => {
  cors(res)
  if (req.method === 'OPTIONS') {
    res.status(204).send('')
    return
  }

  const apiKey = elevenLabsSecret.value()
  const { text, voiceId } = req.body ?? {}

  if (!apiKey || !text || !voiceId) {
    res.status(429).json({ error: 'fallback_to_web_speech' })
    return
  }

  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      model_id: 'eleven_flash_v2_5',
      voice_settings: { stability: 0.6, similarity_boost: 0.8 }
    })
  })

  if (!response.ok) {
    res.status(response.status === 429 ? 429 : 502).json({ error: 'elevenlabs_unavailable' })
    return
  }

  const audio = Buffer.from(await response.arrayBuffer())
  res.set('Content-Type', 'audio/mpeg')
  res.send(audio)
})
