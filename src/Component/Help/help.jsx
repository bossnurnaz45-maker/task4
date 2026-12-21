import { useState } from 'react'
import { getBeatenBy } from '../../lib/rules.js'

function answerQuestion(question, moves) {
  const q = question.toLowerCase().trim()

  if (!q) return 'Ask something about the current moves.'

  if (q.includes('strateg') || q.includes('best')) {
    return 'Against a fair random computer, every move is equally good — there is no best strategy.'
  }

  const doesMatch = q.match(/does\s+(.+?)\s+beat\s+(.+?)\??$/i)
  if (doesMatch) {
    const a = doesMatch[1].trim()
    const b = doesMatch[2].trim().replace(/\?$/, '')
    const ai = moves.findIndex((m) => m.toLowerCase() === a.toLowerCase())
    const bi = moves.findIndex((m) => m.toLowerCase() === b.toLowerCase())
    if (ai < 0 || bi < 0) return `I don't know those moves. Current moves: ${moves.join(', ')}.`
    if (ai === bi) return `${moves[ai]} ties with itself.`
    const beats = getBeatenBy(ai, moves)
    return beats.some((m) => m.toLowerCase() === moves[bi].toLowerCase())
      ? `Yes. ${moves[ai]} beats ${moves[bi]}.`
      : `No. ${moves[ai]} does not beat ${moves[bi]}.`
  }

  const againstMatch = q.match(/(?:wins against|beats|beat)\s+(.+?)\??$/i)
  if (againstMatch || q.includes('what move wins') || q.includes('what beats')) {
    const targetRaw = (againstMatch?.[1] || q.split('against').pop() || q.split('beats').pop() || '')
      .trim()
      .replace(/\?$/, '')
    const target = moves.find((m) => m.toLowerCase() === targetRaw.toLowerCase())
    if (!target) return `Move not found. Current moves: ${moves.join(', ')}.`
    const index = moves.indexOf(target)
    const winners = moves.filter((_, i) => getBeatenBy(i, moves).includes(target))
    const losers = getBeatenBy(index, moves)
    return `${target} loses to: ${winners.join(', ') || 'nobody'}. ${target} beats: ${losers.join(', ')}.`
  }

  if (q.includes('rule') || q.includes('how')) {
    return `Rules follow the Settings order. Each move beats ${(moves.length - 1) / 2} other moves in the circle. Current moves: ${moves.join(', ')}.`
  }

  return `Try: "Does Paper beat Rock?", "What beats ${moves[0]}?", or "What is the best strategy?"`
}

export default function Help({ moves, onClose }) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: `Ask me about matchups — like what beats ${moves[0]} or how ties work.`,
    },
  ])

  function send(event) {
    event.preventDefault()
    const text = input.trim()
    if (!text) return

    setMessages((prev) => [
      ...prev,
      { role: 'user', text },
      { role: 'bot', text: answerQuestion(text, moves) },
    ])
    setInput('')
  }

  return (
    <dialog
      open
      className="fixed inset-y-0 right-0 left-auto z-50 m-0 flex h-full max-h-none w-full max-w-sm flex-col border-l border-dark-outline-variant bg-dark-surface-container p-gutter-lg text-dark-on-surface"
    >
      <header className="flex items-center justify-between gap-gutter-sm border-b border-dark-outline-variant pb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-dark-primary">smart_toy</span>
          <h2 className="font-headline text-xl font-semibold">Rules Help Bot</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-dark-outline-variant"
          aria-label="Close help"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </header>

      <div className="flex flex-1 flex-col gap-gutter-sm overflow-y-auto py-gutter-sm">
        {messages.map((msg, index) => (
          <div
            key={`${msg.role}-${index}`}
            className={`max-w-[85%] rounded-lg px-gutter-md py-2.5 text-sm ${
              msg.role === 'user'
                ? 'self-end bg-dark-primary-container text-dark-on-primary-container'
                : 'self-start bg-dark-surface-container-high'
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <form
        onSubmit={send}
        className="flex items-center gap-gutter-sm border-t border-dark-outline-variant pt-gutter-md"
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={`Ask: What beats ${moves[0]}?`}
          className="flex-1 rounded-md border border-dark-outline-variant bg-dark-surface-container-lowest px-gutter-md py-2.5 text-sm outline-none focus:border-dark-primary"
        />
        <button
          type="submit"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-dark-primary-container text-dark-on-primary-container"
          aria-label="Send"
        >
          <span className="material-symbols-outlined">send</span>
        </button>
      </form>
    </dialog>
  )
}
