import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'
import { db } from '../firebase'
import './Shop.css'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!db) {
      setError('Firebase not configured. Add .env with your Firebase config.')
      setLoading(false)
      return
    }
    const fetchProducts = async () => {
      try {
        const q = query(
          collection(db, 'products'),
          orderBy('createdAt', 'desc')
        )
        const snap = await getDocs(q)
        setProducts(
          snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        )
      } catch (err) {
        setError(err.message || 'Failed to load products')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  if (loading) return <div className="container"><p className="loading">Loading products…</p></div>
  if (error) return <div className="container"><p className="error-msg">{error}</p></div>

  return (
    <div className="container">
      <h1 className="page-title">Shop</h1>
      <div className="product-grid">
        {products.length === 0 ? (
          <p className="empty">No products yet. Check back soon.</p>
        ) : (
          products.map((p) => (
            <Link to={`/product/${p.id}`} key={p.id} className="product-card">
              <div className="product-image">
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.name} />
                ) : (
                  <div className="product-image-placeholder">No image</div>
                )}
              </div>
              <div className="product-info">
                <h3>{p.name}</h3>
                <p className="product-price">${Number(p.price).toFixed(2)}</p>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
