import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { doc, getDoc, setDoc, addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../../firebase'
import './Admin.css'

export default function AdminProductForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imageUrl, setImageUrl] = useState('')

  useEffect(() => {
    if (!id || !db) return
    const fetchProduct = async () => {
      try {
        const snap = await getDoc(doc(db, 'products', id))
        if (snap.exists()) {
          const d = snap.data()
          setName(d.name || '')
          setDescription(d.description || '')
          setPrice(String(d.price ?? ''))
          setImageUrl(d.imageUrl || '')
        }
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim()) {
      setError('Name is required')
      return
    }
    const numPrice = parseFloat(price)
    if (isNaN(numPrice) || numPrice < 0) {
      setError('Enter a valid price')
      return
    }
    if (!db) {
      setError('Firebase not configured')
      return
    }
    setSaving(true)
    try {
      let finalImageUrl = imageUrl
      if (imageFile && storage) {
        const storageRef = ref(storage, `products/${id || Date.now()}_${imageFile.name}`)
        await uploadBytes(storageRef, imageFile)
        finalImageUrl = await getDownloadURL(storageRef)
      }
      const data = {
        name: name.trim(),
        description: description.trim() || null,
        price: numPrice,
        imageUrl: finalImageUrl || null,
        updatedAt: serverTimestamp(),
      }
      if (isEdit) {
        await setDoc(doc(db, 'products', id), data, { merge: true })
      } else {
        await addDoc(collection(db, 'products'), {
          ...data,
          createdAt: serverTimestamp(),
        })
      }
      navigate('/admin/products')
    } catch (err) {
      setError(err.message || 'Failed to save product')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="admin-loading">Loading…</p>

  return (
    <div>
      <h1 className="admin-page-title">{isEdit ? 'Edit product' : 'Add product'}</h1>
      <form onSubmit={handleSubmit} className="admin-form">
        {error && <p className="error-msg">{error}</p>}
        <div className="form-group">
          <label>Name *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product name"
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description"
          />
        </div>
        <div className="form-group">
          <label>Price *</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            required
          />
        </div>
        <div className="form-group">
          <label>Image</label>
          {imageUrl && !imageFile && (
            <div className="admin-form-preview">
              <img src={imageUrl} alt="Current" />
              <span>Current image (upload new to replace)</span>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0]
              setImageFile(file || null)
            }}
          />
        </div>
        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : isEdit ? 'Update product' : 'Create product'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/admin/products')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
