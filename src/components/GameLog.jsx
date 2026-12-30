// The game log screen: Sam's paper sheet (SHEET) with the student's own picks already circled.
// The typed answers stay in this browser with the game. The name and class period live in memory only.
import { useState } from 'react'
import { SHEET as S, ENGINE as E, logRows } from '../logWords.js'
import { gameLogPDF } from '../logpdf.js'

export default function GameLog({ chapters, choices, log, onLog, verdict, standards, onHub }) {
  const [who, setWho] = useState({ first: '', last: '', period: '' })
  const [say, setSay] = useState(''), [busy, setBusy] = useState(false)
  const rows = logRows(chapters, choices)
  const field = (k, max) => (
    <label key={k}>{E[k]}
      <input type="text" autoComplete="off" maxLength={max} value={who[k]} onChange={e => { setWho({ ...who, [k]: e.target.value }); setSay('') }} />
    </label>
  )
  async function download() {
    const w = { first: who.first.trim(), last: who.last.trim(), period: who.period.trim() }
    if (!w.first || !w.last || !w.period) { setSay(E.names); return }
    setBusy(true); setSay('')
    try {
      const doc = await gameLogPDF({ rows, star: log.star, prediction: log.prediction, verdict, answers: log, who: w, standards })
      const name = `${w.first}-${w.last}`.normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '')
      doc.save(`1776_Game-Log_${name}.pdf`)
    } catch (e) { console.error(e); setSay(E.failed) }
    setBusy(false)
  }
  const write = (id, label) => <textarea rows={4} aria-label={label} value={log[id] || ''} onChange={e => onLog({ [id]: e.target.value })} />
  return (
    <div className="game-log">
      <h2 className="screen-title">{S.title}</h2>
      <p className="log-star-line">★ {S.star}</p>
      {rows.map(c => (
        <section key={c.n}>
          <h3>CHAPTER {c.n} · {c.title} · {c.player} · {c.years}</h3>
          {c.decisions.map(d => (
            <div className="log-row" key={d.id}>
              <div className="log-q"><b>{d.id}</b> {d.q}</div>
              {d.options.map(o => (
                <div key={o.label} className={`log-opt${d.pick === o.label ? ' on' : ''}`}>
                  <span className="ring">{o.label}</span><span>{o.text}{d.pick === o.label && <span className="sr-only"> ({S.colChoice.toLowerCase()})</span>}</span>
                </div>
              ))}
              <button type="button" className="log-star" disabled={!d.pick} aria-pressed={log.star === d.id} aria-label={`${S.star} ${d.id}`}
                onClick={() => onLog({ star: log.star === d.id ? null : d.id })}>{log.star === d.id ? '★' : '☆'}</button>
            </div>
          ))}
        </section>
      ))}
      <h3>{S.prediction}</h3>
      {write('prediction', S.prediction)}
      {verdict && <p className="log-verdict"><b>{S.verdict}</b> · {verdict}</p>}
      <h2 className="screen-title log-second">{S.reflection}</h2>
      <div className="log-explain">
        <b>{S.explanationHead}</b><p>{S.explanation}</p>
        {S.examples.map(([k, t]) => <p key={k}><b>{k}:</b> {t}</p>)}
        <p><b>{S.explanationEnd}</b></p>
      </div>
      {S.questions.map(q => <section key={q.id}><h3>{q.head}</h3><p className="log-ask">{q.q}</p>{write(q.id, q.q)}</section>)}
      <div className="log-names">{field('first', 40)}{field('last', 40)}{field('period', 20)}</div>
      <p className="log-say" role="status">{say}</p>
      <div className="log-buttons">
        <button className="btn btn-primary" onClick={download} disabled={busy}>{E.download}</button>
        <button className="btn btn-secondary" onClick={onHub}>Back to Chapter Select</button>
      </div>
      <ol className="log-steps">{E.steps.map(s => <li key={s}>{s}</li>)}</ol>
      <p className="log-keeps">{E.keeps}</p>
    </div>
  )
}
