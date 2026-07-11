import { useState } from 'react'
import { useSiteData } from '../context/SiteDataContext'
import './Awards.css'

function ImageModal({ src, alt, onClose }) {
  return (
    <div className="award-modal-overlay" onClick={onClose}>
      <div className="award-modal" onClick={e => e.stopPropagation()}>
        <button className="award-modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <img src={src} alt={alt} className="award-modal-img" />
      </div>
    </div>
  )
}

function AwardItem({ award, onClick }) {
  const hasImage = award.image && award.image.trim() !== ''

  return (
    <div
      className={`award-card fade-in ${hasImage ? 'award-clickable' : ''}`}
      onClick={hasImage ? onClick : undefined}
      style={{ cursor: hasImage ? 'pointer' : 'default' }}
    >
      <div className="award-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="8" r="7"/>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
        </svg>
      </div>
      <div className="award-content">
        <div className="award-header">
          <h3 className="award-title">{award.title}</h3>
          <span className="award-date">{award.date}</span>
        </div>
        <p className="award-org">{award.org}</p>
        <p className="award-desc">{award.description}</p>
        {hasImage && (
          <span className="award-view-hint">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            点击查看证明
          </span>
        )}
      </div>
    </div>
  )
}

export default function Awards() {
  const { siteData } = useSiteData()
  const { schoolAwards, techAwards } = siteData
  const [modalImg, setModalImg] = useState(null)

  const renderSection = (data, id) => {
    if (!data.items.length) return null
    return (
      <section id={id} className="awards">
        <div className="container">
          <h2 className="section-title fade-in">{data.title}</h2>
          <p className="section-subtitle fade-in">
            {id === 'school-awards' ? '在学校获得的荣誉与成绩' : '编程竞赛、技术认证与实习经历'}
          </p>
          <div className="awards-list">
            {data.items.map((award, index) => (
              <div key={index} style={{ transitionDelay: `${index * 0.1}s` }}>
                <AwardItem
                  award={award}
                  onClick={() => setModalImg({ src: award.image, alt: award.title })}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      {renderSection(schoolAwards, 'school-awards')}
      {renderSection(techAwards, 'tech-awards')}

      {modalImg && (
        <ImageModal
          src={modalImg.src}
          alt={modalImg.alt}
          onClose={() => setModalImg(null)}
        />
      )}
    </>
  )
}
