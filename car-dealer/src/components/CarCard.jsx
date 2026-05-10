import { Link } from 'react-router-dom'
import { useFavorite, useCart } from '../hooks/useCustomHooks.js'
import './CarCard.css'

function formatPrice(price) {
  if (price >= 1000000000) return (price / 1000000000).toFixed(1).replace('.0', '') + ' tỷ'
  return (price / 1000000).toFixed(0) + ' triệu'
}

export default function CarCard({ car }) {
  const { isFav, toggle } = useFavorite(car.id)
  const { add, isInCart, remove } = useCart()
  const inCart = isInCart(car.id)

  return (
    <div className="car-card">
      <div className="card-img-wrap">
        <img src={car.image} alt={car.name} loading="lazy" />
        <div className="card-overlay" />
        {car.badge && <span className="card-badge">{car.badge}</span>}
        <button className={`fav-btn ${isFav ? 'active' : ''}`} onClick={toggle} aria-label="Yêu thích">
          <svg width="18" height="18" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <div className="card-quick-info">
          <span>{car.hp} HP</span>
          <span>{car.fuel}</span>
          <span>{car.seats} chỗ</span>
        </div>
      </div>

      <div className="card-body">
        <div className="card-brand">{car.brand}</div>
        <h3 className="card-name">
          <Link to={`/car/${car.id}`}>{car.name}</Link>
        </h3>

        <div className="card-rating">
          <span className="stars">{'★'.repeat(Math.floor(car.rating))}</span>
          <span className="rating-val">{car.rating}</span>
          <span className="review-count">({car.reviews} đánh giá)</span>
        </div>

        <div className="card-footer">
          <div className="card-price">
            <span className="price-label">Giá từ</span>
            <span className="price-val">{formatPrice(car.price)}</span>
          </div>
          <div className="card-actions">
            <Link to={`/car/${car.id}`} className="btn-detail">Xem</Link>
            <button
              className={`btn-cart ${inCart ? 'in-cart' : ''}`}
              onClick={() => inCart ? remove(car.id) : add(car)}
            >
              {inCart ? '✓' : '+'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
