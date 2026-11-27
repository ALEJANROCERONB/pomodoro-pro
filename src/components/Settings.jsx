import { useState } from 'react'

export default function Settings({ settings, onSave }) {
  const [form, setForm] = useState({ ...settings })
  const [saved, setSaved] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: Math.max(1, Math.min(120, +v || 1)) }))

  const save = () => {
    onSave(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card">
        <p className="card-title">Timer Durations (minutes)</p>
        <div className="field">
          <label>Focus</label>
          <input type="number" min={1} max={120} value={form.focus} onChange={e => set('focus', e.target.value)} />
        </div>
        <div className="field">
          <label>Short Break</label>
          <input type="number" min={1} max={60} value={form.short} onChange={e => set('short', e.target.value)} />
        </div>
        <div className="field" style={{ marginBottom: 16 }}>
          <label>Long Break</label>
          <input type="number" min={1} max={60} value={form.long} onChange={e => set('long', e.target.value)} />
        </div>
        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={save}>
          {saved ? '✓ Saved!' : 'Save Settings'}
        </button>
      </div>

      <div className="card">
        <p className="card-title">Notifications</p>
        <button
          className="btn btn-secondary"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => {
            if ('Notification' in window) Notification.requestPermission()
          }}
        >
          Enable Browser Notifications
        </button>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
          Get notified when a session ends, even if the tab is in the background.
        </p>
      </div>
    </div>
  )
}
