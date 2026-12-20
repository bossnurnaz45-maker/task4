import { useState } from 'react'
import Game from './Component/Game/game.jsx'
import Help from './Component/Help/help.jsx'
import Settings from './Component/Settings/settings.jsx'
import { DEFAULT_MOVES } from './lib/rules.js'

function App() {
  const [moves, setMoves] = useState(DEFAULT_MOVES)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface font-body">
      <Game
        moves={moves}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenHelp={() => setHelpOpen(true)}
      />

      {settingsOpen ? (
        <Settings
          moves={moves}
          onClose={() => setSettingsOpen(false)}
          onSave={(next) => {
            setMoves(next)
            setSettingsOpen(false)
          }}
        />
      ) : null}

      {helpOpen ? <Help moves={moves} onClose={() => setHelpOpen(false)} /> : null}
    </div>
  )
}

export default App
