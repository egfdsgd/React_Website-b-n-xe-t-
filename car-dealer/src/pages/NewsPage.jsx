import { useState } from 'react'
import { Link } from 'react-router-dom'
import { newsData } from '../data.js'
import './NewsPage.css'

const cats = ['Tất cả', 'Ra mắt mới', 'Công nghệ', 'Siêu xe', 'Tư vấn', 'Tài chính']

export default function NewsPage() {
  const [active, setActive] = useState('Tất cả')
  const filtered = active === 'Tất cả' ? newsData : newsData.filter(n => n.category === active)
  const [hero, ...rest] = filtered

  return (
    <div className="news-page">
      <section className="page-hero">
        <div className="ph-bg"><img src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&q=80" alt="News" /><div className="ph-overlay" /></div>
        <div className="ph-content container">
          <span className="section-tag">Thông tin xe hơi</span>
          <h1 className="section-title">Tin Tức &<br /><span className="gold-text">Đánh Giá Xe</span></h1>
        </div>
      </section>

      <div className="news-body container">
        <div className="news-cats">
          {cats.map(c => <button key={c} className={`cat-tab ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>{c}</button>)}
        </div>

        {hero && (
          <Link to={`/news/${hero.id}`} className="news-hero-card">
            <div className="nhc-img"><img src={hero.image} alt={hero.title} /><div className="nhc-overlay" /></div>
            <div className="nhc-content">
              <span className="nhc-cat">{hero.category}</span>
              <h2 className="nhc-title">{hero.title}</h2>
              <p className="nhc-excerpt">{hero.excerpt}</p>
              <div className="nhc-meta">
                <span>✍ {hero.author}</span>
                <span>📅 {hero.date}</span>
                <span>⏱ {hero.readTime} đọc</span>
              </div>
            </div>
          </Link>
        )}

        <div className="news-grid">
          {rest.map(n => (
            <Link key={n.id} to={`/news/${n.id}`} className="news-card">
              <div className="nc-img"><img src={n.image} alt={n.title} loading="lazy" /><div className="nc-overlay" /></div>
              <div className="nc-body">
                <span className="nc-cat">{n.category}</span>
                <h3 className="nc-title">{n.title}</h3>
                <p className="nc-excerpt">{n.excerpt}</p>
                <div className="nc-meta">
                  <span>{n.author}</span>
                  <span>{n.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
