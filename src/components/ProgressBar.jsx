export default function ProgressBar({ value, max, color = 'bg-sakura-deep', height = 'h-2' }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div className={`w-full ${height} rounded-full bg-surface/70 overflow-hidden`}>
      <div
        className={`h-full ${color} transition-all duration-500`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
