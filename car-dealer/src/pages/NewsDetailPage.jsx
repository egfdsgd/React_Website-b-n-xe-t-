import { useParams, Link } from 'react-router-dom'
import { newsData } from '../data.js'
import './NewsDetailPage.css'

export default function NewsDetailPage() {
  const { id } = useParams()
  const article = newsData.find(n => n.id === Number(id))
  const others = newsData.filter(n => n.id !== Number(id)).slice(0, 3)
  if (!article) return <div className="container" style={{ padding: '5rem 2rem' }}><h2>Không tìm thấy bài viết</h2><Link to="/news" className="btn-gold" style={{ display: 'inline-block', marginTop: '1rem' }}>← Quay lại</Link></div>

  return (
    <div className="ndetail-page">
      <div className="ndetail-hero">
        <img src={article.image} alt={article.title} />
        <div className="ndetail-hero-overlay" />
        <div className="ndetail-hero-content container">
          <Link to="/news" className="back-link">← Tin tức</Link>
          <span className="ndetail-cat">{article.category}</span>
          <h1 className="ndetail-title">{article.title}</h1>
          <div className="ndetail-meta">
            <span>✍ {article.author}</span>
            <span>📅 {article.date}</span>
            <span>⏱ {article.readTime} đọc</span>
          </div>
        </div>
      </div>

      <div className="ndetail-body container">
        <div className="ndetail-main">
          <p className="ndetail-lead">{article.excerpt}</p>
          {(article.content || article.excerpt).split('\n\n').map((para, i) => (
            <p key={i} className="ndetail-para">{para}</p>
          ))}
          <div className="ndetail-tags">
            {article.tags.map(t => <span key={t} className="ndetail-tag">#{t}</span>)}
          </div>
          <div className="ndetail-cta">
            <h3>Quan tâm đến xe này?</h3>
            <p>Đến showroom AutoVision để trải nghiệm thực tế và nhận tư vấn miễn phí.</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/showroom" className="btn-gold">Xem trong Showroom</Link>
              <Link to="/test-drive" className="btn-outline">Đặt lái thử</Link>
            </div>
          </div>
        </div>

        <div className="ndetail-sidebar">
          <h3 className="sidebar-title">Bài viết liên quan</h3>
          {others.map(n => (
            <Link key={n.id} to={`/news/${n.id}`} className="sidebar-news-card">
              <img src={n.image} alt={n.title} />
              <div>
                <span className="snc-cat">{n.category}</span>
                <p className="snc-title">{n.title}</p>
                <span className="snc-date">{n.date}</span>
              </div>
            </Link>
          ))}

          <div className="sidebar-cta">
            <h4>Đặt lịch lái thử</h4>
            <p>Trải nghiệm trực tiếp hoàn toàn miễn phí</p>
            <Link to="/test-drive" className="btn-gold" style={{ display: 'block', textAlign: 'center', marginTop: '1rem' }}>Đặt ngay</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
