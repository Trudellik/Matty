// Shared card-grid layout for the Signe matching games (colors, animals, fruits, numbers).
import { useState, useEffect } from 'react'

/**
 * Cards per level is pairs × card types. Each level must have more cards than the one
 * before, so pairs grow 6 → 10 → 12 (with two types: 3×4, 4×5, 4×6).
 */
export const CARD_LEVEL_PAIRS = { easy: 6, medium: 10, hard: 12 }

/**
 * Splits `count` cards into a short side × long side, as close to square as possible
 * while never square (so the grid always has a clear orientation). Falls back to a
 * square only when no other split exists.
 */
function sides(count) {
  let best = null
  for (let short = 2; short * short < count; short++) {
    if (count % short === 0) best = { short, long: count / short }   // last hit = closest to square
  }
  if (best) return best
  const root = Math.round(Math.sqrt(count))
  return root * root === count ? { short: root, long: root } : { short: 1, long: count }
}

/**
 * Columns/rows for `count` cards in the current frame: the long side runs along the
 * frame's longer edge, so landscape has fewer rows than columns and portrait the reverse.
 */
export function cardGridDims(count, isLandscape) {
  const { short, long } = sides(count)
  return isLandscape ? { cols: long, rows: short } : { cols: short, rows: long }
}

/** True while the window is wider than it is tall; updates on resize/rotation. */
export function useIsLandscape() {
  const get = () => window.innerWidth > window.innerHeight
  const [isLandscape, setIsLandscape] = useState(get)
  useEffect(() => {
    const onResize = () => setIsLandscape(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return isLandscape
}
