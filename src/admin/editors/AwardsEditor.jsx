import { useState } from 'react'
import { useSiteData } from '../../context/SiteDataContext'
import './editors.css'

const Chevron = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    className={`list-item-chevron ${open ? 'open' : ''}`}>
    <polyline points="9 18 15 12 9 6"/>
  </svg>
)

function AwardList({ label, data, onChange }) {
  const [openIndex, setOpenIndex] = useState(null)

  const updateItem = (index, key, value) => {
    const newItems = data.items.map((a, i) => i === index ? { ...a, [key]: value } : a)
    onChange({ ...data, items: newItems })
  }

  const handleImageUpload = (index, file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => {
      updateItem(index, 'image', e.target.result)
    }
    reader.readAsDataURL(file)
  }

  const addItem = () => {
    const newItems = [...data.items, { title: '', org: '', date: '', description: '', image: '' }]
    onChange({ ...data, items: newItems })
    setOpenIndex(newItems.length - 1)
  }

  const removeItem = (index) => {
    const newItems = data.items.filter((_, i) => i !== index)
    onChange({ ...data, items: newItems })
    setOpenIndex(null)
  }

  return (
    <div>
      <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 10 }}>{label}</label>
      {data.items.map((award, i) => (
        <div key={i} className="list-item">
          <div className="list-item-header" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
            <div className="list-item-header-left">
              <Chevron open={openIndex === i} />
              <span className="list-item-title">{award.title || '新奖项'}</span>
              {award.org && <span className="list-item-subtitle">{award.org} · {award.date}</span>}
            </div>
            <div className="list-item-header-right">
              {award.image && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              )}
              <button className="btn-remove" onClick={e => { e.stopPropagation(); removeItem(i) }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>

          <div className={`list-item-body ${openIndex === i ? 'open' : ''}`}>
            <div className="editor-field">
              <label>奖项名称</label>
              <input type="text" value={award.title} onChange={e => updateItem(i, 'title', e.target.value)} placeholder="例：优秀学生奖学金" />
            </div>

            <div className="editor-row">
              <div className="editor-field">
                <label>颁发机构</label>
                <input type="text" value={award.org} onChange={e => updateItem(i, 'org', e.target.value)} placeholder="例：XX大学" />
              </div>
              <div className="editor-field">
                <label>获奖时间</label>
                <input type="text" value={award.date} onChange={e => updateItem(i, 'date', e.target.value)} placeholder="例：2024" />
              </div>
            </div>

            <div className="editor-field">
              <label>获奖描述</label>
              <textarea value={award.description} onChange={e => updateItem(i, 'description', e.target.value)} rows={2} placeholder="描述你的获奖经历..." />
            </div>

            <div className="editor-field">
              <label>奖状/证明图片</label>
              <div className="image-upload-area">
                {award.image ? (
                  <div className="image-preview">
                    <img src={award.image} alt={award.title} />
                    <div className="image-preview-actions">
                      <button className="btn-remove-img" onClick={() => updateItem(i, 'image', '')}>移除图片</button>
                    </div>
                  </div>
                ) : (
                  <label className="image-upload-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                    <span>点击上传图片</span>
                    <span className="upload-hint">支持 JPG、PNG 格式</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={e => handleImageUpload(i, e.target.files[0])}
                      style={{ display: 'none' }}
                    />
                  </label>
                )}
              </div>
              <p className="field-hint">上传后，前台点击该奖项可查看大图</p>
            </div>
          </div>
        </div>
      ))}
      <button className="btn-add" onClick={addItem}>+ 添加奖项</button>
    </div>
  )
}

export default function AwardsEditor() {
  const { siteData, updateSiteData } = useSiteData()
  const [schoolForm, setSchoolForm] = useState({
    title: siteData.schoolAwards.title,
    items: siteData.schoolAwards.items.map(a => ({ ...a })),
  })
  const [techForm, setTechForm] = useState({
    title: siteData.techAwards.title,
    items: siteData.techAwards.items.map(a => ({ ...a })),
  })

  const handleSchoolChange = (newData) => {
    setSchoolForm(newData)
    updateSiteData('schoolAwards', newData)
  }

  const handleTechChange = (newData) => {
    setTechForm(newData)
    updateSiteData('techAwards', newData)
  }

  return (
    <div className="editor-section">
      <h2>荣誉奖项</h2>
      <p className="editor-desc">分为校园荣誉和技术成就两个板块，支持上传奖状图片</p>

      <div className="editor-field">
        <label>校园荣誉标题</label>
        <input type="text" value={schoolForm.title} onChange={e => {
          const newForm = { ...schoolForm, title: e.target.value }
          setSchoolForm(newForm)
          updateSiteData('schoolAwards.title', e.target.value)
        }} />
      </div>

      <AwardList label="校园荣誉列表" data={schoolForm} onChange={handleSchoolChange} />

      <div className="editor-divider"></div>

      <div className="editor-field">
        <label>技术成就标题</label>
        <input type="text" value={techForm.title} onChange={e => {
          const newForm = { ...techForm, title: e.target.value }
          setTechForm(newForm)
          updateSiteData('techAwards.title', e.target.value)
        }} />
      </div>

      <AwardList label="技术成就列表" data={techForm} onChange={handleTechChange} />
    </div>
  )
}
