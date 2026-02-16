import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Admin.css'

export default function AdminDashboard() {
  const { user } = useAuth()

  return (
    <div>
      <h1 className="admin-page-title">Dashboard</h1>
      <p className="admin-welcome">Welcome, {user?.email}</p>
      <div className="admin-cards">
        <Link to="/admin/products" className="admin-card">
          <h3>Products</h3>
          <p>Create, edit, and delete products</p>
        </Link>
        <Link to="/admin/products/new" className="admin-card">
          <h3>Add product</h3>
          <p>Add a new product to the store</p>
        </Link>
      </div>
    </div>
  )
}
