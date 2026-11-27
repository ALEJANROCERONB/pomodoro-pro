import { useState } from 'react'
import { useTimer, MODES } from './hooks/useTimer'
import TimerRing from './components/TimerRing'
import ModeSelector from './components/ModeSelector'
import Controls from './components/Controls'
import Stats from './components/Stats'
import Settings from './components/Settings'
import './App.css'

export default function App() {
  const timer = useTimer()
  const [tab,   setTab]   = useState('timer')
  const [theme, setTheme] = useState('dark')

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next === 'light' ? 'light' : ''
  }

  const color = MODES[timer.mode].color

  return (
    <div className="app" style={{ '--mode-color': color }}>
      <header className="header">
        <div className="header-inner">
          <div className="brand">🍅 Pomodoro Pro</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      <nav className="tabs">
        {['timer', 'stats', 'settings'].map(t => (
          <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'timer' ? '⏱ Timer' : t === 'stats' ? '📊 Stats' : '⚙️ Settings'}
          </button>
        ))}
      </nav>

      <main className="main">
        {tab === 'timer' && (
          <div className="timer-view">
            <ModeSelector mode={timer.mode} setMode={timer.setMode} />
            <TimerRing
              seconds={timer.seconds}
              total={timer.settings[{ focus: 'focus', shortBreak: 'short', longBreak: 'long' }[timer.mode]] * 60}
              color={color}
              running={timer.running}
              label={MODES[timer.mode].label}
            />
            <Controls
              running={timer.running}
              onToggle={timer.toggle}
              onReset={timer.reset}
              onSkip={timer.skip}
            />
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 16 }}>
              {timer.sessions.length} session{timer.sessions.length !== 1 ? 's' : ''} completed today
            </p>
          </div>
        )}
        {tab === 'stats'    && <Stats sessions={timer.sessions} settings={timer.settings} />}
        {tab === 'settings' && <Settings settings={timer.settings} onSave={timer.updateSettings} />}
      </main>
    </div>
  )
}
