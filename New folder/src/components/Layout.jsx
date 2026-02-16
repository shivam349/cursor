import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import './Layout.css'

export default function Layout() {
  const { user, signOut, isAdmin } = useAuth()
  const { itemCount } = useCart()
  const navigate = useNavigate()

  const handleSignOut = () => {
    signOut()
    navigate('/')
  }

  return (
    <div className="layout">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">Shop</Link>
          <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/cart" className="cart-link">
              Cart {itemCount > 0 && <span className="badge">{itemCount}</span>}
            </Link>
            {user ? (
              <span className="user-menu">
                <span className="user-email">{user.email}</span>
                {isAdmin && (
                  <Link to="/admin" className="admin-link">Admin</Link>
                )}
                <button type="button" className="btn btn-secondary" onClick={handleSignOut}>
                  Sign out
                </button>
              </span>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/signup" className="btn btn-primary">Sign up</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Shop. E‑commerce with Firebase.</p>
        </div>
      </footer>
    </div>
  )
}
