import { useEffect, useState } from 'react'

export default function SessionSummary({
  reviewed,
  newlyLearned,
  deckLabel,
  onRestart,
  onBack,
}) {
  const [confetti, setConfetti] = useState([])

  useEffect(() => {
    const colors = ['#f7a8c4', '#7dcfb6', '#b6a3ec', '#fff4cc', '#ffd6e7']
    const pieces = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.4,
      color: colors[i % colors.length],
      duration: 1.2 + Math.random() * 0.8,
    }))
    setConfetti(pieces)
  }, [])

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-6 pb-28 relative">
      <div className="relative rounded-3xl bg-gradient-to-br from-sakura via-white to-mint p-8 shadow-md border border-white text-center overflow-hidden">
        {/* Confetti */}
        <div className="absolute inset-x-0 bottom-0 h-0 pointer-events-none">
          {confetti.map((p) => (
            <span
              key={p.id}
              className="confetti-piece"
              style={{
                left: `${p.left}%`,
                background: p.color,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
              }}
            />
          ))}
        </div>

        <div className="text-5xl mb-3">🌸</div>
        <h2 className="text-2xl font-bold text-ink">おつかれさま!</h2>
        <p className="text-sm text-ink-soft mt-1">You finished {deckLabel}</p>

        <div className="grid grid-cols-2 gap-3 mt-6 text-left">
          <Stat label="Reviewed" value={reviewed} color="bg-white/80" />
          <Stat label="New mastered" value={newlyLearned} color="bg-mint/60" />
        </div>

        <div className="grid gap-3 mt-6">
          <button
            onClick={onRestart}
            className="h-12 rounded-2xl bg-sakura-deep text-white font-semibold active:scale-[0.99] transition"
          >
            Study again
          </button>
          <button
            onClick={onBack}
            className="h-12 rounded-2xl bg-white/80 border border-white text-ink font-semibold active:scale-[0.99] transition"
          >
            Pick another deck
          </button>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value, color }) {
  return (
    <div className={`rounded-2xl ${color} p-4`}>
      <div className="text-xs uppercase tracking-wider text-ink-soft font-semibold">{label}</div>
      <div className="text-3xl font-bold text-ink mt-1 tabular-nums">{value}</div>
    </div>
  )
}
