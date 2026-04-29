import { motion } from 'framer-motion'
import { themes, type ThemeId } from '../data/themes'

export function BackgroundScene({ themeId }: { themeId: ThemeId }) {
  const theme = themes.find((item) => item.id === themeId) ?? themes[0]
  return (
    <motion.div
      key={theme.id}
      className="background-scene"
      data-bg={theme.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      aria-hidden="true"
    >
      <div className="sky-orb orb-one" />
      <div className="sky-orb orb-two" />
      <div className="particle-field">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={`${theme.id}-${index}`} style={{ '--i': index } as React.CSSProperties} />
        ))}
      </div>
      <div className="horizon-glow" />
    </motion.div>
  )
}
