import { useEffect, useState, useSyncExternalStore } from 'react'

const subscribe = (cb: () => void) => {
  addEventListener('hashchange', cb)
  return () => removeEventListener('hashchange', cb)
}

/** Current URL hash without the "#". Empty while prerendering. */
export const useHash = () =>
  useSyncExternalStore(
    subscribe,
    () => location.hash.slice(1),
    () => '',
  )

/** Id of the section crossing the middle of the viewport. */
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState('')
  const key = ids.join()
  useEffect(() => {
    setActive('')
    if (!enabled) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
          else setActive((cur) => (cur === e.target.id ? '' : cur))
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    for (const id of key.split(',')) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [key, enabled])
  return active
}

/** Whether an element is in view below the header. Starts true on the home page. */
export function useOnScreen(id: string, enabled: boolean) {
  const [visible, setVisible] = useState(enabled)
  useEffect(() => {
    const el = enabled ? document.getElementById(id) : null
    if (!el) return setVisible(false)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '-64px 0px 0px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [id, enabled])
  return visible
}
