// THE 1776 GAME LOG AS A PDF. Made on the student's device; nothing is sent. First name, last name and class period
// come in as arguments, print, and are gone. No score and no gradebook scale (P63 item 5).
import { SHEET as S } from './logWords.js'

const WIN = '€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ'
const plain = t => [...t].every(c => { const n = c.codePointAt(0); return (n >= 32 && n < 127) || (n >= 160 && n < 256) || WIN.includes(c) })

export async function gameLogPDF({ rows, star, prediction, verdict, answers, who, standards }) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'letter', compress: true })
  const PW = 612, PH = 792, M = 44, CW = PW - 2 * M, BOT = PH - 48
  const INK = [34, 29, 24], SOFT = [95, 82, 64], BAR = [123, 63, 0], TINT = [246, 238, 222], LINE = [201, 184, 154], PEN = [27, 54, 104], WHITE = [255, 255, 255]
  const set = (b, z, c = INK) => { doc.setFont('times', b ? 'bold' : 'normal'); doc.setFontSize(z); doc.setTextColor(...c) }
  // a character the built-in font lacks is drawn on a canvas, so nothing a kid types prints as a wrong letter
  const pen = (b, z) => { const q = document.createElement('canvas').getContext('2d'); q.font = `${b ? 700 : 400} ${z}px "Times New Roman",Tinos,serif`; return q }
  const wide = (t, b, z) => { if (plain(t)) { set(b, z); return doc.getTextWidth(t) } return pen(b, z).measureText(t).width }
  const text = (t, x, y, b, z, c = INK) => {
    if (plain(t)) { set(b, z, c); doc.text(t, x, y); return }
    const K = 4, v = document.createElement('canvas'), w = Math.ceil(wide(t, b, z * K)) + 4
    v.width = w; v.height = Math.ceil(z * K * 1.5); const g = v.getContext('2d')
    g.font = `${b ? 700 : 400} ${z * K}px "Times New Roman",Tinos,serif`; g.fillStyle = `rgb(${c})`; g.fillText(t, 0, z * K * 1.1)
    doc.addImage(v.toDataURL('image/png'), 'PNG', x, y - z * 1.1, w / K, v.height / K)
  }
  const wrap = (t, b, z, w) => String(t).split('\n').flatMap(p => {
    const out = []; let l = ''
    for (let word of p.split(/\s+/)) {
      while (wide(word, b, z) > w) { const cs = [...word]; let k = cs.length - 1; while (k > 1 && wide(cs.slice(0, k).join(''), b, z) > w) k--; if (l) { out.push(l); l = '' } out.push(cs.slice(0, k).join('')); word = cs.slice(k).join('') }
      const n = l ? l + ' ' + word : word
      if (wide(n, b, z) > w) { out.push(l); l = word } else l = n
    }
    out.push(l); return out
  })
  const starAt = (cx, cy, r, full) => {
    const p = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.42 : r; return [cx + q * Math.cos(a), cy + q * Math.sin(a)] })
    doc.setDrawColor(...(full ? BAR : LINE)); doc.setFillColor(...BAR); doc.setLineWidth(0.8)
    doc.lines(p.slice(1).map((v, i) => [v[0] - p[i][0], v[1] - p[i][1]]), p[0][0], p[0][1], [1, 1], full ? 'FD' : 'S', true)
  }
  let y = 50
  const room = h => { if (y + h > BOT) { doc.addPage(); y = 50 } }

  // ---- page 1: the log
  text(S.title, M, y, 1, 16, BAR); y += 22
  text(`${who.first} ${who.last}   ·   Period ${who.period}`, M, y, 1, 12, PEN); y += 14
  const W1 = 186, W2 = 156, W3 = CW - W1 - 2 * W2, Z = 8.8, LH = 10.4
  doc.setFillColor(...TINT); doc.rect(M, y, CW, 15, 'F'); text(S.colDecision, M + 5, y + 10.5, 1, 8, BAR); text(S.colChoice, M + W1 + 5, y + 10.5, 1, 8, BAR); starAt(M + CW - W3 / 2, y + 7.5, 5, true); y += 15
  for (const c of rows) {
    room(60); doc.setFillColor(...BAR); doc.rect(M, y, CW, 14, 'F'); text(`CHAPTER ${c.n} · ${c.title} · ${c.player} · ${c.years}`, M + 5, y + 10, 1, 8.5, WHITE); y += 14
    for (const d of c.decisions) {
      const q = wrap(`${d.id}  ${d.q}`, 0, Z, W1 - 10), os = d.options.map(o => wrap(o.text, d.pick === o.label, Z, W2 - 28)), h = Math.max(q.length, ...os.map(o => o.length)) * LH + 8
      room(h); doc.setDrawColor(...LINE); doc.setLineWidth(0.5); doc.rect(M, y, CW, h)
      q.forEach((l, i) => text(l, M + 5, y + 11 + i * LH, 0, Z))
      d.options.forEach((o, k) => {
        const x = M + W1 + k * W2, on = d.pick === o.label
        doc.setDrawColor(...LINE); doc.setLineWidth(0.5); doc.line(x, y, x, y + h)
        text(o.label, x + 9, y + 11, 1, 9, on ? PEN : SOFT)
        if (on) { doc.setDrawColor(...PEN); doc.setLineWidth(1.4); doc.circle(x + 12.1, y + 8, 7) }
        os[k].forEach((l, i) => text(l, x + 23, y + 11 + i * LH, on, Z, on ? PEN : SOFT))
      })
      doc.setDrawColor(...LINE); doc.setLineWidth(0.5); doc.line(M + W1 + 2 * W2, y, M + W1 + 2 * W2, y + h); starAt(M + CW - W3 / 2, y + h / 2, 5.5, star === d.id); y += h
    }
  }

  // ---- the prediction, the verdict and the reflection
  const answer = t => { const v = (t || '').trim(); if (!v) { for (let i = 0; i < 3; i++) { y += 18; doc.setDrawColor(...LINE); doc.setLineWidth(0.6); doc.line(M, y, M + CW, y) } y += 8; return } for (const l of wrap(v, 0, 12, CW - 12)) { room(16); y += 15; text(l, M + 8, y, 0, 12, PEN) } y += 10 }
  const head = (t, q) => { const ls = q ? wrap(q, 0, 10.5, CW) : []; room(20 + ls.length * 13 + 62); y += 16; text(t, M, y, 1, 11.5, BAR); for (const l of ls) { y += 13; text(l, M, y, 0, 10.5) } y += 2 }
  doc.addPage(); y = 42
  if (verdict) { text(`${S.verdict} · `, M, y + 6, 1, 11.5, BAR); text(verdict, M + wide(`${S.verdict} · `, 1, 11.5), y + 6, 1, 12, PEN); y += 8 }
  head(S.prediction); answer(prediction)
  y += 8; text(S.reflection, M, y + 8, 1, 14, BAR); y += 16
  { // what Explanation means, beside the question it scores
    const ex = S.examples.map(([k, t]) => [k, wrap(t, 0, 10, CW - 84)]), h = 46 + ex.reduce((n, e) => n + e[1].length * 12 + 3, 0) + 14
    doc.setFillColor(...TINT); doc.rect(M, y, CW, h, 'F'); let v = y + 14; text(S.explanationHead, M + 8, v, 1, 10, BAR); v += 13; text(S.explanation, M + 8, v, 0, 10); v += 4
    for (const [k, ls] of ex) { v += 3; ls.forEach((l, i) => { v += 12; if (!i) text(k, M + 8, v, 1, 10); text(l, M + 76, v, 0, 10) }) }
    text(S.explanationEnd, M + 8, v + 15, 1, 10); y += h
  }
  for (const q of S.questions) { head(q.head, q.q); answer(answers[q.id]) }

  const n = doc.getNumberOfPages()
  for (let i = 1; i <= n; i++) { doc.setPage(i); const l = `US11R · ${standards} · The 1776 Game   ·   Page ${i} of ${n}`, r = `${who.first} ${who.last} · Period ${who.period}`; text(l, M, PH - 24, 0, 9, SOFT); text(r, PW - M - wide(r, 0, 9), PH - 24, 0, 9, SOFT) }
  return doc
}
