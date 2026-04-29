export type Panel = 'characters' | 'themes' | 'dashboard' | 'rewards'

export function FloatingActions({ onOpen }: { onOpen: (panel: Panel) => void }) {
  return (
    <div className="floating-actions" aria-label="Quick actions">
      <button type="button" onClick={() => onOpen('characters')} aria-label="Pick character">🎭</button>
      <button type="button" onClick={() => onOpen('themes')} aria-label="Pick background">🎨</button>
      <button type="button" onClick={() => onOpen('rewards')} aria-label="Rewards">⭐</button>
      <button type="button" onClick={() => onOpen('dashboard')} aria-label="Parent dashboard">👪</button>
    </div>
  )
}
