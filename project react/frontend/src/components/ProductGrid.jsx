import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ products, loading }) {
  if (loading) {
    return <p className="rounded-xl bg-white p-4 text-center text-slate-600">កំពុងផ្ទុកផលិតផល...</p>
  }

  if (!products.length) {
    return <p className="rounded-xl bg-white p-4 text-center text-slate-600">មិនមានទិន្នន័យ</p>
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
