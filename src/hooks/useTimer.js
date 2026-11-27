import { useState, useEffect, useRef, useCallback } from 'react'

export const MODES = {
  focus:      { label: 'Focus',       minutes: 25, color: '#e94560' },
  shortBreak: { label: 'Short Break', minutes: 5,  color: '#43d08a' },
  longBreak:  { label: 'Long Break',  minutes: 15, color: '#58a6ff' },
}

export function useTimer() {
  const [mode,      setMode]      = useState('focus')
  const [seconds,   setSeconds]   = useState(MODES.focus.minutes * 60)
  const [running,   setRunning]   = useState(false)
  const [sessions,  setSessions]  = useState(() => {
    try { return JSON.parse(localStorage.getItem('pomo-sessions')) || [] }
    catch { return [] }
  })
  const [settings, setSettings] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pomo-settings')) || { focus: 25, short: 5, long: 15 } }
    catch { return { focus: 25, short: 5, long: 15 } }
  })

  const intervalRef = useRef(null)
  const startedRef  = useRef(null)

  const totalSeconds = useCallback((m) => {
    const mins = { focus: settings.focus, shortBreak: settings.short, longBreak: settings.long }
    return (mins[m] || MODES[m].minutes) * 60
  }, [settings])

  useEffect(() => {
    setSeconds(totalSeconds(mode))
    setRunning(false)
  }, [mode, settings, totalSeconds])

  useEffect(() => {
    if (running) {
      startedRef.current = startedRef.current || Date.now()
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            if (mode === 'focus') {
              const record = { date: new Date().toISOString(), duration: settings.focus }
              setSessions(prev => {
                const next = [record, ...prev].slice(0, 100)
                try { localStorage.setItem('pomo-sessions', JSON.stringify(next)) } catch {}
                return next
              })
            }
            startedRef.current = null
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('Pomodoro Pro', { body: mode === 'focus' ? '✅ Focus session done! Take a break.' : '🍅 Break over. Time to focus!' })
            }
            return 0
          }
          return s - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, mode, settings.focus])

  const toggle = () => setRunning(r => !r)
  const reset  = () => { setRunning(false); startedRef.current = null; setSeconds(totalSeconds(mode)) }
  const skip   = () => { reset(); setMode(m => m === 'focus' ? 'shortBreak' : 'focus') }

  const updateSettings = (s) => {
    setSettings(s)
    try { localStorage.setItem('pomo-settings', JSON.stringify(s)) } catch {}
  }

  return { mode, setMode, seconds, running, toggle, reset, skip, sessions, settings, updateSettings }
}
