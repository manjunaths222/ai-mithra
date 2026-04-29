import { themes } from '../data/themes'
import { useAppStore } from '../store/appStore'

export function ThemePicker() {
  const { themeId, setTheme } = useAppStore()
  return (
    <section className="panel-card" aria-labelledby="theme-heading">
      <div className="panel-heading">
        <p className="eyebrow">Background magic</p>
        <h2 id="theme-heading">Pick a world</h2>
      </div>
      <div className="theme-strip">
        {themes.map((theme) => (
          <button
            key={theme.id}
            type="button"
            className={themeId === theme.id ? 'theme-tile selected' : 'theme-tile'}
            data-bg={theme.id}
            onClick={() => setTheme(theme.id)}
          >
            <span>{theme.emoji}</span>
            <strong>{theme.name}</strong>
            <small>{theme.ambient}</small>
          </button>
        ))}
      </div>
    </section>
  )
}
