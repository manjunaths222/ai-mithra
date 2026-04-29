import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { BackgroundScene } from './components/BackgroundScene'
import { CharacterPicker } from './components/CharacterPicker'
import { ChatStage } from './components/ChatStage'
import { FloatingActions, type Panel } from './components/FloatingActions'
import { ParentDashboard } from './components/ParentDashboard'
import { RewardsPanel } from './components/RewardsPanel'
import { ThemePicker } from './components/ThemePicker'
import { getCharacter } from './data/characters'
import { useInstallPrompt } from './hooks/useInstallPrompt'
import { useAppStore } from './store/appStore'
import './styles/app.css'

function panelContent(panel: Panel) {
  if (panel === 'characters') return <CharacterPicker />
  if (panel === 'themes') return <ThemePicker />
  if (panel === 'rewards') return <RewardsPanel />
  return <ParentDashboard />
}

export default function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const { child, characterId, themeId, stars, streak } = useAppStore()
  const character = getCharacter(characterId)
  const { canInstall, installed, install } = useInstallPrompt()

  return (
    <main className="app-shell" data-bg={themeId}>
      <BackgroundScene themeId={themeId} />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="TinyTalk home">
          <span>✨</span>
          <strong>TinyTalk</strong>
        </a>
        <div className="profile-pill">
          <span>{character.emoji}</span>
          <div>
            <strong>{child.name}</strong>
            <small>{stars} stars · {streak} streak</small>
          </div>
        </div>
        {canInstall && !installed && (
          <button type="button" className="install-button" onClick={install}>Install app</button>
        )}
      </header>
      <ChatStage />
      <aside className="home-card" aria-label="Current buddy">
        <p className="eyebrow">Current buddy</p>
        <h2>{character.name}</h2>
        <p>{character.personality}</p>
      </aside>
      <FloatingActions onOpen={setPanel} />
      <AnimatePresence>
        {panel && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="modal-sheet"
              initial={{ y: 40, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            >
              <button type="button" className="close-button" onClick={() => setPanel(null)} aria-label="Close panel">×</button>
              {panelContent(panel)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
