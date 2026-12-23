import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** False while matching prerendered HTML, true afterwards. Lets URL-dependent state start safely. */
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false)
