import { Link } from 'react-router-dom'
import './ServicePage.css'

const services = [
  { id: 1, icon: '🔧', title: 'Bảo dưỡng định kỳ', desc: 'Dịch vụ bảo dưỡng theo đúng chu kỳ khuyến nghị của nhà sản xuất, đảm bảo xe luôn vận hành tối ưu.', price: 'Từ 500.000 đ', time: '2-3 giờ', img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80' },
  { id: 2, icon: '🛞', title: 'Kiểm tra lốp xe', desc: 'Kiểm tra và cân bằng lốp xe chuyên nghiệp với thiết bị hiện đại, đảm bảo an toàn tối đa khi di chuyển.', price: 'Từ 300.000 đ', time: '1 giờ', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80' },
  { id: 3, icon: '⚡', title: 'Điện & Điện tử', desc: 'Chẩn đoán và sửa chữa hệ thống điện, điện tử, cảm biến và hệ thống an toàn bởi kỹ thuật viên chứng chỉ.', price: 'Từ 1.000.000 đ', time: '3-6 giờ', img: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&q=80' },
  { id: 4, icon: '🎨', title: 'Sơn & Đồng bộ', desc: 'Dịch vụ sơn xe cao cấp với công nghệ buồng sơn hiện đại, màu sắc chuẩn chính xác theo mã màu gốc.', price: 'Từ 5.000.000 đ', time: '1-3 ngày', img: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&q=80' },
  { id: 5, icon: '❄️', title: 'Điều hòa & Làm mát', desc: 'Vệ sinh và nạp gas điều hòa, kiểm tra hệ thống làm mát động cơ theo quy trình chuẩn.', price: 'Từ 800.000 đ', time: '2-4 giờ', img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80' },
  { id: 6, icon: '🧼', title: 'Chăm sóc xe toàn diện', desc: 'Gói detailing cao cấp: rửa xe, đánh bóng, phủ Ceramic Coating bảo vệ sơn lâu dài.', price: 'Từ 3.000.000 đ', time: '4-8 giờ', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80' },
]

const packages2 = [
  { name: 'Gói Cơ Bản', price: '1.200.000', period: 'lần', items: ['Thay nhớt & lọc', 'Kiểm tra 20 hạng mục', 'Vệ sinh nội thất', 'Cân bằng lốp'], highlight: false },
  { name: 'Gói Nâng Cao', price: '2.800.000', period: 'lần', items: ['Tất cả gói Cơ bản', 'Thay lọc gió, lọc dầu', 'Kiểm tra phanh', 'Chăm sóc ngoại thất', 'Báo cáo chi tiết'], highlight: true },
  { name: 'Gói Cao Cấp', price: '5.500.000', period: 'lần', items: ['Tất cả gói Nâng cao', 'Kiểm tra toàn diện 50 hạng mục', 'Vệ sinh kim phun', 'Tráng ceramic mini', 'Bảo hành 6 tháng'], highlight: false },
]

export default function ServicePage() {
  return (
    <div className="service-page">
      <section className="page-hero">
        <div className="ph-bg"><img src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=1600&q=80" alt="Service" /><div className="ph-overlay" /></div>
        <div className="ph-content container">
          <span className="section-tag">Trung tâm dịch vụ</span>
          <h1 className="section-title">Bảo Dưỡng<br /><span className="gold-text">Chuẩn Chính Hãng</span></h1>
          <p>Đội ngũ kỹ thuật viên được đào tạo chính hãng · Thiết bị chẩn đoán hiện đại nhất</p>
        </div>
      </section>

      <section className="services-section container">
        <span className="section-tag" style={{textAlign:'center',display:'block'}}>Dịch vụ của chúng tôi</span>
        <h2 className="section-title" style={{textAlign:'center',marginBottom:'3rem'}}>
          Toàn Diện Mọi <span className="gold-text">Nhu Cầu</span>
        </h2>
        <div className="services-grid">
          {services.map(s => (
            <div key={s.id} className="service-card">
              <div className="sc-img-wrap">
                <img src={s.img} alt={s.title} loading="lazy" />
                <div className="sc-overlay" />
                <span className="sc-icon">{s.icon}</span>
              </div>
              <div className="sc-body">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="sc-footer">
                  <div>
                    <div className="sc-price">{s.price}</div>
                    <div className="sc-time">⏱ {s.time}</div>
                  </div>
                  <Link to="/contact" className="btn-detail">Đặt lịch</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="svc-packages">
        <div className="container">
          <span className="section-tag" style={{textAlign:'center',display:'block'}}>Gói bảo dưỡng</span>
          <h2 className="section-title" style={{textAlign:'center',marginBottom:'3rem'}}>
            Chọn Gói <span className="gold-text">Tiết Kiệm</span>
          </h2>
          <div className="svc-pkg-grid">
            {packages2.map(p => (
              <div key={p.name} className={`svc-pkg-card ${p.highlight ? 'featured' : ''}`}>
                {p.highlight && <div className="pkg-badge">Được chọn nhiều nhất</div>}
                <h3>{p.name}</h3>
                <div className="svc-pkg-price">{p.price}<span>đ/{p.period}</span></div>
                <ul>
                  {p.items.map(i => <li key={i}><span>✓</span>{i}</li>)}
                </ul>
                <Link to="/contact" className={p.highlight ? 'btn-gold' : 'btn-outline'} style={{display:'block',textAlign:'center',marginTop:'auto'}}>Đặt lịch ngay</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="workshop-section">
        <div className="workshop-img"><img src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=1600&q=80" alt="Workshop" /><div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,rgba(0,0,0,0.9) 40%,rgba(0,0,0,0.4) 100%)'}} /></div>
        <div className="workshop-content container">
          <span className="section-tag">Xưởng dịch vụ</span>
          <h2 className="section-title">Tiêu Chuẩn <span className="gold-text">Châu Âu</span></h2>
          <div className="workshop-stats">
            {[['20+', 'Kỹ thuật viên'], ['50+', 'Thiết bị hiện đại'], ['5000m²', 'Diện tích xưởng'], ['10.000+', 'Xe đã phục vụ']].map(([num, label]) => (
              <div key={label} className="ws-stat"><span className="ws-num">{num}</span><span className="ws-label">{label}</span></div>
            ))}
          </div>
          <Link to="/contact" className="btn-gold">Đặt lịch bảo dưỡng</Link>
        </div>
      </section>
    </div>
  )
}
