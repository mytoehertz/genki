import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'genki-cards-progress-v1'

const defaultState = {
  // mastered: { [cardId]: true }
  mastered: {},
  // streak tracking
  lastStudyDate: null, // YYYY-MM-DD
  streak: 0,
  // preferences
  prefs: {
    showRomaji: true,
    direction: 'jp-en', // 'jp-en' | 'en-jp'
    darkMode: false,
  },
}

function loadState() {
  if (typeof window === 'undefined') return defaultState
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return {
      ...defaultState,
      ...parsed,
      mastered: parsed.mastered || {},
      prefs: { ...defaultState.prefs, ...(parsed.prefs || {}) },
    }
  } catch {
    return defaultState
  }
}

function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* ignore quota errors */
  }
}

function todayKey() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function daysBetween(a, b) {
  if (!a || !b) return Infinity
  const da = new Date(a + 'T00:00:00')
  const db = new Date(b + 'T00:00:00')
  return Math.round((db - da) / 86400000)
}

export function useStudyProgress() {
  const [state, setState] = useState(() => loadState())

  useEffect(() => {
    saveState(state)
  }, [state])

  const isMastered = useCallback((id) => !!state.mastered[id], [state.mastered])

  const markKnown = useCallback((id) => {
    setState((s) => {
      if (s.mastered[id]) return s
      return { ...s, mastered: { ...s.mastered, [id]: true } }
    })
  }, [])

  const markLearning = useCallback((id) => {
    setState((s) => {
      if (!s.mastered[id]) return s
      const next = { ...s.mastered }
      delete next[id]
      return { ...s, mastered: next }
    })
  }, [])

  const touchStreak = useCallback(() => {
    setState((s) => {
      const today = todayKey()
      if (s.lastStudyDate === today) return s
      const gap = daysBetween(s.lastStudyDate, today)
      const nextStreak = gap === 1 ? s.streak + 1 : 1
      return { ...s, lastStudyDate: today, streak: nextStreak }
    })
  }, [])

  const setPref = useCallback((key, value) => {
    setState((s) => ({ ...s, prefs: { ...s.prefs, [key]: value } }))
  }, [])

  const togglePref = useCallback((key) => {
    setState((s) => ({ ...s, prefs: { ...s.prefs, [key]: !s.prefs[key] } }))
  }, [])

  const resetProgress = useCallback(() => {
    setState((s) => ({ ...defaultState, prefs: s.prefs }))
  }, [])

  const masteredCountIn = useCallback(
    (cards) => cards.reduce((n, c) => (state.mastered[c.id] ? n + 1 : n), 0),
    [state.mastered],
  )

  return {
    mastered: state.mastered,
    streak: state.streak,
    lastStudyDate: state.lastStudyDate,
    prefs: state.prefs,
    isMastered,
    markKnown,
    markLearning,
    touchStreak,
    setPref,
    togglePref,
    resetProgress,
    masteredCountIn,
  }
}
