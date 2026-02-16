import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { collection, getDocs, query, orderBy, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../../firebase'
import './Admin.css'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    if (!db) return
    const q = query(
      collection(db, 'products'),
      orderBy('createdAt', 'desc')
    )
    const snap = await getDocs(q)
    setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  }

  useEffect(() => {
    fetchProducts().finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id, name) => {
    if (!db) return
    if (!window.confirm(`Delete "${name}"?`)) return
    try {
      await deleteDoc(doc(db, 'products', id))
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      alert(err.message || 'Failed to delete')
    }
  }

  if (loading) return <p className="admin-loading">Loading products…</p>

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-page-title">Products</h1>
        <Link to="/admin/products/new" className="btn btn-primary">Add product</Link>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={4}>No products. <Link to="/admin/products/new">Add one</Link></td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt="" className="admin-thumb" />
                    ) : (
                      <span className="admin-no-img">—</span>
                    )}
                  </td>
                  <td>{p.name}</td>
                  <td>${Number(p.price).toFixed(2)}</td>
                  <td>
                    <Link to={`/admin/products/edit/${p.id}`} className="btn btn-secondary" style={{ marginRight: '0.5rem' }}>
                      Edit
                    </Link>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => handleDelete(p.id, p.name)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
