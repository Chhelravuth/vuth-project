import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../hooks/useStore.jsx'

export default function Navbar() {
  const { state } = useStore()
  const location = useLocation()
  const linkClass = (path) =>
    `rounded-lg px-3 py-2 text-sm font-medium ${location.pathname === path ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-200'}`

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-semibold text-slate-900">
          រ៉ាវុធ - ហាងសម្លៀកបំពាក់
        </Link>
        <div className="flex items-center gap-2">
          <Link to="/" className={linkClass('/')}>
            ទំព័រដើម
          </Link>
          <Link to="/cart" className={linkClass('/cart')}>
            កន្ត្រក ({state.cart.length})
          </Link>
          <Link to="/wishlist" className={linkClass('/wishlist')}>
            បញ្ជីចិត្ត ({state.wishlist.length})
          </Link>
          <Link to="/admin/login" className={linkClass('/admin/login')}>
            គ្រប់គ្រង
          </Link>
        </div>
      </nav>
    </header>
  )
}
