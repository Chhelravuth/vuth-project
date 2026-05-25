import { useState } from 'react'
import { createOrder } from '../api/client.js'
import { useStore } from '../hooks/useStore.jsx'

export default function CartPage() {
  const { state, dispatch, cartTotal } = useStore()
  const [customerName, setCustomerName] = useState('')
  const [contact, setContact] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const placeOrder = async () => {
    if (!state.cart.length) return

    try {
      setLoading(true)
      setMessage('')
      const payload = {
        customerName,
        contact,
        items: state.cart.map((item) => ({
          productId: item.id,
          quantity: item.qty,
        })),
      }
      const savedOrder = await createOrder(payload)
      dispatch({ type: 'CHECKOUT', payload: savedOrder })
      setCustomerName('')
      setContact('')
      setMessage('បញ្ជាទិញជោគជ័យ')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-2xl font-bold text-slate-900">កន្ត្រកទិញទំនិញ</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="ឈ្មោះអតិថិជន"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="លេខទំនាក់ទំនង"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
        </div>
        <div className="mt-4 space-y-3">
          {state.cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-slate-600">
                  ${item.priceUsd} x {item.qty}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded bg-slate-200 px-2 py-1 text-xs"
                    onClick={() => dispatch({ type: 'DECREASE_QTY', payload: item.id })}
                  >
                    -
                  </button>
                  <span className="text-xs text-slate-500">ចំនួន: {item.qty}</span>
                  <button
                    type="button"
                    className="rounded bg-slate-200 px-2 py-1 text-xs"
                    onClick={() => dispatch({ type: 'INCREASE_QTY', payload: item.id })}
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                type="button"
                className="rounded-lg bg-rose-100 px-3 py-1 text-sm text-rose-700"
                onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
              >
                លុប
              </button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <p className="font-semibold">សរុប: ${cartTotal.toFixed(2)}</p>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
              onClick={() => dispatch({ type: 'CLEAR_CART' })}
              disabled={!state.cart.length}
            >
              សម្អាតកន្ត្រក
            </button>
            <button
              type="button"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
              disabled={loading || !customerName || !contact}
              onClick={placeOrder}
            >
              {loading ? 'កំពុងដំណើរការ...' : 'បញ្ជាទិញ'}
            </button>
          </div>
        </div>
        {message ? <p className="mt-2 text-sm text-slate-700">{message}</p> : null}
      </div>
    </main>
  )
}
