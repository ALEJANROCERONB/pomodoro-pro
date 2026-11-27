export default function Controls({ running, onToggle, onReset, onSkip }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <button className="btn btn-secondary" style={{ padding: '10px 14px', fontSize: 18 }} onClick={onReset} title="Reset">↺</button>
      <button className="btn btn-primary" style={{ minWidth: 120, justifyContent: 'center', fontSize: 16 }} onClick={onToggle}>
        {running ? '⏸ Pause' : '▶ Start'}
      </button>
      <button className="btn btn-secondary" style={{ padding: '10px 14px', fontSize: 18 }} onClick={onSkip} title="Skip">⏭</button>
    </div>
  )
}
