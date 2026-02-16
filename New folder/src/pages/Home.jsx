import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <h1>Welcome to Shop</h1>
        <p className="hero-sub">Discover products you'll love. Fast, simple, secure.</p>
        <div className="hero-actions">
          <Link to="/shop" className="btn btn-primary">Browse shop</Link>
          <Link to="/shop" className="btn btn-secondary">View all products</Link>
        </div>
      </div>
    </section>
  )
}
