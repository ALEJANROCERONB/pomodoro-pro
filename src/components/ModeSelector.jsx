import { MODES } from '../hooks/useTimer'

export default function ModeSelector({ mode, setMode }) {
  return (
    <div style={{ display: 'flex', gap: 6, background: 'var(--surface)', borderRadius: 12, padding: 4 }}>
      {Object.entries(MODES).map(([key, m]) => (
        <button key={key}
          onClick={() => setMode(key)}
          style={{
            flex: 1, padding: '7px 10px', borderRadius: 9, border: 'none',
            background: mode === key ? m.color : 'transparent',
            color: mode === key ? '#fff' : 'var(--text-muted)',
            fontSize: 12, fontWeight: 600, transition: 'all 0.2s',
            cursor: 'pointer',
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  )
}
