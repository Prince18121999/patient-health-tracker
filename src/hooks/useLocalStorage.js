import { useEffect, useState } from 'react'
import { loadState, saveState } from '../utils/storage'

export function useLocalStorage() {
  const [state, setState] = useState(() => loadState())

  useEffect(() => {
    saveState(state)
  }, [state])

  return [state, setState]
}
