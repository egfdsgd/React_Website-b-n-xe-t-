import { useParams, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useFavorite, useCart } from '../hooks/useCustomHooks.js'
import './CarDetailPage.css'

function formatPrice(price) {
  if (price >= 1000000000) return (price / 1000000000).toFixed(1).replace('.0', '') + ' tỷ VNĐ'
  return (price / 1000000).toFixed(0) + ' triệu VNĐ'
}

export default function CarDetailPage() {
  const { id } = useParams()
  const car = useSelector(state => state.products.all.find(c => c.id === Number(id)))
  const { isFav, toggle } = useFavorite(Number(id))
  const { add, remove, isInCart } = useCart()
  const inCart = car && isInCart(car.id)

  if (!car) return (
    <div className="detail-notfound container">
      <h2>Không tìm thấy xe</h2>
      <Link to="/showroom" className="btn-gold" style={{display:'inline-block',marginTop:'1rem'}}>← Quay lại Showroom</Link>
    </div>
  )

  const specs = [
    { label: 'Thương hiệu', val: car.brand },
    { label: 'Năm sản xuất', val: car.year },
    { label: 'Loại xe', val: car.category },
    { label: 'Nhiên liệu', val: car.fuel },
    { label: 'Hộp số', val: car.transmission },
    { label: 'Số chỗ', val: car.seats + ' chỗ' },
    { label: 'Màu sắc', val: car.color },
    { label: 'Công suất', val: car.hp + ' HP' },
  ]

  return (
    <div className="detail-page">
      <div className="detail-hero">
        <div className="detail-img-wrap">
          <img src={car.image} alt={car.name} />
          <div className="detail-img-overlay" />
          {car.badge && <span className="detail-badge">{car.badge}</span>}
        </div>
        <div className="detail-hero-text container">
          <Link to="/showroom" className="back-link">← Showroom</Link>
          <div className="detail-brand">{car.brand}</div>
          <h1 className="detail-title">{car.name}</h1>
          <div className="detail-rating">
            <span>{'★'.repeat(Math.floor(car.rating))}</span>
            <span>{car.rating} · {car.reviews} đánh giá</span>
          </div>
        </div>
      </div>

      <div className="detail-body container">
        <div className="detail-main">
          <div className="detail-price-box">
            <span className="price-label-sm">Giá niêm yết</span>
            <div className="detail-price">{formatPrice(car.price)}</div>
            <div className="detail-actions">
              <button
                className={`btn-gold ${inCart ? 'in-cart-btn' : ''}`}
                onClick={() => inCart ? remove(car.id) : add(car)}
              >
                {inCart ? '✓ Đã thêm vào giỏ' : 'Thêm vào giỏ hàng'}
              </button>
              <button
                className={`fav-detail-btn ${isFav ? 'active' : ''}`}
                onClick={toggle}
              >
                {isFav ? '♥' : '♡'} Yêu thích
              </button>
            </div>
            <Link to="/test-drive" className="book-test" style={{display:'block',marginTop:'0.75rem',textAlign:'center',fontSize:'0.8rem',color:'var(--gold)',letterSpacing:'0.1em',textTransform:'uppercase'}}>
              Đặt lịch lái thử →
            </Link>
            <Link to="/finance" style={{display:'block',marginTop:'0.5rem',textAlign:'center',fontSize:'0.78rem',color:'var(--white-60)',letterSpacing:'0.05em'}}>
              💳 Tính lãi hàng tháng
            </Link>
            <Link to="/compare" style={{display:'block',marginTop:'0.5rem',textAlign:'center',fontSize:'0.78rem',color:'var(--white-60)',letterSpacing:'0.05em'}}>
              ⚖️ So sánh với xe khác
            </Link>
          </div>

          <div className="detail-desc">
            <h3>Thông số kỹ thuật</h3>
            <div className="specs-grid">
              {specs.map(s => (
                <div key={s.label} className="spec-item">
                  <span className="spec-label">{s.label}</span>
                  <span className="spec-val">{s.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="detail-extra">
          <h3>Về mẫu xe này</h3>
          <p style={{color:'var(--gray)',lineHeight:'1.8',marginBottom:'1.5rem'}}>
            {car.name} là một trong những mẫu xe đỉnh cao của thương hiệu {car.brand}, mang đến sự kết hợp hoàn hảo giữa hiệu suất vận hành và thiết kế sang trọng. Với động cơ {car.hp} mã lực, chiếc xe này đem lại cảm giác lái đẳng cấp và đầy hứng khởi.
          </p>
          <div className="highlights">
            {['Thiết kế cao cấp', 'Công nghệ hiện đại', 'An toàn tối ưu', 'Tiện nghi đầy đủ'].map(h => (
              <div key={h} className="highlight-tag">✓ {h}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
