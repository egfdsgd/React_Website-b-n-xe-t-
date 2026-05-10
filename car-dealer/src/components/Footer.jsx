import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">⬡ AUTO<strong>VISION</strong></Link>
          <p>Showroom xe hơi hạng sang hàng đầu Việt Nam. Hơn 15 năm mang đến những chiếc xe đẳng cấp và dịch vụ tận tâm nhất.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">F</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Youtube">YT</a>
            <a href="#" aria-label="Tiktok">TK</a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Xe Hơi</h4>
          <ul>
            <li><Link to="/showroom">Tất cả xe</Link></li>
            <li><Link to="/showroom?category=SUV">SUV & Crossover</Link></li>
            <li><Link to="/showroom?category=Sport">Xe Thể Thao</Link></li>
            <li><Link to="/showroom?category=Sedan">Sedan</Link></li>
            <li><Link to="/compare">So sánh xe</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Dịch Vụ</h4>
          <ul>
            <li><Link to="/test-drive">Đặt lái thử</Link></li>
            <li><Link to="/finance">Tài chính & Vay</Link></li>
            <li><Link to="/trade-in">Định giá xe cũ</Link></li>
            <li><Link to="/service">Bảo dưỡng</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Thông Tin</h4>
          <ul>
            <li><Link to="/about">Về chúng tôi</Link></li>
            <li><Link to="/news">Tin tức & Đánh giá</Link></li>
            <li><Link to="/contact">Liên hệ</Link></li>
            <li><a href="#">Tuyển dụng</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Liên Hệ</h4>
          <ul>
            <li>📍 123 Lê Duẩn, Q.1, TP.HCM</li>
            <li>📞 1900 8888 99</li>
            <li>✉️ info@autovision.vn</li>
            <li>🕐 Thứ 2 – CN: 8:00 – 20:00</li>
            <li style={{marginTop:'0.5rem'}}><a href="#" style={{color:'var(--gold)'}}>📍 CN Hà Nội: 45 Hoàng Cầu</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-awards container">
        <span>🏆 Top 10 Đại Lý Uy Tín 2023</span>
        <span>⭐ BMW Partner Dealer</span>
        <span>🤝 Mercedes-Benz Authorized</span>
        <span>✅ ISO 9001:2015 Certified</span>
      </div>
      <div className="footer-bottom container">
        <p>© 2024 AutoVision. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Điều khoản sử dụng</a>
          <a href="#">Chính sách bảo mật</a>
          <a href="#">Cookie</a>
        </div>
      </div>
    </footer>
  )
}
