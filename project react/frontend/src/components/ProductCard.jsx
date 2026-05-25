import { useStore } from '../hooks/useStore.jsx'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product }) {
  const { state, dispatch } = useStore()
  const navigate = useNavigate()
  const inWishlist = state.wishlist.some((item) => item.id === product.id)

  const addToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: product })
  }

  const buyNow = () => {
    dispatch({ type: 'ADD_TO_CART', payload: product })
    navigate('/cart')
  }

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <img src={product.imageUrl} alt={product.name} className="h-64 w-full object-cover" />
      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-slate-900">{product.name}</h3>
          <button
            type="button"
            className={`text-xl ${inWishlist ? 'text-rose-500' : 'text-slate-300'}`}
            onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', payload: product })}
            aria-label="wishlist"
          >
            {inWishlist ? '♥' : '♡'}
          </button>
        </div>
        <p className="text-sm text-slate-600">{product.khmerDescription}</p>
        <p className="text-sm text-slate-500">ក្រុមអាយុ: {product.ageCategory}</p>
        <p className="font-semibold text-indigo-600">
          ${product.priceUsd} / ៛{product.priceKhr.toLocaleString()}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="flex-1 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            onClick={addToCart}
          >
            បន្ថែមទៅកន្ត្រក
          </button>
          <button
            type="button"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            onClick={buyNow}
          >
            ទិញឥឡូវ
          </button>
        </div>
      </div>
    </article>
  )
}
