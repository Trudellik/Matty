import { useState, useEffect, useRef } from 'react'

/**
 * Per-question countdown for lives-mode games. Pairs with GameHeader's drain bar:
 * pass `resetKey` as `timerKey` and `duration` as `timerDuration`.
 *
 *   active     boolean – timer runs only while true (pause during feedback, off in endurance)
 *   duration   number  – seconds per question
 *   resetKey   any     – change it for each new question to restart from `duration`;
 *                        toggling `active` with the same key resumes where it left off
 *   onTimeout  fn      – called once when time runs out
 *
 * Returns seconds left for the current question.
 */
export function useQuestionTimer({ active, duration, resetKey, onTimeout }) {
  const [tick, setTick]  = useState({ key: resetKey, left: duration })
  const onTimeoutRef     = useRef(onTimeout)
  const keyRef           = useRef(resetKey)
  const remainingRef     = useRef(duration)

  useEffect(() => { onTimeoutRef.current = onTimeout })

  useEffect(() => {
    if (!active) return
    if (keyRef.current !== resetKey) {
      keyRef.current       = resetKey
      remainingRef.current = duration
    }
    const id = setInterval(() => {
      remainingRef.current -= 1
      setTick({ key: resetKey, left: remainingRef.current })
      if (remainingRef.current <= 0) {
        clearInterval(id)
        onTimeoutRef.current?.()
      }
    }, 1000)
    return () => clearInterval(id)
  }, [active, resetKey, duration])

  return tick.key === resetKey ? tick.left : duration
}
