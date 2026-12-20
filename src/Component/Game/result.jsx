import { outcomeClass, outcomeText } from '../../lib/constants.js'

function ResultPlaceholder() {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-dashed border-dark-outline-variant bg-dark-surface-container-low px-gutter-lg py-gutter-xl text-center">
      <p className="font-headline text-xl text-dark-on-surface-variant">
        Select a move above to clash
      </p>
      <p className="text-sm text-dark-on-surface-variant">
        The computer&apos;s choice is already sealed in the HMAC.
      </p>
    </div>
  )
}

function ResultCard({ result, verifyStatus, onVerify, onPlayAgain }) {
  return (
    <article className="flex flex-col gap-gutter-lg rounded-lg border border-dark-outline-variant bg-dark-surface-container p-gutter-lg">
      <header className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
        <h2 className={`font-display text-3xl font-bold ${outcomeClass[result.outcome]}`}>
          {outcomeText[result.outcome]}
        </h2>
        <p className="text-base text-dark-on-surface-variant">
          {result.playerMove} vs {result.computerMove}
        </p>
      </header>

      <div className="grid grid-cols-2 gap-gutter-md">
        <div className="flex flex-col items-center gap-1 rounded-md border border-dark-primary bg-dark-surface-container-low p-gutter-md text-center">
          <span className="text-xs text-dark-primary">You chose</span>
          <span className="font-headline text-2xl font-bold">{result.playerMove}</span>
        </div>
        <div className="flex flex-col items-center gap-1 rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-md text-center">
          <span className="text-xs text-dark-on-surface-variant">Computer chose</span>
          <span className="font-headline text-2xl font-bold">{result.computerMove}</span>
        </div>
      </div>

      <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-lowest px-gutter-md py-3">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs text-dark-on-surface-variant">Secret key</span>
          {verifyStatus ? (
            <span
              className={`text-xs ${
                verifyStatus === 'HMAC verified' ? 'text-dark-secondary' : 'text-dark-error'
              }`}
            >
              {verifyStatus}
            </span>
          ) : null}
        </div>
        <code className="break-all font-mono text-xs">{result.key}</code>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onVerify}
          className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low px-gutter-md py-2.5 font-semibold hover:border-dark-primary"
        >
          Verify HMAC
        </button>
        <button
          type="button"
          onClick={onPlayAgain}
          className="rounded-md bg-dark-primary-container px-gutter-lg py-3 font-semibold text-dark-on-primary-container shadow-[0_0_24px_-4px_rgba(34,211,238,0.45)]"
        >
          Play again
        </button>
      </footer>
    </article>
  )
}

export default function RoundResult({ result, verifyStatus, onVerify, onPlayAgain }) {
  return (
    <section>
      {!result ? (
        <ResultPlaceholder />
      ) : (
        <ResultCard
          result={result}
          verifyStatus={verifyStatus}
          onVerify={onVerify}
          onPlayAgain={onPlayAgain}
        />
      )}
    </section>
  )
}
