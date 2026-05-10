import { Link } from 'react-router-dom'
import { teamData } from '../data.js'
import './AboutPage.css'

const milestones = [
  { year: '2009', title: 'Thành lập AutoVision', desc: 'Ra đời với sứ mệnh mang xe hơi đẳng cấp đến người Việt' },
  { year: '2012', title: 'Mở rộng showroom', desc: 'Khai trương trung tâm 5000m² tại TP.HCM' },
  { year: '2016', title: 'Đại lý chính hãng BMW', desc: 'Trở thành đối tác ủy quyền chính thức của BMW tại Việt Nam' },
  { year: '2019', title: '10.000 khách hàng', desc: 'Cột mốc quan trọng – phục vụ 10.000 khách hàng hài lòng' },
  { year: '2022', title: 'Ra mắt showroom Hà Nội', desc: 'Mở rộng địa bàn ra thị trường miền Bắc' },
  { year: '2024', title: 'AutoVision AI Experience', desc: 'Tích hợp AI vào quy trình tư vấn và trải nghiệm mua xe' },
]

const awards = [
  { title: 'Top 10 Đại Lý Uy Tín', org: 'Vietnam Auto Awards 2023', icon: '🏆' },
  { title: 'Dịch Vụ Khách Hàng Tốt Nhất', org: 'BMW Vietnam 2022', icon: '⭐' },
  { title: 'Đối Tác Chiến Lược', org: 'Mercedes-Benz Vietnam 2023', icon: '🤝' },
  { title: 'Top 3 Showroom Xuất Sắc', org: 'Porsche Vietnam 2023', icon: '🥇' },
]

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-img">
          <img src="https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=1800&q=85" alt="Showroom" />
          <div className="about-hero-overlay" />
        </div>
        <div className="about-hero-content container">
          <span className="section-tag">Câu chuyện của chúng tôi</span>
          <h1 className="section-title">15 Năm<br /><span className="gold-text">Kiến Tạo Đẳng Cấp</span></h1>
          <p>Từ một showroom nhỏ, AutoVision đã trở thành điểm đến hàng đầu cho những ai đam mê xe hơi sang trọng tại Việt Nam.</p>
        </div>
      </section>

      {/* MISSION */}
      <section className="mission-section container">
        <div className="mission-text">
          <span className="section-tag">Sứ mệnh & Tầm nhìn</span>
          <h2 className="section-title">Chúng Tôi<br /><span className="gold-text">Tin Vào Điều Gì</span></h2>
          <p>AutoVision không chỉ bán xe – chúng tôi kiến tạo những trải nghiệm đẳng cấp, tạo nên những khoảnh khắc đáng nhớ và xây dựng mối quan hệ lâu dài với từng khách hàng.</p>
          <p>Với triết lý "Khách hàng là trọng tâm", mọi quyết định của chúng tôi đều xuất phát từ nhu cầu thực sự và mong muốn của bạn.</p>
          <div className="mission-values">
            {[
              { icon: '💎', label: 'Chính hãng 100%', desc: 'Cam kết toàn bộ xe đều có nguồn gốc rõ ràng' },
              { icon: '🛡', label: 'Bảo hành toàn diện', desc: 'Chính sách bảo hành tận tâm nhất thị trường' },
              { icon: '🤖', label: 'Công nghệ AI', desc: 'Ứng dụng AI trong tư vấn và chăm sóc khách hàng' },
            ].map(v => (
              <div key={v.label} className="mission-value">
                <span className="mv-icon">{v.icon}</span>
                <div>
                  <div className="mv-label">{v.label}</div>
                  <div className="mv-desc">{v.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mission-img">
          <img src="https://images.unsplash.com/photo-1486754735734-325b5831c3ad?w=800&q=80" alt="Mission" />
          <div className="mission-stat-overlay">
            <div className="mso-item"><span className="mso-num">15+</span><span className="mso-label">Năm</span></div>
            <div className="mso-item"><span className="mso-num">50+</span><span className="mso-label">Thương hiệu</span></div>
            <div className="mso-item"><span className="mso-num">12K+</span><span className="mso-label">Khách hàng</span></div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="timeline-section">
        <div className="container">
          <span className="section-tag" style={{textAlign:'center',display:'block'}}>Hành trình phát triển</span>
          <h2 className="section-title" style={{textAlign:'center',marginBottom:'4rem'}}>
            Những Dấu Mốc <span className="gold-text">Lịch Sử</span>
          </h2>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={m.year} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-dot" />
                <div className="timeline-card">
                  <div className="tl-year">{m.year}</div>
                  <h3 className="tl-title">{m.title}</h3>
                  <p className="tl-desc">{m.desc}</p>
                </div>
              </div>
            ))}
            <div className="timeline-line" />
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="team-section container">
        <span className="section-tag" style={{textAlign:'center',display:'block'}}>Đội ngũ lãnh đạo</span>
        <h2 className="section-title" style={{textAlign:'center',marginBottom:'3rem'}}>
          Con Người <span className="gold-text">Tạo Nên Sự Khác Biệt</span>
        </h2>
        <div className="team-grid">
          {teamData.map(p => (
            <div key={p.name} className="team-card">
              <div className="team-img-wrap">
                <img src={p.img} alt={p.name} />
                <div className="team-img-overlay" />
              </div>
              <div className="team-info">
                <h3>{p.name}</h3>
                <div className="team-role">{p.role}</div>
                <div className="team-exp">{p.exp}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AWARDS */}
      <section className="awards-section">
        <div className="container">
          <span className="section-tag" style={{textAlign:'center',display:'block'}}>Thành tích</span>
          <h2 className="section-title" style={{textAlign:'center',marginBottom:'3rem'}}>
            Giải Thưởng & <span className="gold-text">Chứng Nhận</span>
          </h2>
          <div className="awards-grid">
            {awards.map(a => (
              <div key={a.title} className="award-card">
                <div className="award-icon">{a.icon}</div>
                <h3 className="award-title">{a.title}</h3>
                <p className="award-org">{a.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <h2>Sẵn Sàng Trải Nghiệm <span className="gold-text">Đẳng Cấp AutoVision?</span></h2>
          <div className="about-cta-btns">
            <Link to="/showroom" className="btn-gold">Xem Showroom</Link>
            <Link to="/contact" className="btn-outline">Liên hệ ngay</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
