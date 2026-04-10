import { useEffect, useRef, useState } from 'react'
import { useSwipe } from '../hooks/useSwipe.js'

export default function FlashCard({
  card,
  index,
  total,
  direction,        // 'jp-en' | 'en-jp'
  showRomaji,
  isMastered,
  onNext,
  onPrev,
  onKnown,
  onLearning,
}) {
  const [flipped, setFlipped] = useState(false)
  const [sparkleKey, setSparkleKey] = useState(0)
  const [swipeOut, setSwipeOut] = useState(null) // 'left' | 'right' | null
  const transitionGuard = useRef(false)

  // Reset flip whenever the card changes.
  useEffect(() => {
    setFlipped(false)
    setSwipeOut(null)
    transitionGuard.current = false
  }, [card.id])

  const tap = () => setFlipped((f) => !f)

  const animateOut = (dir, after) => {
    if (transitionGuard.current) return
    transitionGuard.current = true
    setSwipeOut(dir)
    setTimeout(() => {
      after && after()
    }, 280)
  }

  const handleNext = () => animateOut('left', onNext)
  const handlePrev = () => animateOut('right', onPrev)

  const handleKnown = () => {
    onKnown && onKnown()
    setSparkleKey((k) => k + 1)
    animateOut('left', onNext)
  }
  const handleLearning = () => {
    onLearning && onLearning()
    animateOut('left', onNext)
  }

  const swipeHandlers = useSwipe({
    onSwipeLeft: handleNext,
    onSwipeRight: handlePrev,
    onTap: tap,
  })

  // Front / back content depends on direction.
  const frontJapanese = direction === 'jp-en'
  const front = frontJapanese
    ? { main: card.japanese, sub: showRomaji ? card.reading : null, jp: true }
    : { main: card.english, sub: null, jp: false }
  const back = frontJapanese
    ? { main: card.english, sub: card.reading, jp: false }
    : { main: card.japanese, sub: card.reading, jp: true }

  return (
    <div className="flex flex-col items-center w-full">
      {/* Progress strip */}
      <div className="w-full max-w-md px-1 mb-3 flex items-center gap-3">
        <div className="flex-1 h-2 rounded-full bg-white/70 overflow-hidden">
          <div
            className="h-full bg-sakura-deep transition-all duration-300"
            style={{ width: `${total ? ((index + 1) / total) * 100 : 0}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-ink-soft tabular-nums">
          {index + 1}/{total}
        </span>
      </div>

      {/* Card */}
      <div className="flip-scene w-full max-w-md aspect-[3/4] relative select-none">
        <div
          {...swipeHandlers}
          onClick={tap}
          className={`flip-card card-swipe ${flipped ? 'is-flipped' : ''} ${
            swipeOut === 'left' ? 'swipe-out-left' : swipeOut === 'right' ? 'swipe-out-right' : ''
          }`}
        >
          {/* Front */}
          <CardFace
            main={front.main}
            sub={front.sub}
            jp={front.jp}
            badge={`Ch ${card.chapter ?? ''} · ${card.category}`}
            mastered={isMastered}
          />
          {/* Back */}
          <CardFace
            back
            main={back.main}
            sub={back.sub}
            jp={back.jp}
            badge="Tap to flip back"
            mastered={isMastered}
            notes={card.notes}
          />
          {/* Sparkle layer */}
          {sparkleKey > 0 && (
            <span key={sparkleKey} className="sparkle" aria-hidden="true">✨</span>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="w-full max-w-md mt-5 grid grid-cols-2 gap-3">
        <button
          onClick={handleLearning}
          className="h-14 rounded-2xl bg-white/80 border border-lavender/60 text-ink font-semibold shadow-sm active:scale-[0.98] transition"
        >
          ↻ Still learning
        </button>
        <button
          onClick={handleKnown}
          className="h-14 rounded-2xl bg-mint-deep text-white font-semibold shadow-sm active:scale-[0.98] transition"
        >
          ✓ Know it
        </button>
      </div>

      {/* Nav row (small) */}
      <div className="w-full max-w-md mt-3 flex items-center justify-between text-sm text-ink-soft">
        <button onClick={handlePrev} className="px-3 py-2 rounded-xl active:bg-white/60">← Prev</button>
        <span className="font-semibold">{isMastered ? '★ Mastered' : 'Learning'}</span>
        <button onClick={handleNext} className="px-3 py-2 rounded-xl active:bg-white/60">Next →</button>
      </div>
    </div>
  )
}

function CardFace({ main, sub, jp, badge, back, mastered, notes }) {
  return (
    <div
      className={`flip-face ${back ? 'flip-back' : ''} flex flex-col items-center justify-center px-6 py-8 text-center
        ${back
          ? 'bg-gradient-to-br from-lavender via-white to-mint shadow-[0_20px_60px_-25px_rgba(122,106,130,0.4)]'
          : 'bg-gradient-to-br from-sakura via-white to-butter shadow-[0_20px_60px_-25px_rgba(247,168,196,0.5)]'}
      `}
    >
      <div className="absolute top-4 left-4 text-[11px] font-semibold uppercase tracking-wider text-ink-soft/80 bg-white/60 px-2.5 py-1 rounded-full">
        {badge}
      </div>
      {mastered && (
        <div className="absolute top-4 right-4 text-yellow-500 text-lg" aria-label="mastered">★</div>
      )}

      <div
        className={`${jp ? 'font-jp' : ''} ${
          jp ? 'text-[clamp(2.4rem,9vw,3.6rem)]' : 'text-[clamp(1.8rem,6.5vw,2.6rem)]'
        } font-bold leading-tight text-ink`}
      >
        {main}
      </div>
      {sub && (
        <div className="mt-4 text-base sm:text-lg text-ink-soft italic">{sub}</div>
      )}
      {notes && (
        <div className="mt-5 max-w-[80%] text-xs text-ink-soft bg-white/60 rounded-xl px-3 py-2">
          {notes}
        </div>
      )}
    </div>
  )
}
