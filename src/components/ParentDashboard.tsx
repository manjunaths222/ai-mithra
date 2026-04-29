import { hasFirebaseConfig, signInParentWithGoogle, signOutParent } from '../lib/firebase'
import { useAppStore } from '../store/appStore'

export function ParentDashboard() {
  const {
    child,
    setChild,
    divineEnabled,
    setDivineEnabled,
    parentSignedIn,
    setParentSignedIn,
    topicLog,
    stars,
    streak,
    words
  } = useAppStore()

  const handleSignIn = async () => {
    if (!hasFirebaseConfig) {
      setParentSignedIn(true)
      return
    }
    await signInParentWithGoogle()
    setParentSignedIn(true)
  }

  const handleSignOut = async () => {
    await signOutParent()
    setParentSignedIn(false)
  }

  return (
    <section className="panel-card dashboard-panel" aria-labelledby="dashboard-heading">
      <div className="panel-heading">
        <p className="eyebrow">Parent dashboard</p>
        <h2 id="dashboard-heading">Guide the journey</h2>
      </div>
      <div className="dashboard-grid">
        <label>
          Child name
          <input value={child.name} onChange={(event) => setChild({ ...child, name: event.target.value })} />
        </label>
        <label>
          Age
          <input
            type="number"
            min={3}
            max={6}
            value={child.age}
            onChange={(event) => setChild({ ...child, age: Number(event.target.value) })}
          />
        </label>
      </div>
      <label className="toggle-row">
        <span>
          <strong>Enable divine characters</strong>
          <small>Off by default; parent controls access.</small>
        </span>
        <input type="checkbox" checked={divineEnabled} onChange={(event) => setDivineEnabled(event.target.checked)} />
      </label>
      <div className="dashboard-metrics">
        <article><strong>{stars}</strong><span>Total stars</span></article>
        <article><strong>{streak}</strong><span>Current streak</span></article>
        <article><strong>{new Set(words).size}</strong><span>Words collected</span></article>
      </div>
      <div className="topic-log">
        <strong>Recent topics</strong>
        {topicLog.length === 0 ? <span>Topics appear after completed sessions.</span> : topicLog.slice(0, 7).map((topic) => <mark key={topic}>{topic}</mark>)}
      </div>
      <button type="button" className="secondary-action" onClick={parentSignedIn ? handleSignOut : handleSignIn}>
        {parentSignedIn ? 'Sign out parent' : hasFirebaseConfig ? 'Sign in with Google' : 'Use local parent mode'}
      </button>
      {!hasFirebaseConfig && <p className="hint">Firebase env vars are not set, so this deployment runs in privacy-friendly local mode.</p>}
    </section>
  )
}
