import { useState } from 'react'
import { useSiteData } from '../../context/SiteDataContext'
import './editors.css'

const Chevron = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    className={`list-item-chevron ${open ? 'open' : ''}`}>
    <polyline points="9 18 15 12 9 6"/>
  </svg>
)

export default function AboutEditor() {
  const { siteData, updateSiteData } = useSiteData()
  const [form, setForm] = useState({
    paragraphs: [...siteData.about.paragraphs],
    stats: siteData.about.stats.map(s => ({ ...s })),
  })
  const [openPara, setOpenPara] = useState(null)
  const [openStat, setOpenStat] = useState(null)

  const updateParagraph = (index, value) => {
    const newParagraphs = [...form.paragraphs]
    newParagraphs[index] = value
    setForm({ ...form, paragraphs: newParagraphs })
    updateSiteData('about.paragraphs', newParagraphs)
  }

  const addParagraph = () => {
    const newParagraphs = [...form.paragraphs, '']
    setForm({ ...form, paragraphs: newParagraphs })
    updateSiteData('about.paragraphs', newParagraphs)
    setOpenPara(newParagraphs.length - 1)
  }

  const removeParagraph = (index) => {
    const newParagraphs = form.paragraphs.filter((_, i) => i !== index)
    setForm({ ...form, paragraphs: newParagraphs })
    updateSiteData('about.paragraphs', newParagraphs)
    setOpenPara(null)
  }

  const updateStat = (index, key, value) => {
    const newStats = form.stats.map((s, i) => i === index ? { ...s, [key]: value } : s)
    setForm({ ...form, stats: newStats })
    updateSiteData('about.stats', newStats)
  }

  const addStat = () => {
    const newStats = [...form.stats, { number: '', label: '' }]
    setForm({ ...form, stats: newStats })
    updateSiteData('about.stats', newStats)
    setOpenStat(newStats.length - 1)
  }

  const removeStat = (index) => {
    const newStats = form.stats.filter((_, i) => i !== index)
    setForm({ ...form, stats: newStats })
    updateSiteData('about.stats', newStats)
    setOpenStat(null)
  }

  return (
    <div className="editor-section">
      <h2>关于我</h2>
      <p className="editor-desc">编辑个人介绍内容和数据统计</p>

      <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 10 }}>介绍段落</label>
      {form.paragraphs.map((p, i) => (
        <div key={i} className="list-item">
          <div className="list-item-header" onClick={() => setOpenPara(openPara === i ? null : i)}>
            <div className="list-item-header-left">
              <Chevron open={openPara === i} />
              <span className="list-item-title">P{i + 1}</span>
              {p && <span className="list-item-subtitle">{p.substring(0, 40)}{p.length > 40 ? '...' : ''}</span>}
            </div>
            <div className="list-item-header-right">
              <button className="btn-remove" onClick={e => { e.stopPropagation(); removeParagraph(i) }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
          <div className={`list-item-body ${openPara === i ? 'open' : ''}`}>
            <textarea
              value={p}
              onChange={e => updateParagraph(i, e.target.value)}
              rows={8}
              spellCheck={false}
              style={{ width: '100%', padding: '12px 16px', border: '1.5px solid var(--color-border)', borderRadius: 8, fontSize: '0.95rem', fontFamily: 'var(--font-sans)', resize: 'vertical', outline: 'none', boxSizing: 'border-box', minHeight: '200px', lineHeight: '1.7' }}
            />
          </div>
        </div>
      ))}
      <button className="btn-add" onClick={addParagraph}>+ 添加段落</button>

      <div className="editor-divider"></div>

      <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 10 }}>数据统计</label>
      {form.stats.map((stat, i) => (
        <div key={i} className="list-item">
          <div className="list-item-header" onClick={() => setOpenStat(openStat === i ? null : i)}>
            <div className="list-item-header-left">
              <Chevron open={openStat === i} />
              <span className="list-item-title">{stat.number || '?'} {stat.label || '未命名'}</span>
            </div>
            <div className="list-item-header-right">
              <button className="btn-remove" onClick={e => { e.stopPropagation(); removeStat(i) }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
          <div className={`list-item-body ${openStat === i ? 'open' : ''}`}>
            <div className="editor-row">
              <div className="editor-field">
                <label>数值</label>
                <input type="text" value={stat.number} onChange={e => updateStat(i, 'number', e.target.value)} placeholder="3+" />
              </div>
              <div className="editor-field">
                <label>标签</label>
                <input type="text" value={stat.label} onChange={e => updateStat(i, 'label', e.target.value)} placeholder="年开发经验" />
              </div>
            </div>
          </div>
        </div>
      ))}
      <button className="btn-add" onClick={addStat}>+ 添加统计</button>
    </div>
  )
}
