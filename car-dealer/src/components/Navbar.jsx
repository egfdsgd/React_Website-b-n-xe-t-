import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './Navbar.css'

const menuData = [
  {
    label: 'Xe Hơi',
    children: [
      { to: '/showroom', label: 'Tất cả xe', desc: 'Khám phá 500+ mẫu xe' },
      { to: '/showroom?category=SUV', label: 'SUV & Crossover', desc: 'Đa địa hình, rộng rãi' },
      { to: '/showroom?category=Sport', label: 'Xe Thể Thao', desc: 'Hiệu suất đỉnh cao' },
      { to: '/showroom?category=Sedan', label: 'Sedan', desc: 'Thanh lịch, sang trọng' },
      { to: '/compare', label: 'So sánh xe', desc: 'Chọn xe phù hợp nhất' },
    ],
  },
  {
    label: 'Dịch Vụ',
    children: [
      { to: '/test-drive', label: 'Đặt lái thử', desc: 'Trải nghiệm trực tiếp' },
      { to: '/finance', label: 'Tài chính & Vay', desc: 'Hỗ trợ vay 0% lãi suất' },
      { to: '/trade-in', label: 'Định giá xe cũ', desc: 'Đổi xe - nhận ưu đãi' },
      { to: '/service', label: 'Bảo dưỡng', desc: 'Trung tâm dịch vụ chuẩn' },
    ],
  },
  { label: 'Tin Tức', to: '/news' },
  { label: 'Về Chúng Tôi', to: '/about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const location = useLocation()
  const cartCount = useSelector(state => state.cart.items.length)
  const favCount = useSelector(state => state.products.favorites.length)
  const closeTimer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false); setActiveMenu(null) }, [location])

  const handleMouseEnter = (idx) => { clearTimeout(closeTimer.current); setActiveMenu(idx) }
  const handleMouseLeave = () => { closeTimer.current = setTimeout(() => setActiveMenu(null), 150) }

  return (
    <>
      <div className="topbar">
        <div className="topbar-inner container">
          <span>📞 Hotline: <strong>1900 8888 99</strong></span>
          <span>🕐 Mở cửa: Thứ 2 – CN 8:00–20:00</span>
          <span>📍 123 Lê Duẩn, Q.1, TP.HCM</span>
        </div>
      </div>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner container">
          <Link to="/" className="nav-logo">
            <span className="logo-hex">⬡</span>
            <span>AUTO<strong>VISION</strong></span>
          </Link>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {menuData.map((item, idx) => (
              <li key={idx} className={item.children ? 'has-dropdown' : ''}
                onMouseEnter={() => item.children && handleMouseEnter(idx)}
                onMouseLeave={handleMouseLeave}>
                {item.to ? (
                  <Link to={item.to} className={location.pathname === item.to ? 'active' : ''}>{item.label}</Link>
                ) : (
                  <button className={`nav-btn ${activeMenu === idx ? 'active' : ''}`}>{item.label} <span className="chevron">▾</span></button>
                )}
                {item.children && activeMenu === idx && (
                  <div className="dropdown" onMouseEnter={() => clearTimeout(closeTimer.current)} onMouseLeave={handleMouseLeave}>
                    {item.children.map(c => (
                      <Link key={c.to} to={c.to} className="dropdown-item">
                        <span className="di-label">{c.label}</span>
                        <span className="di-desc">{c.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <Link to="/compare" className="nav-icon-btn" title="So sánh">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
            </Link>
            <Link to="/favorites" className="nav-icon-btn" title="Yêu thích">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              {favCount > 0 && <span className="badge">{favCount}</span>}
            </Link>
            <Link to="/cart" className="nav-icon-btn" title="Giỏ hàng">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </Link>
            <Link to="/test-drive" className="nav-cta">Lái Thử Ngay</Link>
            <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
          </div>
        </div>
      </nav>
    </>
  )
}
