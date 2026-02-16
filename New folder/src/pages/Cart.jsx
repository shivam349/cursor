import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Cart.css'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart()

  if (cart.length === 0) {
    return (
      <div className="container">
        <h1 className="page-title">Cart</h1>
        <p className="empty">Your cart is empty. <Link to="/shop">Browse shop</Link></p>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 className="page-title">Cart</h1>
      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} />
              ) : (
                <div className="product-image-placeholder">No image</div>
              )}
            </div>
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p className="cart-item-price">${Number(item.price).toFixed(2)}</p>
              <div className="cart-item-actions">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, Number(e.target.value) || 1)}
                />
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="cart-item-total">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <p className="cart-grand-total">Total: ${total.toFixed(2)}</p>
        <p className="cart-note">Checkout is not implemented in this demo.</p>
      </div>
    </div>
  )
}
