import { useState } from 'react'
import { generateNiceName } from '../../lib/names.js'
import { getBeatenBy, isValidMoveCount } from '../../lib/rules.js'

export default function Settings({ moves, onSave, onClose }) {
  const [draft, setDraft] = useState([...moves])
  const [dragIndex, setDragIndex] = useState(null)
  const [error, setError] = useState('')

  function updateName(index, value) {
    setDraft((prev) => prev.map((name, i) => (i === index ? value : name)))
  }

  function addPair() {
    setDraft((prev) => {
      const next = [...prev]
      next.push(generateNiceName(next))
      next.push(generateNiceName(next))
      return next
    })
    setError('')
  }

  function removePair() {
    if (draft.length <= 3) {
      setError('Need at least 3 moves (odd number).')
      return
    }
    setDraft((prev) => prev.slice(0, -2))
    setError('')
  }

  function onDragStart(index) {
    setDragIndex(index)
  }

  function onDragOver(event, index) {
    event.preventDefault()
    if (dragIndex === null || dragIndex === index) return

    setDraft((prev) => {
      const next = [...prev]
      const [item] = next.splice(dragIndex, 1)
      next.splice(index, 0, item)
      return next
    })
    setDragIndex(index)
  }

  function onDragEnd() {
    setDragIndex(null)
  }

  function save() {
    const cleaned = draft.map((name) => name.trim())

    if (!isValidMoveCount(cleaned.length)) {
      setError('Move count must be an odd number ≥ 3.')
      return
    }
    if (cleaned.some((name) => !name)) {
      setError('Every move needs a non-empty name.')
      return
    }
    const lower = cleaned.map((name) => name.toLowerCase())
    if (new Set(lower).size !== lower.length) {
      setError('Move names must be unique.')
      return
    }

    onSave(cleaned)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-surface-dim/80 p-4 backdrop-blur-sm">
      <section className="flex max-h-[90vh] w-full max-w-2xl flex-col gap-gutter-lg overflow-y-auto rounded-xl border border-dark-outline-variant bg-dark-surface-container p-gutter-xl">
        <header className="flex items-start justify-between gap-gutter-md">
          <div>
            <h2 className="font-display text-3xl font-bold">Settings</h2>
            <p className="mt-1 text-sm text-dark-on-surface-variant">
              Odd number of moves ≥ 3. Order defines who beats whom (non-transitive).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-dark-outline-variant"
            aria-label="Close settings"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-mono text-sm text-dark-primary">{draft.length} active moves</span>
          <div className="flex flex-wrap gap-gutter-sm">
            <button
              type="button"
              onClick={removePair}
              className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low px-3 py-2 text-sm font-semibold"
            >
              − Remove 2 moves
            </button>
            <button
              type="button"
              onClick={addPair}
              className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low px-3 py-2 text-sm font-semibold text-dark-secondary"
            >
              + Add 2 moves
            </button>
          </div>
        </div>

        <ul className="flex flex-col gap-gutter-sm">
          {draft.map((name, index) => (
            <li
              key={index}
              draggable
              onDragStart={() => onDragStart(index)}
              onDragOver={(event) => onDragOver(event, index)}
              onDragEnd={onDragEnd}
              className={`flex items-center gap-gutter-sm rounded-md border border-dark-outline-variant bg-dark-surface-container-low px-gutter-md py-2.5 ${
                dragIndex === index ? 'opacity-60 ring-2 ring-dark-primary' : ''
              }`}
            >
              <span className="material-symbols-outlined cursor-grab text-dark-on-surface-variant">
                drag_indicator
              </span>
              <span className="w-6 font-mono text-sm text-dark-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <input
                value={name}
                onChange={(event) => updateName(index, event.target.value)}
                className="w-36 rounded-sm border border-dark-outline-variant bg-dark-surface-container-lowest px-2.5 py-1 font-headline text-sm outline-none focus:border-dark-primary"
              />
              <span className="ml-auto hidden text-right text-xs text-dark-on-surface-variant sm:inline">
                beats {getBeatenBy(index, draft).join(', ')}
              </span>
            </li>
          ))}
        </ul>

        {error ? <p className="text-sm text-dark-error">{error}</p> : null}

        <footer className="flex items-center justify-end gap-gutter-sm border-t border-dark-outline-variant pt-gutter-md">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-dark-outline-variant px-gutter-md py-2.5 font-semibold"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            className="rounded-md bg-dark-primary-container px-gutter-lg py-2.5 font-semibold text-dark-on-primary-container"
          >
            Apply
          </button>
        </footer>
      </section>
    </div>
  )
}
