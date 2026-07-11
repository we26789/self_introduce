import { useEffect, useState } from 'react'
import { useSiteData } from '../context/SiteDataContext'
import './Hero.css'

export default function Hero() {
  const [visible, setVisible] = useState(false)
  const { siteData } = useSiteData()
  const { hero } = siteData

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
  }, [])

  return (
    <section id="hero" className="hero">
      <div className="hero-bg-grid"></div>
      <div className={`hero-content ${visible ? 'visible' : ''}`}>
        {/* 左侧照片 */}
        {hero.photo && (
          <div className="hero-photo-wrap">
            <img src={hero.photo} alt={hero.name} className="hero-photo" />
          </div>
        )}

        {/* 右侧文字 */}
        <div className="hero-text">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            {hero.badge}
          </div>
          <h1 className="hero-title">
            你好，我是
            <span className="hero-name"> {hero.name}</span>
          </h1>
          <p className="hero-role">{hero.role}</p>
          <p className="hero-desc">
            {hero.description.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < hero.description.split('\n').length - 1 && <br />}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className={`hero-scroll ${visible ? 'visible' : ''}`}>
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>向下滚动</span>
      </div>
    </section>
  )
}
