function toHex(buffer) {
  return [...new Uint8Array(buffer)]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

async function generateKey(byteLength = 32) {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength))
  return toHex(bytes.buffer)
}

export async function computeHmac(keyHex, message) {
  const enc = new TextEncoder()
  const keyBytes = enc.encode(keyHex)

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )

  const signature = await crypto.subtle.sign('HMAC', cryptoKey, enc.encode(message))
  return toHex(signature)
}

export async function createFairRound(moves) {
  const computerMove = moves[Math.floor(Math.random() * moves.length)]
  const key = await generateKey()
  const hmac = await computeHmac(key, computerMove)
  return { computerMove, key, hmac }
}
