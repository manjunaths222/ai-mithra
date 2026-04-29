export type ThemeId =
  | 'ocean'
  | 'space'
  | 'forest'
  | 'castle'
  | 'rainbow'
  | 'beach'
  | 'blossom'
  | 'temple'
  | 'garden'
  | 'circus'
  | 'dino'
  | 'snow'
  | 'candy'
  | 'village'
  | 'zen'

export type Theme = {
  id: ThemeId
  name: string
  emoji: string
  visual: string
  ambient: string
}

export const themes: Theme[] = [
  { id: 'ocean', name: 'Deep Ocean', emoji: '🌊', visual: 'Bubbles, coral, light rays', ambient: 'Gentle waves' },
  { id: 'space', name: 'Outer Space', emoji: '🚀', visual: 'Twinkling stars, planets', ambient: 'Cosmic hum' },
  { id: 'forest', name: 'Enchanted Forest', emoji: '🌲', visual: 'Fireflies, leaf sway', ambient: 'Bird songs' },
  { id: 'castle', name: 'Fairytale Castle', emoji: '🏰', visual: 'Lanterns, banners, clouds', ambient: 'Magical chimes' },
  { id: 'rainbow', name: 'Rainbow Land', emoji: '🌈', visual: 'Colour arcs, puffy clouds', ambient: 'Cheerful wind' },
  { id: 'beach', name: 'Tropical Beach', emoji: '🏝️', visual: 'Waves, palms, sunshine', ambient: 'Ocean shore' },
  { id: 'blossom', name: 'Cherry Blossom', emoji: '🌸', visual: 'Petals, soft breeze', ambient: 'Soft koto music' },
  { id: 'temple', name: 'Himalayan Temple', emoji: '🏔️', visual: 'Mountains, bells, mist', ambient: 'Temple bells' },
  { id: 'garden', name: 'Moonlit Garden', emoji: '🌙', visual: 'Fireflies, moon flowers', ambient: 'Crickets and wind' },
  { id: 'circus', name: 'Circus Fun', emoji: '🎪', visual: 'Balloons, confetti, lights', ambient: 'Playful brass' },
  { id: 'dino', name: 'Dino World', emoji: '🌋', visual: 'Jungle, pterosaurs', ambient: 'Jungle drums' },
  { id: 'snow', name: 'Snowy Village', emoji: '❄️', visual: 'Snow, cosy cottages', ambient: 'Soft snowfall' },
  { id: 'candy', name: 'Candy Kingdom', emoji: '🎠', visual: 'Lollipops, candy clouds', ambient: 'Music box' },
  { id: 'village', name: 'Indian Village', emoji: '🌅', visual: 'Rangoli, marigolds, sunset', ambient: 'Tabla and flute' },
  { id: 'zen', name: 'Zen Garden', emoji: '🌿', visual: 'Bamboo, sand, water', ambient: 'Meditation bells' }
]
