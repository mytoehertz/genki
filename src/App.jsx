import { useEffect, useMemo, useState, useCallback } from 'react'
import { words } from './data/words.js'
import { phrases } from './data/phrases.js'
import { useStudyProgress } from './hooks/useStudyProgress.js'
import FlashCard from './components/FlashCard.jsx'
import DeckSelector from './components/DeckSelector.jsx'
import SessionSummary from './components/SessionSummary.jsx'
import Navigation from './components/Navigation.jsx'
import Settings from './components/Settings.jsx'

export default function App() {
  const [mode, setMode] = useState('words') // 'words' | 'phrases'
  const [activeDeck, setActiveDeck] = useState(null) // { key, label, cards } or null
  const [cardOrder, setCardOrder] = useState([])     // shuffled card ids
  const [cardIndex, setCardIndex] = useState(0)
  const [sessionStats, setSessionStats] = useState({ reviewed: 0, newlyLearned: 0 })
  const [showSummary, setShowSummary] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const progress = useStudyProgress()

  // ----- Sync dark mode class to <html> -----
  useEffect(() => {
    const root = document.documentElement
    if (progress.prefs.darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', progress.prefs.darkMode ? '#16101e' : '#fef6fb')
  }, [progress.prefs.darkMode])

  // ----- Build accordion sections for the selector -----
  // Words: one accordion per chapter, expanding to category decks.
  const wordSections = useMemo(() => {
    const byChapter = new Map()
    for (const c of words) {
      if (!byChapter.has(c.chapter)) byChapter.set(c.chapter, new Map())
      const catMap = byChapter.get(c.chapter)
      if (!catMap.has(c.category)) catMap.set(c.category, [])
      catMap.get(c.category).push(c)
    }
    return Array.from(byChapter.entries())
      .sort(([a], [b]) => a - b)
      .map(([chapter, catMap]) => ({
        type: 'group',
        key: `ch${chapter}`,
        label: `Chapter ${chapter}`,
        sub: `${Array.from(catMap.values()).reduce((n, arr) => n + arr.length, 0)} cards`,
        decks: Array.from(catMap.entries()).map(([category, cards]) => ({
          key: `ch${chapter}-${category}`,
          label: category,
          cards,
        })),
      }))
  }, [])

  // Phrases: one accordion per category, expanding to a study CTA + preview.
  const phraseSections = useMemo(() => {
    const byCategory = new Map()
    for (const c of phrases) {
      if (!byCategory.has(c.category)) byCategory.set(c.category, [])
      byCategory.get(c.category).push(c)
    }
    return Array.from(byCategory.entries()).map(([category, cards]) => ({
      type: 'deck',
      key: category,
      label: category,
      cards,
    }))
  }, [])

  // ----- Counts for Study-all and Review buttons -----
  const totalCount = mode === 'words' ? words.length : phrases.length
  const masteredCardsForMode = useMemo(() => {
    const all = mode === 'words' ? words : phrases
    return all.filter((c) => progress.isMastered(c.id))
  }, [mode, progress.mastered, progress.isMastered])
  const reviewCount = masteredCardsForMode.length

  // ----- Deck lifecycle -----
  const startDeck = useCallback((deck) => {
    const ids = shuffle(deck.cards.map((c) => c.id))
    setActiveDeck(deck)
    setCardOrder(ids)
    setCardIndex(0)
    setSessionStats({ reviewed: 0, newlyLearned: 0 })
    setShowSummary(false)
    progress.touchStreak()
  }, [progress])

  const startStudyAll = useCallback(() => {
    const all = mode === 'words' ? words : phrases
    if (all.length === 0) return
    startDeck({
      key: `${mode}-all`,
      label: mode === 'words' ? 'All Words' : 'All Phrases',
      cards: all,
    })
  }, [mode, startDeck])

  const startReview = useCallback(() => {
    if (masteredCardsForMode.length === 0) return
    startDeck({
      key: `${mode}-review`,
      label: `Review · ${mode === 'words' ? 'Words' : 'Phrases'}`,
      cards: masteredCardsForMode,
    })
  }, [mode, masteredCardsForMode, startDeck])

  const exitDeck = useCallback(() => {
    setActiveDeck(null)
    setShowSummary(false)
  }, [])

  // ----- Resolve current card from order/index -----
  const cardLookup = useMemo(() => {
    const m = new Map()
    if (activeDeck) for (const c of activeDeck.cards) m.set(c.id, c)
    return m
  }, [activeDeck])

  const currentCard = activeDeck && cardOrder[cardIndex]
    ? cardLookup.get(cardOrder[cardIndex])
    : null

  // ----- Navigation handlers -----
  const finishDeck = useCallback(() => {
    setShowSummary(true)
  }, [])

  const next = useCallback(() => {
    setSessionStats((s) => ({ ...s, reviewed: s.reviewed + 1 }))
    setCardIndex((i) => {
      if (i + 1 >= cardOrder.length) {
        // Defer summary state to next tick so the swipe-out animation finishes.
        setTimeout(finishDeck, 50)
        return i
      }
      return i + 1
    })
  }, [cardOrder.length, finishDeck])

  const prev = useCallback(() => {
    setCardIndex((i) => Math.max(0, i - 1))
  }, [])

  const handleKnown = useCallback(() => {
    if (!currentCard) return
    if (!progress.isMastered(currentCard.id)) {
      setSessionStats((s) => ({ ...s, newlyLearned: s.newlyLearned + 1 }))
    }
    progress.markKnown(currentCard.id)
  }, [currentCard, progress])

  const handleLearning = useCallback(() => {
    if (!currentCard) return
    progress.markLearning(currentCard.id)
  }, [currentCard, progress])

  // ----- Mode reset on switch -----
  useEffect(() => {
    setActiveDeck(null)
    setShowSummary(false)
  }, [mode])

  // ----- Keyboard nav (desktop) -----
  useEffect(() => {
    if (!activeDeck || showSummary) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === ' ') {
        e.preventDefault()
        // The flip is internal to FlashCard; simulate a tap by dispatching click on body of card.
        const el = document.querySelector('.flip-card')
        if (el) el.click()
      } else if (e.key.toLowerCase() === 'k') {
        handleKnown()
        next()
      } else if (e.key.toLowerCase() === 'l') {
        handleLearning()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeDeck, showSummary, next, prev, handleKnown, handleLearning])

  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header
        onSettings={() => setShowSettings(true)}
        mode={mode}
        onModeChange={setMode}
        streak={progress.streak}
        showBack={!!activeDeck}
        onBack={exitDeck}
      />

      <main className="flex-1 w-full flex flex-col items-center pt-2">
        {!activeDeck && (
          <DeckSelector
            title={mode === 'words' ? 'Genki Vocab' : 'Practical Phrases'}
            subtitle={
              mode === 'words'
                ? 'Tap a chapter to see its categories.'
                : 'Tap a category to preview or study.'
            }
            sections={mode === 'words' ? wordSections : phraseSections}
            masteredCountIn={progress.masteredCountIn}
            onPick={startDeck}
            onStudyAll={startStudyAll}
            onReview={startReview}
            reviewCount={reviewCount}
            totalCount={totalCount}
          />
        )}

        {activeDeck && !showSummary && currentCard && (
          <div className="w-full max-w-md px-4 pt-4 pb-32">
            <div className="text-center mb-3">
              <div className="text-xs uppercase tracking-wider font-semibold text-ink-soft">
                Studying
              </div>
              <div className="text-base font-bold text-ink">{activeDeck.label}</div>
            </div>
            <FlashCard
              card={currentCard}
              index={cardIndex}
              total={cardOrder.length}
              direction={progress.prefs.direction}
              showRomaji={progress.prefs.showRomaji}
              isMastered={progress.isMastered(currentCard.id)}
              onNext={next}
              onPrev={prev}
              onKnown={handleKnown}
              onLearning={handleLearning}
            />
          </div>
        )}

        {activeDeck && showSummary && (
          <SessionSummary
            reviewed={sessionStats.reviewed}
            newlyLearned={sessionStats.newlyLearned}
            deckLabel={activeDeck.label}
            onRestart={() => startDeck(activeDeck)}
            onBack={exitDeck}
          />
        )}
      </main>

      <Navigation mode={mode} onChange={setMode} />

      <Settings
        open={showSettings}
        onClose={() => setShowSettings(false)}
        prefs={progress.prefs}
        setPref={progress.setPref}
        onResetProgress={progress.resetProgress}
        streak={progress.streak}
      />
    </div>
  )
}

function Header({ onSettings, streak, showBack, onBack }) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-md bg-cream/70 border-b border-surface/40">
      <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
        {showBack ? (
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-surface/80 flex items-center justify-center text-ink active:scale-95"
            aria-label="Back"
          >
            ←
          </button>
        ) : (
          <div className="w-10" />
        )}
        <div className="flex items-center gap-2">
          <span className="text-xl">🌸</span>
          <h1 className="font-jp text-lg font-bold text-ink">げんきカード</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-sm font-bold text-ink-soft">
            <span>🔥</span>
            <span className="tabular-nums">{streak}</span>
          </div>
          <button
            onClick={onSettings}
            className="w-10 h-10 rounded-full bg-surface/80 flex items-center justify-center text-ink active:scale-95"
            aria-label="Settings"
          >
            ⚙
          </button>
        </div>
      </div>
    </header>
  )
}

// ----- Utils -----
function shuffle(array) {
  const arr = array.slice()
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
