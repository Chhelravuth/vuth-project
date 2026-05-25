import { useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import {
  createProduct,
  deleteProduct,
  fetchCategories,
  fetchOrders,
  updateProduct,
} from '../api/client.js'
import { useStore } from '../hooks/useStore.jsx'

const emptyForm = {
  name: '',
  khmerDescription: '',
  ageCategory: 'Adults',
  categoryId: '',
  imageUrl: '',
  priceUsd: 25,
  priceKhr: 102500,
  stock: 10,
}

export default function AdminDashboardPage() {
  const { state, dispatch } = useStore()
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [orders, setOrders] = useState([])
  const [categories, setCategories] = useState([])
  const [message, setMessage] = useState('')

  const isAuthenticated = Boolean(state.adminToken)
  const latestOrders = useMemo(() => [...orders].reverse(), [orders])

  useEffect(() => {
    async function loadData() {
      try {
        const [categoriesData, ordersData] = await Promise.all([
          fetchCategories(),
          fetchOrders(state.adminToken),
        ])
        setCategories(categoriesData)
        setOrders(ordersData)
        if (categoriesData[0]) {
          setForm((prev) => ({ ...prev, categoryId: categoriesData[0].id }))
        }
      } catch (error) {
        setMessage(error.message)
      }
    }
    loadData()
  }, [state.adminToken])

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />

  const submitProduct = async (event) => {
    event.preventDefault()
    const payload = {
      name: form.name,
      khmerDescription: form.khmerDescription,
      ageCategory: form.ageCategory,
      categoryId: Number(form.categoryId),
      imageUrl: form.imageUrl,
      priceUsd: Number(form.priceUsd),
      priceKhr: Number(form.priceKhr),
      stock: Number(form.stock),
    }

    try {
      setMessage('')
      if (editingId) {
        await updateProduct(editingId, payload, state.adminToken)
        dispatch({ type: 'UPDATE_PRODUCT', payload: { ...payload, id: editingId } })
        setEditingId(null)
      } else {
        const created = await createProduct(payload, state.adminToken)
        dispatch({ type: 'ADD_PRODUCT', payload: { ...created, category: '' } })
      }
      setForm({
        ...emptyForm,
        categoryId: categories[0]?.id || '',
      })
    } catch (error) {
      setMessage(error.message)
    }
  }

  const startEdit = (product) => {
    setEditingId(product.id)
    setForm({
      name: product.name,
      khmerDescription: product.khmerDescription,
      ageCategory: product.ageCategory,
      categoryId: product.categoryId,
      imageUrl: product.imageUrl,
      priceUsd: product.priceUsd,
      priceKhr: product.priceKhr,
      stock: product.stock,
    })
  }

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id, state.adminToken)
      dispatch({ type: 'DELETE_PRODUCT', payload: id })
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-2xl font-bold text-slate-900">គ្រប់គ្រងផលិតផល (CRUD)</h2>
        <form className="mt-4 grid gap-3 md:grid-cols-4" onSubmit={submitProduct}>
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="ឈ្មោះផលិតផល"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="ពិពណ៌នាខ្មែរ"
            value={form.khmerDescription}
            onChange={(e) => setForm((prev) => ({ ...prev, khmerDescription: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="រូបភាព URL"
            value={form.imageUrl}
            onChange={(e) => setForm((prev) => ({ ...prev, imageUrl: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            type="number"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm((prev) => ({ ...prev, stock: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            type="number"
            placeholder="USD"
            value={form.priceUsd}
            onChange={(e) => setForm((prev) => ({ ...prev, priceUsd: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            type="number"
            placeholder="KHR"
            value={form.priceKhr}
            onChange={(e) => setForm((prev) => ({ ...prev, priceKhr: e.target.value }))}
            required
          />
          <select
            className="rounded-lg border border-slate-300 px-3 py-2"
            value={form.categoryId}
            onChange={(e) => setForm((prev) => ({ ...prev, categoryId: e.target.value }))}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <select
            className="rounded-lg border border-slate-300 px-3 py-2"
            value={form.ageCategory}
            onChange={(e) => setForm((prev) => ({ ...prev, ageCategory: e.target.value }))}
          >
            <option value="Kids">Kids</option>
            <option value="Teens">Teens</option>
            <option value="Adults">Adults</option>
          </select>
          <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white" type="submit">
            {editingId ? 'កែប្រែ' : 'បន្ថែម'}
          </button>
        </form>
        {message ? <p className="mt-2 text-sm text-rose-600">{message}</p> : null}

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-3 py-2">ឈ្មោះ</th>
                <th className="px-3 py-2">ក្រុមអាយុ</th>
                <th className="px-3 py-2">តម្លៃ</th>
                <th className="px-3 py-2">Stock</th>
                <th className="px-3 py-2">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody>
              {state.products.slice(0, 15).map((product) => (
                <tr key={product.id} className="border-b">
                  <td className="px-3 py-2">{product.name}</td>
                  <td className="px-3 py-2">{product.ageCategory}</td>
                  <td className="px-3 py-2">${product.priceUsd}</td>
                  <td className="px-3 py-2">{product.stock}</td>
                  <td className="flex gap-2 px-3 py-2">
                    <button
                      type="button"
                      className="rounded bg-amber-100 px-2 py-1 text-amber-700"
                      onClick={() => startEdit(product)}
                    >
                      កែ
                    </button>
                    <button
                      type="button"
                      className="rounded bg-rose-100 px-2 py-1 text-rose-700"
                      onClick={() => handleDelete(product.id)}
                    >
                      លុប
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="text-xl font-bold text-slate-900">តារាងតាមដានការបញ្ជាទិញ</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-3 py-2">អតិថិជន</th>
                <th className="px-3 py-2">ទំនាក់ទំនង</th>
                <th className="px-3 py-2">ចំនួនមុខទំនិញ</th>
                <th className="px-3 py-2">សរុប USD</th>
              </tr>
            </thead>
            <tbody>
              {latestOrders.map((order) => (
                <tr key={order.id} className="border-b">
                  <td className="px-3 py-2">{order.customerName}</td>
                  <td className="px-3 py-2">{order.contact}</td>
                  <td className="px-3 py-2">{order.items.length}</td>
                  <td className="px-3 py-2">${order.totalUsd.toFixed(2)}</td>
                </tr>
              ))}
              {!latestOrders.length ? (
                <tr>
                  <td colSpan="4" className="px-3 py-2 text-slate-500">
                    មិនទាន់មានការបញ្ជាទិញ
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
