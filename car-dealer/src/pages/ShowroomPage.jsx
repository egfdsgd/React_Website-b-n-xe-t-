import { useDispatch, useSelector } from 'react-redux'
import { filterByCategory, setSearch, setSortBy } from '../features/products/productsSlice.js'
import CarCard from '../components/CarCard.jsx'
import './ShowroomPage.css'

const categories = ['Tất cả', 'SUV', 'Sedan', 'Sport']
const sorts = [
  { value: 'featured', label: 'Nổi bật' },
  { value: 'price-asc', label: 'Giá tăng dần' },
  { value: 'price-desc', label: 'Giá giảm dần' },
  { value: 'rating', label: 'Đánh giá cao' },
]

export default function ShowroomPage() {
  const dispatch = useDispatch()
  const { filtered, selectedCategory, searchQuery, sortBy } = useSelector(s => s.products)

  return (
    <div className="showroom-page">
      <div className="showroom-hero">
        <div className="container">
          <span className="section-tag">Bộ sưu tập 2024</span>
          <h1 className="section-title">Showroom <span className="gold-text">AutoVision</span></h1>
          <p>Khám phá {filtered.length} mẫu xe đang có sẵn</p>
        </div>
      </div>

      <div className="showroom-body container">
        <div className="filter-bar">
          <div className="search-wrap">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              placeholder="Tìm kiếm xe..."
              value={searchQuery}
              onChange={e => dispatch(setSearch(e.target.value))}
              className="search-input"
            />
          </div>

          <div className="cat-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                className={`cat-tab ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => dispatch(filterByCategory(cat))}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={e => dispatch(setSortBy(e.target.value))}
          >
            {sorts.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>Không tìm thấy xe</h3>
            <p>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
          </div>
        ) : (
          <div className="cars-grid">
            {filtered.map(car => <CarCard key={car.id} car={car} />)}
          </div>
        )}
      </div>
    </div>
  )
}
