import { useEffect, useState } from 'react'
import { docs } from './content'
import { DocView, ChecklistView } from './components'

export default function App() {
  const [activeId, setActiveId] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '')
    return docs.some((d) => d.id === hash) || hash === 'gates' ? hash : 'overview'
  })
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    window.location.hash = activeId
    window.scrollTo({ top: 0 })
    setNavOpen(false)
  }, [activeId])

  useEffect(() => {
    function onHash() {
      const hash = window.location.hash.replace('#', '')
      if (docs.some((d) => d.id === hash) || hash === 'gates') setActiveId(hash)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const activeDoc = docs.find((d) => d.id === activeId)

  return (
    <div className="app">
      <button
        className="nav-toggle"
        aria-label="Toggle navigation"
        aria-expanded={navOpen}
        onClick={() => setNavOpen((v) => !v)}
      >
        <span /><span /><span />
      </button>
      <aside className={`sidebar ${navOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">NS</div>
          <div>
            <div className="brand-name">Northstar Services</div>
            <div className="brand-sub">AI Governance Portfolio</div>
          </div>
        </div>
        <nav>
          <button
            className={`nav-item ${activeId === 'gates' ? 'active' : ''}`}
            onClick={() => setActiveId('gates')}
          >
            <span className="nav-num">✓</span>
            <span>
              <span className="nav-title">Go / No-Go Checklist</span>
              <span className="nav-desc">Interactive approval gates</span>
            </span>
          </button>
          {docs.map((d) => (
            <button
              key={d.id}
              className={`nav-item ${activeId === d.id ? 'active' : ''}`}
              onClick={() => setActiveId(d.id)}
            >
              <span className="nav-num">{d.number}</span>
              <span>
                <span className="nav-title">{d.title}</span>
                <span className="nav-desc">{d.purpose}</span>
              </span>
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          Case study — fictional organization.<br />Not legal advice.
        </div>
      </aside>
      {navOpen && <div className="nav-overlay" onClick={() => setNavOpen(false)} />}
      <main className="main">
        {activeId === 'gates' ? <ChecklistView /> : activeDoc ? <DocView doc={activeDoc} /> : null}
        <footer className="main-foot">
          AI Recruitment Governance Portfolio · CC BY 4.0 · Alex Hakuzimana
        </footer>
      </main>
    </div>
  )
}
