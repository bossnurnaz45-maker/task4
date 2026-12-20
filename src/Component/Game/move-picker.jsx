import { getBeatenBy } from '../../lib/rules.js'
import { moveIcon } from '../../lib/constants.js'

export default function MovePicker({ moves, disabled, onPlay }) {
  return (
    <section className="flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-xl font-semibold">Choose your move</h2>
        <span className="text-xs text-dark-on-surface-variant">{moves.length} moves</span>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-3">
        {moves.map((move, index) => (
          <button
            key={`${move}-${index}`}
            type="button"
            disabled={disabled}
            onClick={() => onPlay(move)}
            className="flex h-full flex-col items-center justify-center gap-gutter-sm rounded-lg border border-dark-outline-variant bg-dark-surface-container p-gutter-lg text-center transition hover:border-dark-primary hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.35)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span className="material-symbols-outlined text-3xl text-dark-primary">
              {moveIcon[move] || 'swords'}
            </span>
            <span className="font-headline text-xl font-semibold">{move}</span>
            <span className="text-xs text-dark-on-surface-variant">
              Beats {getBeatenBy(index, moves).join(', ')}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
