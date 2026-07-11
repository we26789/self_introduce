import { useState } from 'react'
import { useSiteData, compressImage } from '../../context/SiteDataContext'
import './editors.css'

const Chevron = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    className={`list-item-chevron ${open ? 'open' : ''}`}>
    <polyline points="9 18 15 12 9 6"/>
  </svg>
)

function AwardItem({ award, index, openIndex, setOpenIndex, updateItem, removeItem, handleImageUpload }) {
  const isOpen = openIndex === index

  return (
    <div className="list-item">
      <div className="list-item-header" onClick={() => setOpenIndex(isOpen ? null : index)}>
        <div className="list-item-header-left">
          <Chevron open={isOpen} />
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
          <button className="btn-remove" onClick={e => { e.stopPropagation(); removeItem(index) }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <div className={`list-item-body ${isOpen ? 'open' : ''}`}>
        <div className="editor-field">
          <label>奖项名称</label>
          <input type="text" value={award.title} onChange={e => updateItem(index, 'title', e.target.value)} placeholder="例：优秀学生奖学金" />
        </div>

        <div className="editor-row">
          <div className="editor-field">
            <label>颁发机构</label>
            <input type="text" value={award.org} onChange={e => updateItem(index, 'org', e.target.value)} placeholder="例：XX大学" />
          </div>
          <div className="editor-field">
            <label>获奖时间</label>
            <input type="text" value={award.date} onChange={e => updateItem(index, 'date', e.target.value)} placeholder="例：2024" />
          </div>
        </div>

        <div className="editor-field">
          <label>获奖描述</label>
          <textarea value={award.description} onChange={e => updateItem(index, 'description', e.target.value)} rows={6} spellCheck={false} placeholder="描述你的获奖经历..." style={{ minHeight: '150px' }} />
        </div>

        <div className="editor-field">
          <label>奖状/证明图片</label>
          <div className="image-upload-area">
            {award.image ? (
              <div className="image-preview">
                <img src={award.image} alt={award.title} />
                <div className="image-preview-actions">
                  <button className="btn-remove-img" onClick={() => updateItem(index, 'image', '')}>移除图片</button>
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
                <input type="file" accept="image/*" onChange={e => handleImageUpload(index, e.target.files[0])} style={{ display: 'none' }} />
              </label>
            )}
          </div>
          <p className="field-hint">上传后，前台点击该奖项可查看大图</p>
        </div>
      </div>
    </div>
  )
}

export default function SchoolAwardsEditor() {
  const { siteData, updateSiteData } = useSiteData()
  const [form, setForm] = useState({
    title: siteData.schoolAwards.title,
    items: siteData.schoolAwards.items.map(a => ({ ...a })),
  })
  const [openIndex, setOpenIndex] = useState(null)

  const updateItem = (index, key, value) => {
    const newItems = form.items.map((a, i) => i === index ? { ...a, [key]: value } : a)
    const newForm = { ...form, items: newItems }
    setForm(newForm)
    updateSiteData('schoolAwards', newForm)
  }

  const handleImageUpload = async (index, file) => {
    if (!file) return
    const compressed = await compressImage(file, 1200, 900, 0.75)
    updateItem(index, 'image', compressed)
  }

  const addItem = () => {
    const newItems = [...form.items, { title: '', org: '', date: '', description: '', image: '' }]
    const newForm = { ...form, items: newItems }
    setForm(newForm)
    updateSiteData('schoolAwards', newForm)
    setOpenIndex(newItems.length - 1)
  }

  const removeItem = (index) => {
    const newItems = form.items.filter((_, i) => i !== index)
    const newForm = { ...form, items: newItems }
    setForm(newForm)
    updateSiteData('schoolAwards', newForm)
    setOpenIndex(null)
  }

  return (
    <div className="editor-section">
      <h2>🎓 校园荣誉</h2>
      <p className="editor-desc">学校里的奖学金、优秀学生、社团成就等</p>

      <div className="editor-field">
        <label>板块标题</label>
        <input type="text" value={form.title} onChange={e => {
          const newForm = { ...form, title: e.target.value }
          setForm(newForm)
          updateSiteData('schoolAwards.title', e.target.value)
        }} />
      </div>

      {form.items.map((award, i) => (
        <AwardItem
          key={i}
          award={award}
          index={i}
          openIndex={openIndex}
          setOpenIndex={setOpenIndex}
          updateItem={updateItem}
          removeItem={removeItem}
          handleImageUpload={handleImageUpload}
        />
      ))}

      <button className="btn-add" onClick={addItem}>+ 添加校园荣誉</button>
    </div>
  )
}
