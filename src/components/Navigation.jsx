export default function Navigation({ mode, onChange }) {
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-30 pb-[env(safe-area-inset-bottom)] bg-gradient-to-t from-cream via-cream to-cream/0"
    >
      <div className="max-w-md mx-auto px-4 pb-4 pt-3">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-surface/90 shadow-md border border-surface-dim">
          <NavBtn active={mode === 'words'} onClick={() => onChange('words')} icon="✏️" label="Words" />
          <NavBtn active={mode === 'phrases'} onClick={() => onChange('phrases')} icon="💬" label="Phrases" />
        </div>
      </div>
    </nav>
  )
}

function NavBtn({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`h-12 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition ${
        active ? 'bg-sakura-deep text-white shadow' : 'text-ink-soft'
      }`}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  )
}
