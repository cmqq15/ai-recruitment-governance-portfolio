import { useEffect, useState } from 'react'
import type { DocSection, KVRow } from './content'
import { checklistItems } from './content'

export function FieldGrid({ fields }: { fields: KVRow[] }) {
  return (
    <div className="field-grid">
      {fields.map((f) => (
        <div key={f.label} className="field-card">
          <div className="field-label">{f.label}</div>
          <div className="field-value">{f.value}</div>
        </div>
      ))}
    </div>
  )
}

export function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} data-label={headers[ci]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const toneClass: Record<string, string> = {
  info: 'callout-info',
  warning: 'callout-warning',
  success: 'callout-success',
  danger: 'callout-danger',
}

export function Callout({ tone, text }: { tone: string; text: string }) {
  return <div className={`callout ${toneClass[tone] ?? 'callout-info'}`}>{text}</div>
}

export function Section({ section }: { section: DocSection }) {
  return (
    <section className="doc-section">
      <h2>{section.heading}</h2>
      {section.intro && <p className="section-intro">{section.intro}</p>}
      {section.paragraphs?.map((p, i) => (
        <p key={i} className="body-text">{p}</p>
      ))}
      {section.fields && <FieldGrid fields={section.fields} />}
      {section.bullets && (
        <ul className="doc-list">
          {section.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
      {section.numbered && (
        <ol className="doc-list numbered">
          {section.numbered.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ol>
      )}
      {section.tables?.map((t, i) => (
        <DataTable key={i} headers={t.headers} rows={t.rows} />
      ))}
      {section.callout && <Callout tone={section.callout.tone} text={section.callout.text} />}
    </section>
  )
}

export function DocView({ doc }: { doc: import('./content').Doc }) {
  const [showFramework, setShowFramework] = useState(false)
  return (
    <article className="doc-view">
      <header className="doc-header">
        <div className="doc-number">{doc.number}</div>
        <div>
          <h1>{doc.title}</h1>
          <p className="doc-subtitle">{doc.subtitle}</p>
        </div>
      </header>
      <p className="doc-purpose">{doc.purpose}</p>
      {doc.meta && <FieldGrid fields={doc.meta} />}
      {doc.sections.map((s) => (
        <Section key={s.heading} section={s} />
      ))}
      {doc.framework && (
        <div className="framework-block">
          <button className="framework-toggle" onClick={() => setShowFramework((v) => !v)}>
            <span className={`chev ${showFramework ? 'open' : ''}`}>›</span>
            Framework alignment
          </button>
          {showFramework && (
            <ul className="doc-list framework-list">
              {doc.framework.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  )
}

export function ChecklistView() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('governance-checklist')
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
    } catch {
      return {}
    }
  })
  const items = checklistItems
  const done = items.filter((i) => checked[i.id]).length
  const pct = Math.round((done / items.length) * 100)

  useEffect(() => {
    localStorage.setItem('governance-checklist', JSON.stringify(checked))
  }, [checked])

  function toggle(id: string) {
    setChecked((c) => ({ ...c, [id]: !c[id] }))
  }

  function reset() {
    setChecked({})
  }

  return (
    <div className="checklist-view">
      <header className="doc-header">
        <div className="doc-number">GO</div>
        <div>
          <h1>Go / No-Go Checklist</h1>
          <p className="doc-subtitle">Evidence required before any production approval</p>
        </div>
      </header>
      <p className="doc-purpose">
        The impact assessment concludes “No production approval” until every gate below is satisfied.
        Tick items as evidence is completed — progress is saved in this browser.
      </p>

      <div className="progress-block">
        <div className="progress-header">
          <span className="progress-count">{done} of {items.length} complete</span>
          <span className={`progress-verdict ${pct === 100 ? 'go' : 'nogo'}`}>
            {pct === 100 ? 'Gates met — eligible for governance review' : 'No production approval yet'}
          </span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className={`progress-fill ${pct === 100 ? 'go' : ''}`} style={{ width: `${pct}%` }} />
        </div>
      </div>

      <ul className="checklist">
        {items.map((item) => (
          <li key={item.id}>
            <label className={`check-item ${checked[item.id] ? 'checked' : ''}`}>
              <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)} />
              <span className="check-box" aria-hidden="true" />
              <span className="check-label">{item.label}</span>
            </label>
          </li>
        ))}
      </ul>

      <button className="reset-btn" onClick={reset}>Reset progress</button>
    </div>
  )
}
