import { useState } from 'react'
import { Link } from 'react-router-dom'
import './FinancePage.css'

const banks = [
  { name: 'VietcomBank', rate: 7.5, maxTerm: 84, logo: '🏦', color: '#005BAA' },
  { name: 'Techcombank', rate: 7.9, maxTerm: 72, logo: '🏛', color: '#EF3124' },
  { name: 'BIDV', rate: 7.2, maxTerm: 84, logo: '🏢', color: '#004B87' },
  { name: 'VPBank', rate: 8.2, maxTerm: 60, logo: '💳', color: '#00843D' },
]

const packages = [
  { name: 'Gói Tiêu Chuẩn', deposit: 20, rate: 7.5, term: 60, highlight: false, perks: ['Thủ tục nhanh 48h', 'Miễn phí thẩm định', 'Hỗ trợ đăng ký xe'] },
  { name: 'Gói Ưu Đãi', deposit: 30, rate: 6.9, term: 60, highlight: true, perks: ['Lãi suất ưu đãi nhất', 'Thủ tục ưu tiên 24h', 'Tặng bảo hiểm 1 năm', 'Hỗ trợ đăng ký xe'] },
  { name: 'Gói Linh Hoạt', deposit: 15, rate: 8.5, term: 84, highlight: false, perks: ['Trả góp lên tới 7 năm', 'Trả trước tối thiểu 15%', 'Hỗ trợ hồ sơ thu nhập'] },
]

function formatVND(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + ' tỷ'
  if (n >= 1e6) return (n / 1e6).toFixed(0) + ' triệu'
  return n.toLocaleString() + ' đ'
}

export default function FinancePage() {
  const [price, setPrice] = useState(3000)  // triệu VND
  const [deposit, setDeposit] = useState(30)
  const [term, setTerm] = useState(60)
  const [rate, setRate] = useState(7.5)

  const loanAmount = price * (1 - deposit / 100)
  const monthlyRate = rate / 100 / 12
  const monthly = loanAmount * 1e6 * monthlyRate / (1 - Math.pow(1 + monthlyRate, -term))
  const total = monthly * term
  const totalInterest = total - loanAmount * 1e6

  return (
    <div className="finance-page">
      <section className="page-hero">
        <div className="ph-bg"><img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80" alt="Finance" /><div className="ph-overlay" /></div>
        <div className="ph-content container">
          <span className="section-tag">Giải pháp tài chính</span>
          <h1 className="section-title">Vay Mua Xe<br /><span className="gold-text">Dễ Dàng & Nhanh Chóng</span></h1>
          <p>Lãi suất ưu đãi từ 6.9%/năm · Duyệt hồ sơ trong 24h · Trả trước chỉ từ 15%</p>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="calc-section container">
        <div className="calc-wrap">
          <div className="calc-inputs">
            <h2 className="section-title" style={{fontSize:'1.8rem',marginBottom:'2rem'}}>Tính Lãi <span className="gold-text">Hàng Tháng</span></h2>

            <div className="calc-field">
              <div className="cf-header">
                <label>Giá xe</label>
                <span className="cf-val">{price.toLocaleString()} triệu đ</span>
              </div>
              <input type="range" min="500" max="20000" step="100" value={price} onChange={e => setPrice(+e.target.value)} />
              <div className="cf-range-labels"><span>500tr</span><span>20 tỷ</span></div>
            </div>

            <div className="calc-field">
              <div className="cf-header">
                <label>Trả trước</label>
                <span className="cf-val">{deposit}% ({formatVND(price * deposit / 100 * 1e6)})</span>
              </div>
              <input type="range" min="15" max="80" step="5" value={deposit} onChange={e => setDeposit(+e.target.value)} />
              <div className="cf-range-labels"><span>15%</span><span>80%</span></div>
            </div>

            <div className="calc-field">
              <div className="cf-header">
                <label>Thời hạn vay</label>
                <span className="cf-val">{term} tháng ({(term/12).toFixed(1)} năm)</span>
              </div>
              <input type="range" min="12" max="84" step="12" value={term} onChange={e => setTerm(+e.target.value)} />
              <div className="cf-range-labels"><span>12 tháng</span><span>84 tháng</span></div>
            </div>

            <div className="calc-field">
              <div className="cf-header">
                <label>Lãi suất/năm</label>
                <span className="cf-val">{rate}%</span>
              </div>
              <input type="range" min="5" max="15" step="0.1" value={rate} onChange={e => setRate(+e.target.value)} />
              <div className="cf-range-labels"><span>5%</span><span>15%</span></div>
            </div>
          </div>

          <div className="calc-result">
            <div className="cr-main">
              <div className="cr-label">Trả góp hàng tháng</div>
              <div className="cr-amount">{formatVND(Math.round(monthly))}</div>
            </div>
            <div className="cr-breakdown">
              <div className="crb-item">
                <span>Số tiền vay</span>
                <span>{formatVND(loanAmount * 1e6)}</span>
              </div>
              <div className="crb-item">
                <span>Trả trước</span>
                <span>{formatVND(price * deposit / 100 * 1e6)}</span>
              </div>
              <div className="crb-item">
                <span>Tổng tiền trả</span>
                <span>{formatVND(Math.round(total))}</span>
              </div>
              <div className="crb-item highlight">
                <span>Tổng lãi phải trả</span>
                <span>{formatVND(Math.round(totalInterest))}</span>
              </div>
            </div>
            <Link to="/contact" className="btn-gold" style={{display:'block',textAlign:'center',marginTop:'1.5rem'}}>
              Đăng ký vay ngay
            </Link>
            <p style={{fontSize:'0.72rem',color:'var(--gray)',marginTop:'0.75rem',textAlign:'center',lineHeight:'1.5'}}>
              *Kết quả mang tính tham khảo. Lãi suất thực tế theo thỏa thuận với ngân hàng.
            </p>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="packages-section container">
        <span className="section-tag" style={{textAlign:'center',display:'block'}}>Gói vay phổ biến</span>
        <h2 className="section-title" style={{textAlign:'center',marginBottom:'3rem'}}>Chọn Gói <span className="gold-text">Phù Hợp</span></h2>
        <div className="packages-grid">
          {packages.map(p => (
            <div key={p.name} className={`package-card ${p.highlight ? 'featured' : ''}`}>
              {p.highlight && <div className="pkg-badge">Phổ biến nhất</div>}
              <h3 className="pkg-name">{p.name}</h3>
              <div className="pkg-rate">{p.rate}<span>%/năm</span></div>
              <div className="pkg-details">
                <div>Trả trước tối thiểu: <strong>{p.deposit}%</strong></div>
                <div>Thời hạn tối đa: <strong>{p.term} tháng</strong></div>
              </div>
              <ul className="pkg-perks">
                {p.perks.map(k => <li key={k}><span className="perk-check">✓</span>{k}</li>)}
              </ul>
              <Link to="/contact" className={p.highlight ? 'btn-gold' : 'btn-outline'} style={{display:'block',textAlign:'center',marginTop:'auto'}}>
                Đăng ký
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* BANK PARTNERS */}
      <section className="banks-section">
        <div className="container">
          <h3 style={{textAlign:'center',marginBottom:'2rem',fontFamily:'var(--font-display)',color:'var(--gray)',fontSize:'0.9rem',letterSpacing:'0.15em',textTransform:'uppercase'}}>Đối tác ngân hàng</h3>
          <div className="banks-grid">
            {banks.map(b => (
              <div key={b.name} className="bank-card">
                <span className="bank-logo">{b.logo}</span>
                <div className="bank-name">{b.name}</div>
                <div className="bank-rate">Từ {b.rate}%/năm</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
