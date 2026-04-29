import { useMemo, useState } from 'react'
import { characters, categoryLabels, type CharacterCategory } from '../data/characters'
import { useAppStore } from '../store/appStore'

const categories: CharacterCategory[] = ['animals', 'stories', 'divine']

export function CharacterPicker() {
  const [category, setCategory] = useState<CharacterCategory>('animals')
  const { characterId, setCharacter, divineEnabled } = useAppStore()
  const visibleCharacters = useMemo(
    () => characters.filter((character) => character.category === category && (character.category !== 'divine' || divineEnabled)),
    [category, divineEnabled]
  )

  return (
    <section className="panel-card picker-panel" aria-labelledby="character-heading">
      <div className="panel-heading">
        <p className="eyebrow">Buddy library</p>
        <h2 id="character-heading">Choose a friend</h2>
      </div>
      <div className="tabs" role="tablist" aria-label="Character categories">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? 'active' : ''}
            onClick={() => setCategory(item)}
            aria-selected={category === item}
            role="tab"
          >
            {categoryLabels[item]}
          </button>
        ))}
      </div>
      {category === 'divine' && !divineEnabled ? (
        <div className="empty-state">
          <strong>Divine buddies are parent-enabled.</strong>
          <span>Turn them on in the parent dashboard when your family wants them.</span>
        </div>
      ) : (
        <div className="character-grid">
          {visibleCharacters.map((character) => (
            <button
              key={character.id}
              type="button"
              className={characterId === character.id ? 'character-card selected' : 'character-card'}
              onClick={() => setCharacter(character.id)}
            >
              <span className="character-emoji">{character.emoji}</span>
              <strong>{character.name}</strong>
              <small>{character.personality}</small>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
