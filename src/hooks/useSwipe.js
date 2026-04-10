import { useRef } from 'react'

const SWIPE_THRESHOLD = 50 // px
const MAX_VERTICAL = 80 // px — reject mostly-vertical drags

/**
 * Touch swipe detector. Only handles swipe gestures — taps are intentionally
 * NOT reported here. Let the native `onClick` event handle taps so that
 * mouse + touch users get one consistent path with no double-fire.
 *
 * When a swipe is detected we call preventDefault on touchend, which
 * suppresses the synthetic click that would otherwise fire ~300ms later.
 */
export function useSwipe({ onSwipeLeft, onSwipeRight } = {}) {
  const start = useRef(null)

  const handlers = {
    onTouchStart: (e) => {
      const t = e.touches[0]
      start.current = { x: t.clientX, y: t.clientY, time: Date.now() }
    },
    onTouchEnd: (e) => {
      if (!start.current) return
      const t = e.changedTouches[0]
      const dx = t.clientX - start.current.x
      const dy = t.clientY - start.current.y
      const absX = Math.abs(dx)
      const absY = Math.abs(dy)
      start.current = null

      if (absX > SWIPE_THRESHOLD && absY < MAX_VERTICAL && absX > absY) {
        // Block the synthetic click that follows a touch.
        if (e.cancelable) e.preventDefault()
        if (dx < 0) onSwipeLeft && onSwipeLeft()
        else onSwipeRight && onSwipeRight()
      }
    },
  }

  return handlers
}
