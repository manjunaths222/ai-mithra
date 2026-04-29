export type Badge = {
  id: string
  name: string
  description: string
  earned: boolean
}

export function computeBadges(stars: number, streak: number, words: string[], visitedCharacters: string[], visitedThemes: string[]) {
  const uniqueWords = new Set(words.map((word) => word.toLowerCase()))
  return [
    { id: 'first-star', name: 'First Star', description: 'Complete one chat session.', earned: stars >= 1 },
    { id: 'word-spark', name: 'Word Spark', description: 'Collect 10 English words.', earned: uniqueWords.size >= 10 },
    { id: 'super-talker', name: 'Super Talker', description: 'Keep a 7-day speaking streak.', earned: streak >= 7 },
    { id: 'character-explorer', name: 'Character Explorer', description: 'Chat with 3 different buddies.', earned: new Set(visitedCharacters).size >= 3 },
    { id: 'theme-explorer', name: 'Theme Explorer', description: 'Try all 15 backgrounds.', earned: new Set(visitedThemes).size >= 15 }
  ] satisfies Badge[]
}

export function extractSimpleWords(text: string) {
  return Array.from(
    new Set(
      text
        .toLowerCase()
        .replace(/[^a-z\s]/g, ' ')
        .split(/\s+/)
        .filter((word) => word.length > 3)
        .slice(0, 4)
    )
  )
}
