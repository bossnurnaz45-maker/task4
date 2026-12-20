const NICE_NAMES = [
  'Osiris',
  'Fire',
  'Borg',
  'Phoenix',
  'Vortex',
  'Nebula',
  'Aether',
  'Quasar',
  'Echo',
  'Nova',
  'Hydra',
  'Zephyr',
  'Obsidian',
  'Comet',
  'Rune',
  'Astra',
  'Titan',
  'Mirage',
  'Pulse',
  'Cipher',
  'Ember',
  'Frost',
  'Helix',
  'Lumen',
  'Nexus',
  'Orbit',
  'Prism',
  'Rift',
  'Tempest',
  'Umbra',
  'Zenith',
]

export function generateNiceName(existing) {
  const taken = new Set(existing.map((name) => name.toLowerCase()))
  const available = NICE_NAMES.filter((name) => !taken.has(name.toLowerCase()))

  if (available.length > 0) {
    return available[Math.floor(Math.random() * available.length)]
  }

  let suffix = 2
  while (taken.has(`nova ${suffix}`)) {
    suffix += 1
  }
  return `Nova ${suffix}`
}
