import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CarCard from '../components/CarCard.jsx'
import { useCountUp } from '../hooks/useCustomHooks.js'
import { newsData } from '../data.js'
import './HomePage.css'

const brands = [
  { name: 'BMW', logo: '🇩🇪', count: 24 },
  { name: 'Mercedes', logo: '⭐', count: 18 },
  { name: 'Porsche', logo: '🏎', count: 12 },
  { name: 'Ferrari', logo: '🐎', count: 8 },
  { name: 'Lamborghini', logo: '🐂', count: 6 },
  { name: 'Tesla', logo: '⚡', count: 15 },
  { name: 'Audi', logo: '🔵', count: 20 },
  { name: 'Range Rover', logo: '🦁', count: 10 },
]

const services = [
  { to: '/test-drive', icon: '🚗', title: 'Lái Thử Miễn Phí', desc: 'Đặt lịch lái thử bất kỳ xe trong showroom, hoàn toàn miễn phí.', cta: 'Đặt lịch ngay' },
  { to: '/finance', icon: '💳', title: 'Tài Chính Ưu Đãi', desc: 'Vay mua xe lãi suất từ 6.9%/năm, duyệt hồ sơ trong 24 giờ.', cta: 'Tính lãi ngay' },
  { to: '/trade-in', icon: '🔄', title: 'Đổi Xe Cũ', desc: 'Định giá xe cũ nhanh chóng, nhận ưu đãi đặc biệt khi đổi xe mới.', cta: 'Định giá xe' },
  { to: '/service', icon: '🔧', title: 'Bảo Dưỡng', desc: 'Trung tâm dịch vụ đạt chuẩn châu Âu, kỹ thuật viên chứng chỉ quốc tế.', cta: 'Xem dịch vụ' },
]

function StatCard({ value, label, suffix = '' }) {
  const count = useCountUp(value)
  return (
    <div className="stat-card">
      <div className="stat-num">{count.toLocaleString()}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function HomePage() {
  const featured = useSelector(state => state.products.all.filter(c => c.featured))
  const latestNews = newsData.slice(0, 3)

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=90" alt="Hero car" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content container">
          <div className="hero-eyebrow"><span className="eyebrow-line" /><span>AutoVision Showroom 2024</span></div>
          <h1 className="hero-title">Đẳng Cấp<br /><span className="gold-text">Vượt Thời Gian</span></h1>
          <p className="hero-sub">Khám phá bộ sưu tập xe hơi sang trọng bậc nhất thế giới.<br />Từ siêu xe thể thao đến SUV cao cấp — tất cả tại một nơi.</p>
          <div className="hero-ctas">
            <Link to="/showroom" className="btn-gold">Khám phá ngay</Link>
            <Link to="/test-drive" className="btn-outline">Đặt lái thử</Link>
          </div>
        </div>
        <div className="hero-scroll"><div className="scroll-line" /><span>Cuộn xuống</span></div>
      </section>

      {/* STATS */}
      <section className="stats-section container">
        <StatCard value={500} label="Xe có sẵn" suffix="+" />
        <StatCard value={50} label="Thương hiệu" suffix="+" />
        <StatCard value={12000} label="Khách hàng hài lòng" suffix="+" />
        <StatCard value={15} label="Năm kinh nghiệm" suffix="+" />
      </section>

      {/* FEATURED */}
      <section className="featured-section container">
        <div className="section-header">
          <div>
            <span className="section-tag">Nổi bật tháng này</span>
            <h2 className="section-title">Xe <span className="gold-text">Được Chọn</span></h2>
          </div>
          <Link to="/showroom" className="see-all">Xem tất cả →</Link>
        </div>
        <div className="cars-grid">
          {featured.map(car => <CarCard key={car.id} car={car} />)}
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="home-services">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">Giải pháp toàn diện</span>
              <h2 className="section-title">Dịch Vụ <span className="gold-text">Của Chúng Tôi</span></h2>
            </div>
          </div>
          <div className="services-row">
            {services.map(s => (
              <Link key={s.to} to={s.to} className="home-service-card">
                <span className="hsc-icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="hsc-cta">{s.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE BANNER */}
      <section className="experience-banner">
        <div className="exp-img">
          <img src="https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1200&q=80" alt="Luxury interior" />
          <div className="exp-img-overlay" />
        </div>
        <div className="exp-content container">
          <span className="section-tag">Trải nghiệm khác biệt</span>
          <h2 className="section-title">Không Chỉ Là<br /><span className="gold-text">Một Chiếc Xe</span></h2>
          <p>Chúng tôi mang đến dịch vụ tư vấn 1-1 tận tâm, lái thử miễn phí, và hỗ trợ tài chính trọn gói để bạn sở hữu chiếc xe mơ ước một cách dễ dàng nhất.</p>
          <div className="exp-features">
            {['Lái thử miễn phí', 'Bảo hành chính hãng', 'Tư vấn 24/7', 'Giao xe tận nơi'].map(f => (
              <div key={f} className="exp-feature"><span className="exp-check">✓</span><span>{f}</span></div>
            ))}
          </div>
          <div style={{display:'flex',gap:'1rem',flexWrap:'wrap'}}>
            <Link to="/test-drive" className="btn-gold">Đặt lịch ngay</Link>
            <Link to="/about" className="btn-outline">Tìm hiểu thêm</Link>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="brands-section container">
        <div className="section-header" style={{marginBottom:'3rem'}}>
          <div>
            <span className="section-tag">Đối tác chính hãng</span>
            <h2 className="section-title">Thương Hiệu <span className="gold-text">Hàng Đầu</span></h2>
          </div>
          <Link to="/showroom" className="see-all">Xem tất cả →</Link>
        </div>
        <div className="brands-grid">
          {brands.map(b => (
            <Link key={b.name} to={`/showroom?brand=${b.name}`} className="brand-item">
              <span className="brand-icon">{b.logo}</span>
              <span className="brand-name">{b.name}</span>
              <span className="brand-count">{b.count} xe</span>
            </Link>
          ))}
        </div>
      </section>

      {/* COMPARE BANNER */}
      <section className="compare-banner">
        <div className="container">
          <div className="cb-content">
            <div>
              <span className="section-tag">Công cụ so sánh</span>
              <h2 className="section-title">Không Biết Chọn <span className="gold-text">Xe Nào?</span></h2>
              <p>So sánh tối đa 3 xe cùng lúc để tìm ra chiếc xe hoàn hảo nhất cho bạn.</p>
            </div>
            <Link to="/compare" className="btn-gold" style={{whiteSpace:'nowrap'}}>So Sánh Ngay →</Link>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="home-news container">
        <div className="section-header">
          <div>
            <span className="section-tag">Cập nhật mới nhất</span>
            <h2 className="section-title">Tin Tức & <span className="gold-text">Đánh Giá</span></h2>
          </div>
          <Link to="/news" className="see-all">Xem tất cả →</Link>
        </div>
        <div className="news-preview-grid">
          {latestNews.map(n => (
            <Link key={n.id} to={`/news/${n.id}`} className="news-preview-card">
              <div className="npc-img"><img src={n.image} alt={n.title} loading="lazy" /><div className="npc-overlay" /></div>
              <div className="npc-body">
                <span className="npc-cat">{n.category}</span>
                <h3>{n.title}</h3>
                <p>{n.excerpt}</p>
                <div className="npc-meta"><span>{n.author}</span><span>{n.date}</span></div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FINANCE TEASER */}
      <section className="finance-teaser">
        <div className="ft-bg"><img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80" alt="Finance" /><div className="ft-overlay" /></div>
        <div className="ft-content container">
          <span className="section-tag">Hỗ trợ tài chính</span>
          <h2 className="section-title">Sở Hữu Xe Mơ Ước<br /><span className="gold-text">Chỉ Từ 15% Trả Trước</span></h2>
          <div className="ft-perks">
            {[['6.9%', 'Lãi suất ưu đãi/năm'], ['24h', 'Duyệt hồ sơ'], ['84 tháng', 'Thời hạn tối đa'], ['100%', 'Hỗ trợ thủ tục']].map(([v, l]) => (
              <div key={l} className="ft-perk"><div className="ftp-val">{v}</div><div className="ftp-label">{l}</div></div>
            ))}
          </div>
          <Link to="/finance" className="btn-gold">Tính lãi hàng tháng</Link>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="cta-strip">
        <div className="container">
          <h2>Sẵn Sàng Nâng Cấp <span className="gold-text">Phong Cách?</span></h2>
          <p>Hơn 500+ mẫu xe chờ bạn khám phá. Đặt lịch tư vấn miễn phí hôm nay.</p>
          <div style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap'}}>
            <Link to="/showroom" className="btn-gold">Vào Showroom</Link>
            <Link to="/contact" className="btn-outline">Liên hệ tư vấn</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
