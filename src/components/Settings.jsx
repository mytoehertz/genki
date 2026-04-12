import { useState } from 'react'

export default function Settings({ open, onClose, prefs, setPref, onResetProgress, streak }) {
  const [confirmReset, setConfirmReset] = useState(false)

  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-ink/30 backdrop-blur-sm" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-cream rounded-t-3xl sm:rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl border border-surface-dim"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-ink">Settings</h3>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-surface/80 flex items-center justify-center text-ink-soft active:scale-95 transition"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="rounded-2xl bg-surface/80 p-4 mb-4 flex items-center gap-3">
          <div className="text-3xl pulse-soft">🔥</div>
          <div>
            <div className="text-xs uppercase font-semibold tracking-wider text-ink-soft">Current streak</div>
            <div className="text-2xl font-bold text-ink">{streak} {streak === 1 ? 'day' : 'days'}</div>
          </div>
        </div>

        <div className="space-y-3">
          <Toggle
            label={prefs.darkMode ? '🌙 Dark mode' : '☀️ Light mode'}
            checked={prefs.darkMode}
            onChange={(v) => setPref('darkMode', v)}
          />
          <Toggle
            label="Show romaji on front"
            checked={prefs.showRomaji}
            onChange={(v) => setPref('showRomaji', v)}
          />
          <SelectRow
            label="Study direction"
            value={prefs.direction}
            onChange={(v) => setPref('direction', v)}
            options={[
              { value: 'jp-en', label: '日本語 → English' },
              { value: 'en-jp', label: 'English → 日本語' },
            ]}
          />
        </div>

        <div className="mt-6">
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="w-full h-12 rounded-2xl bg-surface/80 border border-sakura-deep/40 text-sakura-deep font-semibold active:scale-[0.99]"
            >
              Reset all progress
            </button>
          ) : (
            <div className="rounded-2xl bg-sakura/40 p-4">
              <p className="text-sm text-ink mb-3">This will clear mastered cards and your streak. Are you sure?</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setConfirmReset(false)}
                  className="h-11 rounded-xl bg-surface text-ink font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    onResetProgress()
                    setConfirmReset(false)
                    onClose()
                  }}
                  className="h-11 rounded-xl bg-sakura-deep text-white font-semibold"
                >
                  Yes, reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="w-full flex items-center justify-between rounded-2xl bg-surface/80 px-4 h-14 active:scale-[0.99] transition"
    >
      <span className="text-sm font-semibold text-ink">{label}</span>
      <span
        className={`relative w-12 h-7 rounded-full transition ${
          checked ? 'bg-lavender-deep' : 'bg-ink-soft/30'
        }`}
      >
        <span
          className={`absolute top-0.5 w-6 h-6 rounded-full bg-surface shadow transition-all ${
            checked ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  )
}

function SelectRow({ label, value, onChange, options }) {
  return (
    <div className="rounded-2xl bg-surface/80 px-4 py-3">
      <div className="text-sm font-semibold text-ink mb-2">{label}</div>
      <div className="grid grid-cols-2 gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`h-10 rounded-xl text-xs font-semibold transition ${
              value === opt.value
                ? 'bg-ink text-cream'
                : 'bg-surface text-ink-soft border border-ink-soft/15'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
