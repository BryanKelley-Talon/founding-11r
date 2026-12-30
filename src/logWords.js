// THE 1776 GAME LOG'S WORDS.
// SHEET: Sam's log, word for word (us11r-curriculum/skills/unit0-print/build_u2_game_reflection.py, revised 2026-10-03; BK yes 10/3).
// ENGINE: the download and storage lines BK ruled for World on Fire (logspec.js, words.json log.turn_in).
// The decisions and choices are never typed here; they come from gameData.js.
export const SHEET = {
  title: '1776 — YOUR DECISIONS, AND WHAT THEY COST',
  colDecision: 'THE DECISION',
  colChoice: 'THE ONE YOU CHOSE',
  star: 'Star the ONE decision you would make differently now.',
  prediction: 'YOUR PREDICTION',
  verdict: 'YOUR VERDICT',
  reflection: '1776 — AFTER YOU PLAY: THE REFLECTION',
  explanationHead: 'WHAT “EXPLANATION” MEANS',
  explanation: 'The “so what.” After every piece of evidence, say why it matters.',
  examples: [
    ['Describing', 'I held the line at Albany and the plan failed.'],
    ['Explaining', 'I held the line expecting the others to follow. They did not — which told me the colonies distrusted each other more than they feared France.'],
  ],
  explanationEnd: 'Same decision, twice. The second one says what the outcome taught.',
  questions: [
    { id: 'q1', head: '1 · THE ONE YOU’D TAKE BACK', q: 'Go to your starred decision. What did you not know at the time you chose? Not “I was wrong” — name the thing that arrived afterward, and say what it changed.' },
    { id: 'q2', head: '2 · YOU HAD ALREADY MET HIM', q: 'Chapter 1 is Join, or Die — Albany, 1754. You read that cartoon and Franklin’s own article as Document 16 in 11.1 Casefile B. Playing him, what did you understand about that plan that reading it did not give you?' },
    { id: 'q3', head: '3 · WHO HAD THE FEWEST CHOICES', q: 'Four people: Franklin · Washington · Hutchinson · Brant. Name the one whose choices were most constrained, and say exactly what constrained them. This is not about who you liked.' },
    { id: 'q4', head: '4 · SOMEONE AT YOUR TABLE CHOSE DIFFERENTLY', q: 'Find one person who chose differently in a chapter you both played. Write their choice and their reason. Then defend yours — or say why you just changed your mind.' },
  ],
}
export const ENGINE = {
  open: 'My game log', // NEW: the one label that is on neither list
  first: 'First name', last: 'Last name', period: 'Class period',
  names: 'Type your first name, last name and class period.',
  download: 'Download my game log',
  failed: 'The log could not be made. Try again.',
  steps: ['Tap Download my game log.', 'Open the assignment in Google Classroom.', 'Attach the PDF and tap Turn in.'],
  keeps: "Your game and your log stay on this Chromebook until the browser is cleared. Start over erases them. Your name isn't saved.",
  startOver: 'Start over', eraseAsk: 'Erase your game and your log?', eraseYes: 'Yes, erase it', eraseNo: 'No, keep it',
}
const PLAYER = { franklin: 'Franklin', speculator: 'Washington', hutchinson: 'Hutchinson', brant: 'Brant' }
export const logRows = (chapters, choices) => chapters.map(c => ({
  n: c.id, title: c.title.toUpperCase(), player: PLAYER[c.roleId], years: c.years,
  decisions: c.decisions.map((d, i) => ({ id: `${c.id}.${i + 1}`, q: d.question, options: d.options.map(o => ({ label: o.label, text: o.text })), pick: choices[c.id]?.[i] || null })),
}))
