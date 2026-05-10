import { useState } from 'react'
import { Link } from 'react-router-dom'
import './TradeInPage.css'

const brands = ['Toyota', 'Honda', 'BMW', 'Mercedes', 'Hyundai', 'Kia', 'Mazda', 'Ford', 'Audi', 'Porsche', 'VinFast', 'Mitsubishi']
const conditions = [
  { value: 'excellent', label: 'Xuất sắc', desc: 'Như mới, không trầy xước', multiplier: 0.85 },
  { value: 'good', label: 'Tốt', desc: 'Trầy xước nhỏ, nội thất tốt', multiplier: 0.75 },
  { value: 'fair', label: 'Trung bình', desc: 'Một số lỗi nhỏ, cần sửa', multiplier: 0.6 },
  { value: 'poor', label: 'Cần sửa', desc: 'Nhiều hỏng hóc cần xử lý', multiplier: 0.45 },
]

const baseValues = { Toyota: 800, Honda: 750, BMW: 1500, Mercedes: 1600, Hyundai: 600, Kia: 580, Mazda: 700, Ford: 650, Audi: 1200, Porsche: 3000, VinFast: 700, Mitsubishi: 580 }

function formatM(v) { return v >= 1000 ? (v / 1000).toFixed(1) + ' tỷ' : v + ' triệu' }

export default function TradeInPage() {
  const [form, setForm] = useState({ brand: '', year: '', km: '', condition: '' })
  const [estimate, setEstimate] = useState(null)
  const [step, setStep] = useState(1)
  const [booked, setBooked] = useState(false)
  const [contact, setContact] = useState({ name: '', phone: '' })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const calculate = () => {
    const base = baseValues[form.brand] || 700
    const ageDiscount = Math.max(0, 1 - (2024 - parseInt(form.year)) * 0.12)
    const kmDiscount = Math.max(0.6, 1 - parseInt(form.km) / 400000)
    const cond = conditions.find(c => c.value === form.condition)
    const val = base * ageDiscount * kmDiscount * (cond?.multiplier || 0.7)
    const low = Math.round(val * 0.9)
    const high = Math.round(val * 1.1)
    setEstimate({ low, high, mid: Math.round(val) })
    setStep(2)
  }

  const canCalc = form.brand && form.year && form.km && form.condition

  if (booked) return (
    <div style={{minHeight:'60vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem'}}>
      <div className="ti-success">
        <div className="tis-icon">✓</div>
        <h2>Đặt lịch định giá thành công!</h2>
        <p>Chuyên viên sẽ liên hệ <strong>{contact.phone}</strong> để xác nhận lịch hẹn.<br />Thời gian định giá trực tiếp khoảng 30-45 phút.</p>
        <div style={{display:'flex',gap:'1rem',justifyContent:'center',marginTop:'2rem',flexWrap:'wrap'}}>
          <button className="btn-gold" onClick={() => { setBooked(false); setStep(1); setEstimate(null); setForm({ brand:'',year:'',km:'',condition:'' }) }}>Định giá xe khác</button>
          <Link to="/showroom" className="btn-outline">Xem xe đổi</Link>
        </div>
      </div>
    </div>
  )

  return (
    <div className="tradein-page">
      <section className="page-hero">
        <div className="ph-bg"><img src="https://images.unsplash.com/photo-1549924231-f129b911e442?w=1600&q=80" alt="Trade-in" /><div className="ph-overlay" /></div>
        <div className="ph-content container">
          <span className="section-tag">Đổi xe cũ lấy xe mới</span>
          <h1 className="section-title">Định Giá<br /><span className="gold-text">Xe Cũ Của Bạn</span></h1>
          <p>Nhận định giá chính xác và ưu đãi đặc biệt khi đổi xe tại AutoVision</p>
        </div>
      </section>

      <div className="ti-body container">
        <div className="ti-main">
          {step === 1 && (
            <div className="ti-form-card">
              <h2>Thông tin xe của bạn</h2>

              <div className="ti-field">
                <label>Hãng xe *</label>
                <div className="brand-pills">
                  {brands.map(b => <button key={b} className={`brand-pill ${form.brand === b ? 'active' : ''}`} onClick={() => set('brand', b)}>{b}</button>)}
                </div>
              </div>

              <div className="ti-form-row">
                <div className="ti-field">
                  <label>Năm sản xuất *</label>
                  <select value={form.year} onChange={e => set('year', e.target.value)} className="ti-select">
                    <option value="">Chọn năm</option>
                    {Array.from({length: 15}, (_, i) => 2024 - i).map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div className="ti-field">
                  <label>Số km đã đi *</label>
                  <select value={form.km} onChange={e => set('km', e.target.value)} className="ti-select">
                    <option value="">Chọn số km</option>
                    {[5000,10000,20000,30000,50000,70000,100000,150000,200000].map(k => <option key={k} value={k}>{k.toLocaleString()} km</option>)}
                  </select>
                </div>
              </div>

              <div className="ti-field">
                <label>Tình trạng xe *</label>
                <div className="condition-grid">
                  {conditions.map(c => (
                    <div key={c.value} className={`condition-card ${form.condition === c.value ? 'active' : ''}`} onClick={() => set('condition', c.value)}>
                      <div className="cc-label">{c.label}</div>
                      <div className="cc-desc">{c.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="btn-gold" onClick={calculate} style={{opacity: canCalc ? 1 : 0.4, width:'100%', marginTop:'1rem', padding:'1rem'}} disabled={!canCalc}>
                Xem định giá ngay →
              </button>
            </div>
          )}

          {step === 2 && estimate && (
            <div className="ti-result-wrap">
              <div className="ti-result-card">
                <div className="tir-header">
                  <span className="section-tag">Kết quả định giá sơ bộ</span>
                  <h2>Xe {form.brand} năm {form.year}</h2>
                </div>
                <div className="tir-range">
                  <div className="tir-low">{formatM(estimate.low)}</div>
                  <div className="tir-sep">–</div>
                  <div className="tir-high">{formatM(estimate.high)}</div>
                </div>
                <div className="tir-estimate">Định giá dự kiến: <strong>{formatM(estimate.mid)} triệu đ</strong></div>
                <div className="tir-note">*Giá định giá thực tế sau khi kiểm tra trực tiếp sẽ chính xác hơn</div>

                <div className="tir-bonus">
                  <h3>🎁 Ưu đãi đổi xe tại AutoVision</h3>
                  <ul>
                    <li><span>✓</span> Cộng thêm 5% giá trị khi đổi sang xe trong showroom</li>
                    <li><span>✓</span> Miễn phí thủ tục sang tên xe mới</li>
                    <li><span>✓</span> Tặng bảo hiểm thân vỏ 1 năm</li>
                    <li><span>✓</span> Hỗ trợ đăng kiểm xe cũ trước khi bàn giao</li>
                  </ul>
                </div>

                <div style={{display:'flex',gap:'1rem',flexWrap:'wrap'}}>
                  <div style={{flex:1,minWidth:'200px'}}>
                    <div className="ti-field" style={{marginBottom:'0.75rem'}}>
                      <label>Họ tên của bạn</label>
                      <input value={contact.name} onChange={e => setContact(c => ({...c,name:e.target.value}))} placeholder="Nguyễn Văn A" className="ti-input" />
                    </div>
                    <div className="ti-field">
                      <label>Số điện thoại</label>
                      <input value={contact.phone} onChange={e => setContact(c => ({...c,phone:e.target.value}))} placeholder="0901 234 567" className="ti-input" />
                    </div>
                  </div>
                </div>

                <div style={{display:'flex',gap:'1rem',marginTop:'1.5rem',flexWrap:'wrap'}}>
                  <button className="btn-gold" onClick={() => contact.name && contact.phone && setBooked(true)} style={{opacity: contact.name && contact.phone ? 1 : 0.4}}>
                    Đặt lịch định giá chính xác
                  </button>
                  <button className="btn-outline" onClick={() => { setStep(1); setEstimate(null) }}>Định giá lại</button>
                  <Link to="/showroom" className="btn-outline">Xem xe để đổi</Link>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="ti-sidebar">
          <div className="ti-why">
            <h3>Tại sao đổi xe tại AutoVision?</h3>
            {[
              { icon:'💰', text:'Giá thu mua cạnh tranh nhất thị trường' },
              { icon:'⚡', text:'Quy trình nhanh chóng, thanh toán ngay' },
              { icon:'📋', text:'Hỗ trợ toàn bộ thủ tục giấy tờ' },
              { icon:'🚗', text:'Ưu đãi đặc biệt khi đổi xe mới' },
              { icon:'🛡', text:'Cam kết mua lại giá đã thỏa thuận' },
            ].map(i => (
              <div key={i.text} className="why-item"><span>{i.icon}</span><p>{i.text}</p></div>
            ))}
          </div>
          <div className="ti-steps-widget">
            <h3>Quy trình đổi xe</h3>
            {['Định giá xe cũ', 'Kiểm tra thực tế', 'Thỏa thuận giá', 'Chọn xe mới', 'Bàn giao & sang tên'].map((s, i) => (
              <div key={s} className="tiw-step">
                <div className="tiw-num">{i+1}</div>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
