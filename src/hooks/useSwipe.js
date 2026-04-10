import { useRef } from 'react'

const SWIPE_THRESHOLD = 50 // px
const MAX_VERTICAL = 80 // px — reject mostly-vertical drags

export function useSwipe({ onSwipeLeft, onSwipeRight, onTap } = {}) {
  const start = useRef(null)
  const moved = useRef(false)

  const handlers = {
    onTouchStart: (e) => {
      const t = e.touches[0]
      start.current = { x: t.clientX, y: t.clientY, time: Date.now() }
      moved.current = false
    },
    onTouchMove: (e) => {
      if (!start.current) return
      const t = e.touches[0]
      const dx = t.clientX - start.current.x
      const dy = t.clientY - start.current.y
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved.current = true
    },
    onTouchEnd: (e) => {
      if (!start.current) return
      const t = e.changedTouches[0]
      const dx = t.clientX - start.current.x
      const dy = t.clientY - start.current.y
      const absX = Math.abs(dx)
      const absY = Math.abs(dy)

      if (absX > SWIPE_THRESHOLD && absY < MAX_VERTICAL && absX > absY) {
        if (dx < 0) onSwipeLeft && onSwipeLeft()
        else onSwipeRight && onSwipeRight()
      } else if (!moved.current) {
        onTap && onTap()
      }
      start.current = null
      moved.current = false
    },
  }

  return handlers
}
