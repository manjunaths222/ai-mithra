export const topicBank = [
  'breakfast', 'fruits', 'vegetables', 'sweets', 'drinks', 'cooking',
  'farm animals', 'jungle animals', 'ocean animals', 'insects', 'birds', 'pets',
  'sunny weather', 'rainy days', 'windy days', 'rainbows', 'clouds',
  'mummy', 'daddy', 'siblings', 'grandparents', 'cousins',
  'favourite colours', 'spotting colours', 'mixing colours',
  'happy feelings', 'sad feelings', 'being brave', 'feeling excited', 'feeling tired',
  'home', 'school', 'park', 'market', 'temple', 'hospital',
  'toys', 'games', 'outdoor play', 'best friends',
  'morning routine', 'bedtime', 'bath time', 'getting dressed',
  'birthdays', 'Diwali', 'Christmas', 'Eid', 'New Year',
  'trees', 'flowers', 'rivers', 'mountains', 'sky', 'stars',
  'cars', 'buses', 'trains', 'planes', 'boats', 'cycles',
  'body parts', 'being healthy', 'exercise', 'songs', 'dancing',
  'planets', 'moon', 'rockets', 'astronauts', 'helping others'
]

const dayMs = 1000 * 60 * 60 * 24

export function pickDailyTopic(topicLog: string[], now = new Date()) {
  const dayNumber = Math.floor(now.getTime() / dayMs)
  const recent = new Set(topicLog.slice(0, 14))
  const available = topicBank.filter((topic) => !recent.has(topic))
  const pool = available.length > 0 ? available : topicBank
  return pool[dayNumber % pool.length]
}
