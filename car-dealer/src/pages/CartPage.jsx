import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCustomHooks.js'
import './CartPage.css'

function formatPrice(price) {
  if (price >= 1000000000) return (price / 1000000000).toFixed(1).replace('.0', '') + ' tỷ'
  return (price / 1000000).toFixed(0) + ' triệu'
}

export default function CartPage() {
  const { cartItems, remove } = useCart()
  const total = cartItems.reduce((sum, c) => sum + c.price, 0)

  return (
    <div style={{ paddingBottom: '6rem' }}>
      <div style={{ background: 'linear-gradient(180deg,rgba(201,168,76,0.05)0%,transparent 100%)', borderBottom: '1px solid var(--white-10)', padding: '4rem 0 3rem' }}>
        <div className="container">
          <span className="section-tag">Đơn hàng của bạn</span>
          <h1 className="section-title">Giỏ <span className="gold-text">Hàng</span></h1>
        </div>
      </div>

      <div className="container cart-body">
        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <div style={{ fontSize: '3rem' }}>🛒</div>
            <h3>Giỏ hàng trống</h3>
            <p>Thêm xe từ showroom để bắt đầu</p>
            <Link to="/showroom" className="btn-gold">Vào Showroom</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map(car => (
                <div key={car.id} className="cart-item">
                  <img src={car.image} alt={car.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <div className="cart-brand">{car.brand}</div>
                    <h3 className="cart-name">
                      <Link to={`/car/${car.id}`}>{car.name}</Link>
                    </h3>
                    <div className="cart-specs">{car.year} · {car.fuel} · {car.seats} chỗ</div>
                  </div>
                  <div className="cart-item-right">
                    <div className="cart-price">{formatPrice(car.price)}</div>
                    <button className="cart-remove" onClick={() => remove(car.id)}>✕ Xóa</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Tóm tắt đơn hàng</h3>
              <div className="summary-rows">
                {cartItems.map(c => (
                  <div key={c.id} className="summary-row">
                    <span>{c.name}</span>
                    <span>{formatPrice(c.price)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-total">
                <span>Tổng cộng</span>
                <span className="total-price">{formatPrice(total)}</span>
              </div>
              <Link to="/contact" className="btn-gold" style={{ display: 'block', textAlign: 'center', marginTop: '1.5rem' }}>
                Liên hệ tư vấn
              </Link>
              <p style={{ fontSize: '0.75rem', color: 'var(--gray)', marginTop: '1rem', textAlign: 'center', lineHeight: '1.6' }}>
                Đội ngũ tư vấn sẽ liên hệ để hỗ trợ thủ tục mua xe
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
