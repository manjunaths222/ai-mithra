import { computeBadges } from '../lib/rewards'
import { useAppStore } from '../store/appStore'

export function RewardsPanel() {
  const { stars, streak, words, visitedCharacters, visitedThemes } = useAppStore()
  const badges = computeBadges(stars, streak, words, visitedCharacters, visitedThemes)
  return (
    <section className="panel-card rewards-panel" aria-labelledby="rewards-heading">
      <div className="panel-heading">
        <p className="eyebrow">Progress garden</p>
        <h2 id="rewards-heading">Stars and badges</h2>
      </div>
      <div className="reward-stats">
        <div><strong>{stars}</strong><span>Stars</span></div>
        <div><strong>{streak}</strong><span>Day streak</span></div>
        <div><strong>{new Set(words).size}</strong><span>Words</span></div>
      </div>
      <div className="badge-grid">
        {badges.map((badge) => (
          <article key={badge.id} className={badge.earned ? 'badge earned' : 'badge'}>
            <span>{badge.earned ? '🏅' : '🔒'}</span>
            <strong>{badge.name}</strong>
            <small>{badge.description}</small>
          </article>
        ))}
      </div>
      <div className="word-cloud" aria-label="Words learned">
        {words.length === 0 ? <span>No words yet. Start a chat!</span> : words.slice(-18).map((word) => <mark key={word}>{word}</mark>)}
      </div>
    </section>
  )
}
