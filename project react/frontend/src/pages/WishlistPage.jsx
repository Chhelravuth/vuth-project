import ProductGrid from '../components/ProductGrid.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function WishlistPage() {
  const { state, dispatch } = useStore()

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">បញ្ជីទិញ</h2>
        <button
          type="button"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700"
          onClick={() => dispatch({ type: 'CLEAR_WISHLIST' })}
          disabled={!state.wishlist.length}
        >
          សម្អាតបញ្ជីទិញ
        </button>
      </div>
      <ProductGrid products={state.wishlist} loading={false} />
    </main>
  )
}
