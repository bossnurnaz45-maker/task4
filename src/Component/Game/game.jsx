import { useEffect, useState } from 'react'
import { computeHmac, createFairRound } from '../../lib/hmac.js'
import { getOutcome } from '../../lib/rules.js'
import GameHeader from './header.jsx'
import HmacPanel from './hmac-panel.jsx'
import MovePicker from './move-picker.jsx'
import RoundResult from './result.jsx'

export default function Game({ moves, onOpenSettings, onOpenHelp }) {
  const [roundId, setRoundId] = useState(0)
  const [round, setRound] = useState(null)
  const [result, setResult] = useState(null)
  const [verifyStatus, setVerifyStatus] = useState('')

  useEffect(() => {
    let cancelled = false
    createFairRound(moves).then((next) => {
      if (cancelled) return
      setRound({ ...next, moves, id: roundId })
      setResult(null)
      setVerifyStatus('')
    })
    return () => {
      cancelled = true
    }
  }, [moves, roundId])

  const loading = !round || round.moves !== moves || round.id !== roundId
  const shownResult = loading ? null : result

  function play(playerMove) {
    if (loading || result) return

    const playerIndex = moves.indexOf(playerMove)
    const computerIndex = moves.indexOf(round.computerMove)

    setResult({
      playerMove,
      computerMove: round.computerMove,
      key: round.key,
      hmac: round.hmac,
      outcome: getOutcome(playerIndex, computerIndex, moves.length),
    })
  }

  async function verifyHmac() {
    if (!result) return
    const again = await computeHmac(result.key, result.computerMove)
    setVerifyStatus(again === result.hmac ? 'HMAC verified' : 'HMAC mismatch')
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-gutter-xl px-gutter-xl py-gutter-lg">
      <main className="flex flex-1 flex-col justify-center gap-gutter-lg">
        <GameHeader onOpenHelp={onOpenHelp} onOpenSettings={onOpenSettings} />
        <HmacPanel loading={loading} round={round} revealed={!!shownResult} />
        <MovePicker moves={moves} disabled={loading || !!shownResult} onPlay={play} />
        <RoundResult
          result={shownResult}
          verifyStatus={verifyStatus}
          onVerify={() => void verifyHmac()}
          onPlayAgain={() => setRoundId((id) => id + 1)}
        />
      </main>
    </div>
  )
}
