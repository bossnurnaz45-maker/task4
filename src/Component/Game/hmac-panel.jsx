export default function HmacPanel({ loading, round, revealed }) {
  const status = loading ? 'Preparing' : revealed ? 'Revealed' : 'Locked'

  return (
    <section className="flex flex-col gap-gutter-sm rounded-lg border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg">
      <div className="flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-dark-primary">verified_user</span>
          <h2 className="font-headline text-sm font-semibold text-dark-primary">
            HMAC (computer already chose)
          </h2>
        </div>
        <span className="rounded-full bg-dark-surface-container-high px-3 py-1 text-xs font-medium text-dark-secondary">
          {status}
        </span>
      </div>

      {loading ? (
        <div className="flex items-center gap-gutter-sm rounded-md border border-dark-outline-variant bg-dark-surface-container-lowest px-gutter-md py-3">
          <span className="material-symbols-outlined animate-spin text-dark-primary">
            progress_activity
          </span>
          <span className="font-mono text-sm text-dark-on-surface-variant">
            Preparing fair round…
          </span>
        </div>
      ) : (
        <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-lowest px-gutter-md py-3">
          <code className="break-all font-mono text-sm text-dark-on-surface">
            {round.hmac}
          </code>
        </div>
      )}

      <p className="text-sm text-dark-on-surface-variant">
        Verify later with the secret key
      </p>
    </section>
  )
}
