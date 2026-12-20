export const DEFAULT_MOVES = ['Rock', 'Paper', 'Scissors']

export function getOutcome(playerIndex, computerIndex, moveCount) {
  if (playerIndex === computerIndex) return 'draw'

  const half = (moveCount - 1) / 2
  const distance = (computerIndex - playerIndex + moveCount) % moveCount

  return distance > half ? 'win' : 'lose'
}

export function getBeatenBy(moveIndex, moves) {
  const n = moves.length
  const half = (n - 1) / 2
  const beaten = []

  for (let offset = 1; offset <= half; offset += 1) {
    beaten.push(moves[(moveIndex - offset + n) % n])
  }

  return beaten
}

export function isValidMoveCount(count) {
  return count >= 3 && count % 2 === 1
}
