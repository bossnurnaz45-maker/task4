export default function GameHeader({ onOpenHelp, onOpenSettings }) {
  return (
    <header className="flex flex-col items-center justify-center gap-gutter-md">
      <p className="font-headline text-lg font-semibold uppercase tracking-[0.3em] text-dark-primary">
        Game
      </p>

      <h1 className="text-center font-display text-4xl font-bold uppercase tracking-tight text-dark-on-surface sm:text-6xl">
        Rock Paper Scissors
      </h1>

      <div className="flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onOpenHelp}
          className="inline-flex items-center gap-gutter-sm rounded-md border border-dark-outline-variant bg-dark-surface-container-low px-gutter-md py-2.5 font-headline text-sm font-semibold hover:border-dark-primary"
        >
          <span className="material-symbols-outlined">smart_toy</span>
          Help
        </button>
        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex items-center gap-gutter-sm rounded-md border border-dark-outline-variant bg-dark-surface-container-low px-gutter-md py-2.5 font-headline text-sm font-semibold hover:border-dark-primary"
        >
          <span className="material-symbols-outlined">tune</span>
          Settings
        </button>
      </div>
    </header>
  )
}
