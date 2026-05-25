import ProductGrid from '../components/ProductGrid.jsx'
import SearchFilterBar from '../components/SearchFilterBar.jsx'
import { useStore } from '../hooks/useStore.jsx'

export default function HomePage() {
  const { state } = useStore()

  return (
    <main className="mx-auto max-w-7xl space-y-4 px-4 py-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">រ៉ាវុធ លក់សម្លៀកបំពាក់</h1>
        <p className="mt-2 text-slate-600">
          ផលិតផលគុណភាពខ្ពស់សម្រាប់ មនុស្សគ្រប់វ័យ (100+ មុខទំនិញ)
        </p>
      </section>
      <SearchFilterBar />
      <ProductGrid products={state.products} loading={state.loading} />
    </main>
  )
}
