import { useEffect, useMemo, useReducer } from 'react'
import { fetchProducts } from '../api/client.js'
import { demoProducts } from '../data/products.js'
import { StoreContext } from './storeContextInstance.jsx'

const initialState = {
  products: [],
  cart: [],
  wishlist: [],
  orders: [],
  filters: { search: '', ageCategory: '', category: '' },
  adminToken: localStorage.getItem('adminToken') || '',
  loading: false,
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, loading: false }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } }
    case 'ADD_TO_CART': {
      const existing = state.cart.find((item) => item.id === action.payload.id)
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item,
          ),
        }
      }
      return { ...state, cart: [...state.cart, { ...action.payload, qty: 1 }] }
    }
    case 'INCREASE_QTY':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload ? { ...item, qty: item.qty + 1 } : item,
        ),
      }
    case 'DECREASE_QTY':
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.payload ? { ...item, qty: Math.max(item.qty - 1, 1) } : item,
          )
          .filter((item) => item.qty > 0),
      }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((item) => item.id !== action.payload) }
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.some((item) => item.id === action.payload.id)
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter((item) => item.id !== action.payload.id)
          : [...state.wishlist, action.payload],
      }
    }
    case 'CHECKOUT':
      return { ...state, orders: [...state.orders, action.payload], cart: [] }
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    case 'CLEAR_WISHLIST':
      return { ...state, wishlist: [] }
    case 'SET_ADMIN_TOKEN':
      return { ...state, adminToken: action.payload }
    case 'ADD_PRODUCT':
      return { ...state, products: [action.payload, ...state.products] }
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        ),
      }
    case 'DELETE_PRODUCT':
      return { ...state, products: state.products.filter((item) => item.id !== action.payload) }
    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    async function loadProducts() {
      dispatch({ type: 'SET_LOADING', payload: true })
      try {
        const result = await fetchProducts(state.filters)
        dispatch({ type: 'SET_PRODUCTS', payload: result })
      } catch {
        const filtered = demoProducts.filter((product) => {
          const matchSearch = state.filters.search
            ? `${product.name} ${product.khmerDescription}`
                .toLowerCase()
                .includes(state.filters.search.toLowerCase())
            : true
          const matchAge = state.filters.ageCategory
            ? product.ageCategory === state.filters.ageCategory
            : true
          const matchCategory = state.filters.category
            ? product.category === state.filters.category
            : true
          return matchSearch && matchAge && matchCategory
        })
        dispatch({ type: 'SET_PRODUCTS', payload: filtered })
      }
    }
    loadProducts()
  }, [state.filters])

  const cartTotal = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.priceUsd * item.qty, 0),
    [state.cart],
  )

  const setAdminToken = (token) => {
    localStorage.setItem('adminToken', token)
    dispatch({ type: 'SET_ADMIN_TOKEN', payload: token })
  }

  const value = {
    state,
    dispatch,
    cartTotal,
    setAdminToken,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
