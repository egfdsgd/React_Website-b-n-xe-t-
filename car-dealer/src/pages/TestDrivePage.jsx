import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import './TestDrivePage.css'

const timeSlots = ['09:00', '10:00', '11:00', '13:30', '14:30', '15:30', '16:30', '17:30']

export default function TestDrivePage() {
  const allCars = useSelector(s => s.products.all)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ car: '', date: '', time: '', name: '', phone: '', email: '', note: '' })
  const [done, setDone] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  if (done) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="td-success">
        <div className="tds-icon">✓</div>
        <h2>Đặt lịch thành công!</h2>
        <p>Cảm ơn <strong>{form.name}</strong>! Lịch lái thử <strong>{form.car}</strong><br />vào lúc <strong>{form.time} ngày {form.date}</strong> đã được xác nhận.</p>
        <p style={{ color: 'var(--gray)', fontSize: '0.85rem' }}>Chúng tôi sẽ gọi xác nhận qua số <strong>{form.phone}</strong> trong vòng 30 phút.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
          <button className="btn-gold" onClick={() => { setDone(false); setStep(1); setForm({ car: '', date: '', time: '', name: '', phone: '', email: '', note: '' }) }}>Đặt lịch khác</button>
          <Link to="/showroom" className="btn-outline">Xem thêm xe</Link>
        </div>
      </div>
    </div>
  )

  return (
    <div className="td-page">
      <section className="page-hero">
        <div className="ph-bg"><img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=80" alt="Test drive" /><div className="ph-overlay" /></div>
        <div className="ph-content container">
          <span className="section-tag">Trải nghiệm trực tiếp</span>
          <h1 className="section-title">Đặt Lịch<br /><span className="gold-text">Lái Thử Miễn Phí</span></h1>
          <p>Chọn xe, chọn ngày, và cảm nhận sự khác biệt trực tiếp. Hoàn toàn miễn phí.</p>
        </div>
      </section>

      <div className="td-body container">
        {/* STEPS INDICATOR */}
        <div className="td-steps">
          {['Chọn xe', 'Chọn thời gian', 'Thông tin'].map((s, i) => (
            <div key={s} className={`td-step ${step >= i + 1 ? 'active' : ''} ${step === i + 1 ? 'current' : ''}`}>
              <div className="tds-num">{step > i + 1 ? '✓' : i + 1}</div>
              <span>{s}</span>
              {i < 2 && <div className="tds-line" />}
            </div>
          ))}
        </div>

        <div className="td-content">
          {step === 1 && (
            <div className="td-step-panel">
              <h2>Chọn xe bạn muốn lái thử</h2>
              <div className="car-select-grid">
                {allCars.map(car => (
                  <div
                    key={car.id}
                    className={`car-select-card ${form.car === car.name ? 'selected' : ''}`}
                    onClick={() => set('car', car.name)}
                  >
                    <img src={car.image} alt={car.name} />
                    <div className="csc-overlay" />
                    {car.badge && <span className="csc-badge">{car.badge}</span>}
                    <div className="csc-info">
                      <div className="csc-brand">{car.brand}</div>
                      <div className="csc-name">{car.name}</div>
                    </div>
                    {form.car === car.name && <div className="csc-check">✓</div>}
                  </div>
                ))}
              </div>
              <div className="td-nav">
                <div />
                <button className="btn-gold" onClick={() => form.car && setStep(2)} style={{ opacity: form.car ? 1 : 0.4 }}>
                  Tiếp theo →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="td-step-panel">
              <h2>Chọn ngày & giờ lái thử</h2>
              <div className="datetime-wrap">
                <div className="dt-section">
                  <label>Ngày lái thử</label>
                  <input type="date" value={form.date} onChange={e => set('date', e.target.value)} className="dt-input" min={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="dt-section">
                  <label>Khung giờ</label>
                  <div className="time-grid">
                    {timeSlots.map(t => (
                      <button key={t} className={`time-slot ${form.time === t ? 'selected' : ''}`} onClick={() => set('time', t)}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="td-nav">
                <button className="btn-outline" onClick={() => setStep(1)}>← Quay lại</button>
                <button className="btn-gold" onClick={() => form.date && form.time && setStep(3)} style={{ opacity: form.date && form.time ? 1 : 0.4 }}>
                  Tiếp theo →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="td-step-panel">
              <h2>Thông tin liên hệ</h2>
              <div className="td-form-summary">
                <div className="tfs-item"><span>Xe chọn:</span><strong>{form.car}</strong></div>
                <div className="tfs-item"><span>Ngày:</span><strong>{form.date}</strong></div>
                <div className="tfs-item"><span>Giờ:</span><strong>{form.time}</strong></div>
              </div>
              <div className="td-form-grid">
                <div className="form-field">
                  <label>Họ tên *</label>
                  <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Nguyễn Văn A" />
                </div>
                <div className="form-field">
                  <label>Số điện thoại *</label>
                  <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="0901 234 567" />
                </div>
                <div className="form-field full">
                  <label>Email</label>
                  <input value={form.email} onChange={e => set('email', e.target.value)} placeholder="email@example.com" />
                </div>
                <div className="form-field full">
                  <label>Ghi chú thêm</label>
                  <textarea value={form.note} onChange={e => set('note', e.target.value)} placeholder="Bạn muốn kiểm tra tính năng nào đặc biệt?" rows={3} />
                </div>
              </div>
              <div className="td-nav">
                <button className="btn-outline" onClick={() => setStep(2)}>← Quay lại</button>
                <button className="btn-gold" onClick={() => form.name && form.phone && setDone(true)} style={{ opacity: form.name && form.phone ? 1 : 0.4 }}>
                  Xác nhận đặt lịch ✓
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* WHY TEST DRIVE */}
      <section className="why-td container">
        <h2 className="section-title" style={{ marginBottom: '3rem' }}>Tại Sao Nên <span className="gold-text">Lái Thử?</span></h2>
        <div className="why-grid">
          {[
            { icon: '🎯', title: 'Quyết định chính xác hơn', desc: '90% khách hàng chọn xe khác sau khi lái thử nhiều mẫu.' },
            { icon: '🆓', title: 'Hoàn toàn miễn phí', desc: 'Không phí, không áp lực. Trải nghiệm thoải mái trong 30-60 phút.' },
            { icon: '👨‍🏫', title: 'Chuyên gia đồng hành', desc: 'Kỹ thuật viên giàu kinh nghiệm sẽ giới thiệu từng tính năng.' },
            { icon: '🛣️', title: 'Lộ trình thực tế', desc: 'Lái trên cả đường phố và cao tốc để cảm nhận toàn diện.' },
          ].map(w => (
            <div key={w.title} className="why-card">
              <div className="why-icon">{w.icon}</div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
