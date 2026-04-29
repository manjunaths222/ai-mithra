export type CharacterCategory = 'animals' | 'stories' | 'divine'

export type Character = {
  id: string
  name: string
  emoji: string
  category: CharacterCategory
  personality: string
  greeting?: string
  values?: string
  voice: {
    pitch: number
    rate: number
    gender: 'any' | 'female' | 'male'
  }
}

const animalData = [
  ['benny-bear', 'Benny Bear', '🐻', 'Warm, cosy, loves food and hugs'],
  ['leo-lion', 'Leo Lion', '🦁', 'Brave, adventurous, roars softly'],
  ['ruby-rabbit', 'Ruby Rabbit', '🐰', 'Bouncy, curious, asks lots of questions'],
  ['timmy-turtle', 'Timmy Turtle', '🐢', 'Calm, wise, tells short stories'],
  ['una-unicorn', 'Una Unicorn', '🦄', 'Magical, sparkly, loves rainbows'],
  ['percy-peacock', 'Percy Peacock', '🦚', 'Colourful, proud, loves compliments'],
  ['anty-ant', 'Anty Ant', '🐜', 'Tiny but mighty, loves teamwork'],
  ['bella-bee', 'Bella Bee', '🐝', 'Busy, sweet, loves flowers and honey'],
  ['flutter-butterfly', 'Flutter Butterfly', '🦋', 'Gentle, dreamy, loves all colours'],
  ['ellie-elephant', 'Ellie Elephant', '🐘', 'Big-hearted, never forgets names'],
  ['finn-frog', 'Finn Frog', '🐸', 'Jumpy, funny, makes silly sounds'],
  ['panda-po', 'Panda Po', '🐼', 'Chill, loves bamboo snacks and naps'],
  ['foxy-fox', 'Foxy Fox', '🦊', 'Clever, playful, loves riddles'],
  ['pip-penguin', 'Pip Penguin', '🐧', 'Cheerful, loves cold weather and hugs'],
  ['delphi-dolphin', 'Delphi Dolphin', '🐬', 'Playful, loves splashing in the ocean'],
  ['flammy-flamingo', 'Flammy Flamingo', '🦩', 'Elegant, loves pink and balancing games'],
  ['ollie-octopus', 'Ollie Octopus', '🐙', 'Eight-armed helper, loves the sea'],
  ['rio-parrot', 'Rio Parrot', '🦜', 'Loves language and repeats new words'],
  ['chester-chipmunk', 'Chester Chipmunk', '🐿️', 'Fast-talker, loves acorns'],
  ['gigi-giraffe', 'Gigi Giraffe', '🦒', 'Tall, sees far, loves leaves'],
  ['crocky-croc', 'Crocky Croc', '🐊', 'Big smile, loves rivers and mud'],
  ['polar-bear', 'Polar Bear', '🐻‍❄️', 'Arctic adventurer, loves snow days'],
  ['rocky-raccoon', 'Rocky Raccoon', '🦝', 'Mischievous, always curious'],
  ['mothy-moth', 'Mothy Moth', '🦋', 'Night explorer, loves moonlight'],
  ['tara-tiger', 'Tara Tiger', '🐯', 'Stripy, fast, loves jungle runs']
] as const

const storyData = [
  ['snow-princess', 'Snow Princess', '❄️', 'Kind, loves animals and singing'],
  ['twinkle-fairy', 'Twinkle Fairy', '🧚', 'Tiny, magical, quick and witty'],
  ['webby-hero', 'Webby Hero', '🕷️', 'Brave, swings to help others'],
  ['night-knight', 'Night Knight', '🦇', 'Serious but kind, loves puzzles'],
  ['cinder-girl', 'Cinder Girl', '👸', 'Hopeful, kind, loves dancing'],
  ['marina-mermaid', 'Marina Mermaid', '🧜', 'Curious about land, loves singing'],
  ['wizard-wand', 'Wizard Wand', '🧙', 'Gives fun riddles and magic spells'],
  ['honey-bear', 'Honey Bear', '🐻', 'Loves honey, gentle and kind'],
  ['ocean-explorer', 'Ocean Explorer', '🌊', 'Brave sailor, loves the sea'],
  ['young-king', 'Young King', '🦁', 'Growing, learning to be brave'],
  ['sky-boy', 'Sky Boy', '👦', 'Never grows up, loves flying'],
  ['wish-genie', 'Wish Genie', '🧞', 'Funny, grants one English wish'],
  ['dino-drake', 'Dino Drake', '🐲', 'Friendly dragon, clumsy and lovable'],
  ['robo-beep', 'Robo Beep', '🤖', 'Beeps turned to words, cute and curious'],
  ['forest-archer', 'Forest Archer', '🧝', 'Sharp eyes, loves forests and stars'],
  ['captain-brave', 'Captain Brave', '🦸', 'Honest, stands up for kindness'],
  ['friendly-count', 'Friendly Count', '🧛', 'Clumsy, not scary, loves counting'],
  ['moon-witch', 'Moon Witch', '🌙', 'Casts kindness spells, loves stars'],
  ['giant-friend', 'Giant Friend', '🏔️', 'Big voice, gentle heart'],
  ['little-knight', 'Little Knight', '🗡️', 'Tiny armour, loves being brave']
] as const

const divineData = [
  ['hanuman-ji', 'Hanuman Ji', '🐒', 'Strength, devotion, loyalty', 'Jai Shri Ram!'],
  ['ganesha', 'Ganesha', '🐘', 'Wisdom, new beginnings, removing obstacles', 'Om Gan Ganpataye!'],
  ['saraswati-devi', 'Saraswati Devi', '🌸', 'Knowledge, learning, music', 'Jai Saraswati Mata!'],
  ['goddess-durga', 'Goddess Durga', '🌺', 'Courage, protection, strength', 'Jai Mata Di!'],
  ['lord-krishna', 'Lord Krishna', '🎵', 'Joy, music, love, mischief', 'Jai Shri Krishna!'],
  ['lord-rama', 'Lord Rama', '🏹', 'Goodness, truth, honour', 'Jai Shri Ram!'],
  ['lord-shiva', 'Lord Shiva', '🕉️', 'Peace, meditation, nature', 'Om Namah Shivaya!'],
  ['lord-vishnu', 'Lord Vishnu', '🪷', 'Kindness, balance, care', 'Om Namo Narayanaya!'],
  ['goddess-lakshmi', 'Goddess Lakshmi', '🌟', 'Abundance, gratitude, beauty', 'Jai Lakshmi Mata!'],
  ['goddess-parvati', 'Goddess Parvati', '🌙', 'Love, family, nurturing', 'Jai Parvati Mata!'],
  ['lord-kartikeya', 'Lord Kartikeya', '🦅', 'Bravery, youth, energy', 'Jai Murugan!'],
  ['varuna-dev', 'Varuna Dev', '🌊', 'Ocean, nature, seasons', 'Namaste! The ocean speaks!']
] as const

export const characters: Character[] = [
  ...animalData.map(([id, name, emoji, personality]) => ({
    id,
    name,
    emoji,
    personality,
    category: 'animals' as const,
    voice: { pitch: 1.25, rate: 0.86, gender: 'any' as const }
  })),
  ...storyData.map(([id, name, emoji, personality]) => ({
    id,
    name,
    emoji,
    personality,
    category: 'stories' as const,
    voice: { pitch: 1.18, rate: 0.88, gender: 'any' as const }
  })),
  ...divineData.map(([id, name, emoji, values, greeting]) => ({
    id,
    name,
    emoji,
    personality: `Respectful, warm, wise, and playful. Shares ${values.toLowerCase()} through simple English.`,
    values,
    greeting,
    category: 'divine' as const,
    voice: { pitch: 0.95, rate: 0.82, gender: 'any' as const }
  }))
]

export const categoryLabels: Record<CharacterCategory, string> = {
  animals: 'Animals',
  stories: 'Story Heroes',
  divine: 'Divine'
}

export function getCharacter(id: string) {
  return characters.find((character) => character.id === id) ?? characters[0]
}
