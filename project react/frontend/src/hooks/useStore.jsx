import { useContext } from 'react'
import { StoreContext } from '../context/storeContextInstance.jsx'

export function useStore() {
  return useContext(StoreContext)
}
