import { useSiteData } from '../context/SiteDataContext'
import './About.css'

export default function About() {
  const { siteData } = useSiteData()
  const { about } = siteData

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title fade-in">关于我</h2>
        <p className="section-subtitle fade-in">了解我的故事和理念</p>

        <div className="about-card fade-in">
          <div className="about-content">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <div className="about-stats">
              {about.stats.map((stat, i) => (
                <div key={i} className="stat-item">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
