import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import CarCard from '../components/CarCard.jsx'

export default function FavoritesPage() {
  const favorites = useSelector(s => s.products.favorites)
  const allCars = useSelector(s => s.products.all)
  const favCars = allCars.filter(c => favorites.includes(c.id))

  return (
    <div style={{ paddingBottom: '6rem' }}>
      <div style={{ background: 'linear-gradient(180deg,rgba(201,168,76,0.05)0%,transparent 100%)', borderBottom: '1px solid var(--white-10)', padding: '4rem 0 3rem' }}>
        <div className="container">
          <span className="section-tag">Danh sách của bạn</span>
          <h1 className="section-title">Xe <span className="gold-text">Yêu Thích</span></h1>
          <p style={{ color: 'var(--gray)', marginTop: '0.5rem' }}>{favCars.length} xe đã lưu</p>
        </div>
      </div>
      <div className="container" style={{ paddingTop: '3rem', paddingLeft: '2rem', paddingRight: '2rem' }}>
        {favCars.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '6rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>♡</div>
            <h3 style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>Chưa có xe yêu thích</h3>
            <p style={{ color: 'var(--gray)', marginBottom: '2rem' }}>Nhấn ♡ trên thẻ xe để lưu vào danh sách</p>
            <Link to="/showroom" className="btn-gold">Khám phá Showroom</Link>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              {favCars.map(car => <CarCard key={car.id} car={car} />)}
            </div>
            <div style={{ background: 'var(--dark-3)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: '4px', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.3rem' }}>Muốn so sánh các xe này?</h3>
                <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>So sánh thông số kỹ thuật để chọn xe phù hợp nhất</p>
              </div>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/compare" className="btn-gold">So sánh xe</Link>
                <Link to="/test-drive" className="btn-outline">Đặt lái thử</Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
