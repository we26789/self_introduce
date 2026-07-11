import { useState } from 'react'
import { useSiteData } from '../../context/SiteDataContext'
import './editors.css'

const iconOptions = [
  { value: 'monitor', label: '显示器 (前端)' },
  { value: 'server', label: '服务器 (后端)' },
  { value: 'tool', label: '工具' },
]

function TagInput({ tags, onChange }) {
  const [input, setInput] = useState('')

  const addTag = () => {
    const trimmed = input.trim()
    if (trimmed && !tags.includes(trimmed)) {
      onChange([...tags, trimmed])
      setInput('')
    }
  }

  const removeTag = (index) => {
    onChange(tags.filter((_, i) => i !== index))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTag()
    }
  }

  return (
    <div className="tag-input-wrap">
      {tags.map((tag, i) => (
        <span key={i} className="tag-item">
          {tag}
          <button onClick={() => removeTag(i)}>&times;</button>
        </span>
      ))}
      <input
        className="tag-input"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder="输入后按回车添加"
      />
    </div>
  )
}

const Chevron = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    className={`list-item-chevron ${open ? 'open' : ''}`}>
    <polyline points="9 18 15 12 9 6"/>
  </svg>
)

export default function SkillsEditor() {
  const { siteData, updateSiteData } = useSiteData()
  const [form, setForm] = useState({
    categories: siteData.skills.categories.map(c => ({
      ...c,
      skills: [...c.skills],
    })),
  })
  const [openIndex, setOpenIndex] = useState(null)

  const updateCategory = (index, key, value) => {
    const newCategories = form.categories.map((c, i) => i === index ? { ...c, [key]: value } : c)
    setForm({ ...form, categories: newCategories })
    updateSiteData('skills.categories', newCategories)
  }

  const addCategory = () => {
    const newCategories = [...form.categories, { title: '新分类', iconKey: 'monitor', skills: [] }]
    setForm({ ...form, categories: newCategories })
    updateSiteData('skills.categories', newCategories)
    setOpenIndex(newCategories.length - 1)
  }

  const removeCategory = (index) => {
    const newCategories = form.categories.filter((_, i) => i !== index)
    setForm({ ...form, categories: newCategories })
    updateSiteData('skills.categories', newCategories)
    setOpenIndex(null)
  }

  return (
    <div className="editor-section">
      <h2>技能栈</h2>
      <p className="editor-desc">管理技能分类和具体技术标签</p>

      {form.categories.map((cat, i) => (
        <div key={i} className="list-item">
          <div className="list-item-header" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
            <div className="list-item-header-left">
              <Chevron open={openIndex === i} />
              <span className="list-item-title">{cat.title || '未命名分类'}</span>
              <span className="list-item-subtitle">{cat.skills.length} 项技能</span>
            </div>
            <div className="list-item-header-right">
              <button className="btn-remove" onClick={e => { e.stopPropagation(); removeCategory(i) }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>

          <div className={`list-item-body ${openIndex === i ? 'open' : ''}`}>
            <div className="editor-field">
              <label>分类名称</label>
              <input type="text" value={cat.title} onChange={e => updateCategory(i, 'title', e.target.value)} />
            </div>

            <div className="editor-field">
              <label>图标类型</label>
              <select
                value={cat.iconKey}
                onChange={e => updateCategory(i, 'iconKey', e.target.value)}
                style={{ width: '100%', padding: '10px 14px', border: '1.5px solid var(--color-border)', borderRadius: 8, fontSize: '0.9rem', fontFamily: 'var(--font-sans)', background: 'white', outline: 'none' }}
              >
                {iconOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="editor-field">
              <label>技术标签</label>
              <TagInput
                tags={cat.skills}
                onChange={tags => updateCategory(i, 'skills', tags)}
              />
            </div>
          </div>
        </div>
      ))}

      <button className="btn-add" onClick={addCategory}>+ 添加分类</button>
    </div>
  )
}
