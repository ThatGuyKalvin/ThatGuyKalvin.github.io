import { useEffect, useState } from 'react'
import { DesignA } from './designs/A'
import { DesignB } from './designs/B'
import { DesignC } from './designs/C'

const designs = {
  a: { name: 'Index', Page: DesignA },
  b: { name: 'Guide', Page: DesignB },
  c: { name: 'Harbour', Page: DesignC },
}
type Key = keyof typeof designs
const themes = ['system', 'light', 'dark'] as const
type Theme = (typeof themes)[number]

// Section links are "#a-work", so the first letter always names the design.
const fromHash = (): Key => {
  const k = location.hash.slice(1).split('-')[0]
  return k in designs ? (k as Key) : 'a'
}

const hostTheme = document.documentElement.dataset.theme

export function App() {
  const [key, setKey] = useState<Key>(fromHash)
  const [theme, setTheme] = useState<Theme>('system')
  const { Page } = designs[key]

  useEffect(() => {
    const onHash = () => setKey(fromHash())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const next = theme === 'system' ? hostTheme : theme
    if (next) root.dataset.theme = next
    else delete root.dataset.theme
  }, [theme])

  const choose = (k: Key) => {
    history.replaceState(null, '', `#${k}`)
    setKey(k)
    scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <>
      <Page key={key} />
      <aside className="switcher" aria-label="Preview controls">
        <div role="group" aria-label="Design">
          {(Object.keys(designs) as Key[]).map((k) => (
            <button key={k} aria-pressed={k === key} onClick={() => choose(k)}>
              <b>{k.toUpperCase()}</b> <span>{designs[k].name}</span>
            </button>
          ))}
        </div>
        <label>
          <span className="sr">Theme</span>
          <select id="theme" value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
            {themes.map((t) => (
              <option key={t} value={t}>
                {t[0].toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
        </label>
      </aside>
    </>
  )
}
