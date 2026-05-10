import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { bookTestDrive } from '../features/products/cartSlice.js'
import './ContactPage.css'

export default function ContactPage() {
  const dispatch = useDispatch()
  const [form, setForm] = useState({ name: '', phone: '', email: '', car: '', date: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = () => {
    if (!form.name || !form.phone) return
    dispatch(bookTestDrive({ ...form, id: Date.now() }))
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      <div className="contact-hero container">
        <span className="section-tag">Kết nối với chúng tôi</span>
        <h1 className="section-title">Liên Hệ &<br /><span className="gold-text">Lái Thử Xe</span></h1>
      </div>

      <div className="contact-body container">
        <div className="contact-info">
          <h3>Thông tin showroom</h3>
          <div className="info-items">
            {[
              { icon: '📍', label: 'Địa chỉ', val: '123 Đường Lê Duẩn, Quận 1, TP. Hồ Chí Minh' },
              { icon: '📞', label: 'Hotline', val: '1900 8888 99' },
              { icon: '✉️', label: 'Email', val: 'info@autovision.vn' },
              { icon: '🕐', label: 'Giờ mở cửa', val: 'Thứ 2 – Chủ nhật: 8:00 – 20:00' },
            ].map(i => (
              <div key={i.label} className="info-item">
                <span className="info-icon">{i.icon}</span>
                <div>
                  <div className="info-label">{i.label}</div>
                  <div className="info-val">{i.val}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-map">
            <div className="map-placeholder">
              <span>📍 AutoVision Showroom</span>
              <p>123 Lê Duẩn, Q.1, TP.HCM</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrap">
          {submitted ? (
            <div className="success-box">
              <div className="success-icon">✓</div>
              <h3>Đặt lịch thành công!</h3>
              <p>Chúng tôi sẽ liên hệ với <strong>{form.name}</strong> trong vòng 30 phút.</p>
              <button className="btn-gold" onClick={() => setSubmitted(false)}>Đặt lịch khác</button>
            </div>
          ) : (
            <div className="contact-form">
              <h3>Đăng ký lái thử & tư vấn</h3>
              <div className="form-grid">
                <div className="form-field">
                  <label>Họ tên *</label>
                  <input name="name" value={form.name} onChange={handle} placeholder="Nguyễn Văn A" />
                </div>
                <div className="form-field">
                  <label>Số điện thoại *</label>
                  <input name="phone" value={form.phone} onChange={handle} placeholder="0901 234 567" />
                </div>
                <div className="form-field">
                  <label>Email</label>
                  <input name="email" value={form.email} onChange={handle} placeholder="email@example.com" />
                </div>
                <div className="form-field">
                  <label>Dòng xe quan tâm</label>
                  <input name="car" value={form.car} onChange={handle} placeholder="BMW X7, Mercedes GLE..." />
                </div>
                <div className="form-field full">
                  <label>Ngày muốn lái thử</label>
                  <input name="date" type="date" value={form.date} onChange={handle} />
                </div>
                <div className="form-field full">
                  <label>Ghi chú</label>
                  <textarea name="message" value={form.message} onChange={handle} placeholder="Thông tin thêm..." rows={4} />
                </div>
              </div>
              <button className="btn-gold" onClick={submit} style={{ width: '100%', marginTop: '1rem' }}>
                Đăng ký ngay
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
