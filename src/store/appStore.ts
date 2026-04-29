import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { characters } from '../data/characters'
import type { ThemeId } from '../data/themes'
import type { ChatMessage } from '../services/chat'

type ChildProfile = {
  name: string
  age: number
}

type AppState = {
  child: ChildProfile
  characterId: string
  themeId: ThemeId
  divineEnabled: boolean
  stars: number
  streak: number
  words: string[]
  topicLog: string[]
  visitedCharacters: string[]
  visitedThemes: string[]
  messages: ChatMessage[]
  parentSignedIn: boolean
  setChild: (child: ChildProfile) => void
  setCharacter: (characterId: string) => void
  setTheme: (themeId: ThemeId) => void
  setDivineEnabled: (enabled: boolean) => void
  setParentSignedIn: (signedIn: boolean) => void
  addMessage: (message: ChatMessage) => void
  addWords: (words: string[]) => void
  completeSession: (topic: string) => void
  resetChat: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      child: { name: 'Arjun', age: 5 },
      characterId: characters[0].id,
      themeId: 'ocean',
      divineEnabled: false,
      stars: 0,
      streak: 0,
      words: [],
      topicLog: [],
      visitedCharacters: [characters[0].id],
      visitedThemes: ['ocean'],
      messages: [],
      parentSignedIn: false,
      setChild: (child) => set({ child }),
      setCharacter: (characterId) =>
        set((state) => ({
          characterId,
          visitedCharacters: Array.from(new Set([...state.visitedCharacters, characterId]))
        })),
      setTheme: (themeId) =>
        set((state) => ({
          themeId,
          visitedThemes: Array.from(new Set([...state.visitedThemes, themeId]))
        })),
      setDivineEnabled: (divineEnabled) => set({ divineEnabled }),
      setParentSignedIn: (parentSignedIn) => set({ parentSignedIn }),
      addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
      addWords: (newWords) =>
        set((state) => ({
          words: Array.from(new Set([...state.words, ...newWords])).slice(-80)
        })),
      completeSession: (topic) =>
        set((state) => ({
          stars: state.stars + 1,
          streak: state.streak + 1,
          topicLog: Array.from(new Set([topic, ...state.topicLog])).slice(0, 14)
        })),
      resetChat: () => set({ messages: [] })
    }),
    { name: 'tinytalk-ai-mithra' }
  )
)
