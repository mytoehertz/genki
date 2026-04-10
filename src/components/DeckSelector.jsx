import { useState } from 'react'
import ProgressBar from './ProgressBar.jsx'

/**
 * Collapsible deck selector.
 *
 * `sections` is a list of accordion items. Each item is one of:
 *  - { type: 'group', key, label, decks: [{ key, label, cards }] }   ← e.g. a chapter
 *      Header expands to a list of inner decks (one per category).
 *  - { type: 'deck', key, label, cards }                              ← e.g. a phrase category
 *      Header expands to a "Study" button + a preview list of cards.
 */
export default function DeckSelector({
  title,
  subtitle,
  sections,
  masteredCountIn,
  onPick,            // (deck) => void
  onStudyAll,        // () => void
  onReview,          // () => void
  reviewCount,       // number of mastered cards available
  totalCount,        // total cards in this mode
}) {
  const [openKeys, setOpenKeys] = useState(
    () => new Set(sections.length > 0 ? [sections[0].key] : []),
  )

  const toggle = (key) => {
    setOpenKeys((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-2 pb-28">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-ink">{title}</h2>
        {subtitle && <p className="text-sm text-ink-soft mt-1">{subtitle}</p>}
      </div>

      {/* Study all */}
      {onStudyAll && (
        <button
          onClick={onStudyAll}
          className="w-full mb-3 h-14 rounded-2xl bg-gradient-to-r from-sakura-deep to-lavender-deep text-white font-semibold shadow-md active:scale-[0.99] transition"
        >
          ✨ Study all {totalCount} cards
        </button>
      )}

      {/* Review mastered */}
      {onReview && (
        <button
          onClick={reviewCount > 0 ? onReview : undefined}
          disabled={reviewCount === 0}
          className={`w-full mb-4 h-14 rounded-2xl font-semibold border transition ${
            reviewCount === 0
              ? 'bg-white/50 border-white text-ink-soft/60 cursor-not-allowed'
              : 'bg-white/90 border-mint-deep/40 text-mint-deep shadow-sm active:scale-[0.99]'
          }`}
        >
          ★ Review {reviewCount} mastered card{reviewCount === 1 ? '' : 's'}
        </button>
      )}

      {/* Accordion sections */}
      <div className="grid gap-3">
        {sections.map((section) => {
          const cards =
            section.type === 'group'
              ? section.decks.flatMap((d) => d.cards)
              : section.cards
          const known = masteredCountIn(cards)
          const total = cards.length
          const isOpen = openKeys.has(section.key)
          const headerColor =
            known === total
              ? 'bg-mint-deep'
              : known > 0
              ? 'bg-sakura-deep'
              : 'bg-lavender-deep/60'

          return (
            <div
              key={section.key}
              className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-sm border border-white overflow-hidden"
            >
              <button
                onClick={() => toggle(section.key)}
                className="w-full text-left p-4 active:scale-[0.99] transition"
                aria-expanded={isOpen}
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`text-ink-soft text-xs transition-transform duration-200 ${
                        isOpen ? 'rotate-90' : ''
                      }`}
                      aria-hidden="true"
                    >
                      ▶
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-ink truncate">{section.label}</div>
                      {section.sub && (
                        <div className="text-xs text-ink-soft mt-0.5">{section.sub}</div>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-ink-soft tabular-nums whitespace-nowrap">
                    {known}/{total}
                  </div>
                </div>
                <ProgressBar value={known} max={total} color={headerColor} />
              </button>

              {isOpen && (
                <div className="px-3 pb-3 pt-1">
                  {section.type === 'group' ? (
                    <DeckList decks={section.decks} masteredCountIn={masteredCountIn} onPick={onPick} />
                  ) : (
                    <PhrasePreview section={section} onPick={onPick} />
                  )}
                </div>
              )}
            </div>
          )
        })}
        {sections.length === 0 && (
          <div className="text-center text-ink-soft py-10 text-sm">No decks here yet.</div>
        )}
      </div>
    </div>
  )
}

function DeckList({ decks, masteredCountIn, onPick }) {
  return (
    <div className="grid gap-2">
      {decks.map((deck) => {
        const known = masteredCountIn(deck.cards)
        const total = deck.cards.length
        return (
          <button
            key={deck.key}
            onClick={() => onPick(deck)}
            className="text-left rounded-xl bg-cream/80 p-3 active:scale-[0.99] transition border border-white"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="text-sm font-semibold text-ink truncate">{deck.label}</div>
              <div className="text-xs text-ink-soft tabular-nums whitespace-nowrap">
                {known}/{total}
              </div>
            </div>
            <ProgressBar
              value={known}
              max={total}
              color={known === total ? 'bg-mint-deep' : known > 0 ? 'bg-sakura-deep' : 'bg-lavender-deep/60'}
              height="h-1.5"
            />
          </button>
        )
      })}
    </div>
  )
}

function PhrasePreview({ section, onPick }) {
  return (
    <div>
      <button
        onClick={() => onPick({ key: section.key, label: section.label, cards: section.cards })}
        className="w-full mb-3 h-11 rounded-xl bg-sakura-deep text-white text-sm font-semibold active:scale-[0.99] transition"
      >
        Study these {section.cards.length} phrases
      </button>
      <ul className="space-y-2">
        {section.cards.map((card) => (
          <li key={card.id} className="rounded-xl bg-cream/80 px-3 py-2 border border-white">
            <div className="font-jp text-sm font-semibold text-ink leading-snug">{card.japanese}</div>
            <div className="text-[11px] text-ink-soft/80 italic mt-0.5">{card.reading}</div>
            <div className="text-xs text-ink-soft mt-0.5">{card.english}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
