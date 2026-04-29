import { motion } from 'framer-motion'
import type { Character } from '../data/characters'

export function BuddyAvatar({ character, speaking }: { character: Character; speaking?: boolean }) {
  return (
    <motion.div
      className="buddy-avatar"
      initial={{ y: 30, scale: 0.92, opacity: 0 }}
      animate={{ y: speaking ? [-4, 4, -4] : [0, -8, 0], scale: 1, opacity: 1 }}
      transition={{ duration: speaking ? 0.8 : 3.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="buddy-halo" />
      <div className="buddy-face" aria-label={character.name}>
        <span>{character.emoji}</span>
      </div>
      <div className="buddy-shadow" />
    </motion.div>
  )
}
