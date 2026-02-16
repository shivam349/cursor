import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './AdminLayout.css'

export default function AdminLayout() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <Link to="/admin" className="admin-logo">Admin</Link>
        </div>
        <nav className="admin-nav">
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/products">Products</Link>
          <Link to="/admin/products/new">Add product</Link>
        </nav>
        <div className="admin-sidebar-footer">
          <Link to="/">← Back to shop</Link>
          <span className="admin-user">{user?.email}</span>
          <button type="button" className="btn btn-secondary" onClick={() => { signOut(); navigate('/'); }}>
            Sign out
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}
