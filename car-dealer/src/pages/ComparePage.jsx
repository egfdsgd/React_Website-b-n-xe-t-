import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import './ComparePage.css'

function formatPrice(p) {
  if (p >= 1e9) return (p / 1e9).toFixed(1) + ' tỷ VNĐ'
  return (p / 1e6).toFixed(0) + ' triệu VNĐ'
}

const specs = [
  { key: 'brand', label: 'Thương hiệu' },
  { key: 'year', label: 'Năm sản xuất' },
  { key: 'category', label: 'Phân khúc' },
  { key: 'fuel', label: 'Nhiên liệu' },
  { key: 'transmission', label: 'Hộp số' },
  { key: 'seats', label: 'Số chỗ', suffix: ' chỗ' },
  { key: 'hp', label: 'Công suất', suffix: ' HP' },
  { key: 'color', label: 'Màu sắc' },
  { key: 'rating', label: 'Đánh giá', suffix: '/5 ★' },
]

export default function ComparePage() {
  const allCars = useSelector(s => s.products.all)
  const [slots, setSlots] = useState([null, null, null])
  const [picking, setPicking] = useState(null)

  const selectCar = (car) => {
    setSlots(s => {
      const n = [...s]
      n[picking] = car
      return n
    })
    setPicking(null)
  }

  const removeSlot = (i) => setSlots(s => { const n = [...s]; n[i] = null; return n })

  const filledSlots = slots.filter(Boolean)

  const getBest = (key) => {
    if (filledSlots.length < 2) return null
    const numericKeys = ['year', 'hp', 'rating']
    if (!numericKeys.includes(key)) return null
    const max = Math.max(...filledSlots.map(c => c[key]))
    return max
  }

  return (
    <div className="compare-page">
      <section className="page-hero" style={{ height: '45vh' }}>
        <div className="ph-bg"><img src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1600&q=80" alt="Compare" /><div className="ph-overlay" /></div>
        <div className="ph-content container">
          <span className="section-tag">Tìm xe phù hợp</span>
          <h1 className="section-title">So Sánh <span className="gold-text">Xe Hơi</span></h1>
          <p>So sánh tối đa 3 xe cùng lúc để chọn chiếc phù hợp nhất</p>
        </div>
      </section>

      {/* CAR PICKER MODAL */}
      {picking !== null && (
        <div className="picker-modal" onClick={() => setPicking(null)}>
          <div className="picker-inner" onClick={e => e.stopPropagation()}>
            <div className="picker-header">
              <h3>Chọn xe để so sánh</h3>
              <button className="picker-close" onClick={() => setPicking(null)}>✕</button>
            </div>
            <div className="picker-grid">
              {allCars.filter(c => !slots.includes(c)).map(car => (
                <div key={car.id} className="picker-car" onClick={() => selectCar(car)}>
                  <img src={car.image} alt={car.name} />
                  <div className="pc-overlay" />
                  <div className="pc-info">
                    <div className="pc-brand">{car.brand}</div>
                    <div className="pc-name">{car.name}</div>
                    <div className="pc-price">{formatPrice(car.price)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="compare-body container">
        <div className="compare-table">
          {/* HEADER ROW */}
          <div className="ct-row header-row">
            <div className="ct-label">Xe</div>
            {slots.map((car, i) => (
              <div key={i} className="ct-car-header">
                {car ? (
                  <>
                    <div className="cch-img-wrap">
                      <img src={car.image} alt={car.name} />
                      <div className="cch-overlay" />
                    </div>
                    <div className="cch-info">
                      <div className="cch-brand">{car.brand}</div>
                      <div className="cch-name">{car.name}</div>
                      <div className="cch-price">{formatPrice(car.price)}</div>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
                        <Link to={`/car/${car.id}`} className="btn-detail" style={{ fontSize: '0.68rem', padding: '0.4rem 0.75rem' }}>Chi tiết</Link>
                        <button onClick={() => removeSlot(i)} style={{ fontSize: '0.68rem', color: 'var(--gray)', border: '1px solid var(--white-20)', padding: '0.4rem 0.75rem', borderRadius: '2px', background: 'transparent', cursor: 'pointer' }}>✕ Xóa</button>
                      </div>
                    </div>
                  </>
                ) : (
                  <button className="add-car-slot" onClick={() => setPicking(i)}>
                    <span className="acs-plus">+</span>
                    <span>Thêm xe</span>
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* SPEC ROWS */}
          {specs.map(spec => (
            <div key={spec.key} className="ct-row">
              <div className="ct-label">{spec.label}</div>
              {slots.map((car, i) => {
                const val = car ? car[spec.key] : null
                const best = getBest(spec.key)
                const isBest = best !== null && val === best
                return (
                  <div key={i} className={`ct-cell ${isBest ? 'best' : ''}`}>
                    {val !== null ? `${val}${spec.suffix || ''}` : '—'}
                  </div>
                )
              })}
            </div>
          ))}

          {/* PRICE ROW */}
          <div className="ct-row price-row">
            <div className="ct-label">Giá xe</div>
            {slots.map((car, i) => {
              const best = filledSlots.length > 1 ? Math.min(...filledSlots.map(c => c.price)) : null
              const isLowest = best !== null && car && car.price === best
              return (
                <div key={i} className={`ct-cell price-cell ${isLowest ? 'best' : ''}`}>
                  {car ? formatPrice(car.price) : '—'}
                  {isLowest && car && <span className="best-badge">Rẻ nhất</span>}
                </div>
              )
            })}
          </div>

          {/* CTA ROW */}
          <div className="ct-row cta-row">
            <div className="ct-label" />
            {slots.map((car, i) => (
              <div key={i} className="ct-cell" style={{ padding: '1rem' }}>
                {car && <Link to="/test-drive" className="btn-gold" style={{ display: 'block', textAlign: 'center', fontSize: '0.78rem', padding: '0.7rem' }}>Đặt lái thử</Link>}
              </div>
            ))}
          </div>
        </div>

        {filledSlots.length === 0 && (
          <div className="compare-empty">
            <div style={{ fontSize: '3rem' }}>⚖️</div>
            <h3>Chưa có xe để so sánh</h3>
            <p>Nhấn "Thêm xe" để bắt đầu so sánh</p>
          </div>
        )}
      </div>
    </div>
  )
}
