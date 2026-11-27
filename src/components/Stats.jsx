function today() { return new Date().toISOString().slice(0, 10) }
function thisWeek() {
  const d = new Date(); d.setDate(d.getDate() - 6)
  return d.toISOString().slice(0, 10)
}

function getDailyData(sessions) {
  const days = {}
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i)
    days[d.toISOString().slice(0, 10)] = 0
  }
  sessions.forEach(s => {
    const d = s.date.slice(0, 10)
    if (d in days) days[d]++
  })
  return Object.entries(days)
}

export default function Stats({ sessions, settings }) {
  const todaySessions  = sessions.filter(s => s.date.startsWith(today()))
  const weekSessions   = sessions.filter(s => s.date.slice(0,10) >= thisWeek())
  const totalMins      = sessions.reduce((s, e) => s + (e.duration || settings.focus), 0)
  const dailyData      = getDailyData(sessions)
  const maxCount       = Math.max(1, ...dailyData.map(([, c]) => c))

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[
          { label: 'Today',       value: todaySessions.length, unit: 'sessions', color: '#e94560' },
          { label: 'This Week',   value: weekSessions.length,  unit: 'sessions', color: '#43d08a' },
          { label: 'Total Focus', value: `${Math.floor(totalMins / 60)}h ${totalMins % 60}m`, unit: '', color: '#58a6ff' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <p className="card-title">Last 7 Days</p>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 120 }}>
          {dailyData.map(([date, count]) => {
            const h = count === 0 ? 4 : Math.max(8, (count / maxCount) * 100)
            const isToday = date === today()
            return (
              <div key={date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 11, color: '#e94560', fontWeight: 700 }}>{count > 0 ? count : ''}</span>
                <div style={{
                  width: '100%', height: h,
                  background: count > 0 ? '#e94560' : 'var(--surface2)',
                  borderRadius: 4,
                  opacity: isToday ? 1 : 0.7,
                  transition: 'height 0.3s',
                  boxShadow: count > 0 ? '0 0 8px #e9456055' : 'none',
                }} />
                <span style={{ fontSize: 10, color: isToday ? 'var(--text)' : 'var(--text-muted)', fontWeight: isToday ? 700 : 400 }}>
                  {new Date(date + 'T12:00').toLocaleDateString('en', { weekday: 'short' })}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {sessions.length === 0 && (
        <div style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)', fontSize: 14 }}>
          Complete your first session to see stats 🍅
        </div>
      )}
    </div>
  )
}
