import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useSiteData } from '../../context/SiteDataContext'
import './editors.css'

const PRESET_TAGS = [
  { group: '前端框架', items: ['React', 'Vue', 'Vue 3', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js'] },
  { group: 'UI & 样式', items: ['Tailwind CSS', 'Ant Design', 'Element Plus', 'Material UI', 'Bootstrap', 'Sass', 'Less'] },
  { group: '后端框架', items: ['Node.js', 'Express', 'Koa', 'Spring Boot', 'Django', 'Flask', 'FastAPI', 'Gin'] },
  { group: '编程语言', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C/C++', 'Go', 'Rust', 'PHP'] },
  { group: '数据库', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Oracle'] },
  { group: '云 & 部署', items: ['Docker', 'Kubernetes', 'AWS', 'Vercel', 'Nginx', 'Linux', 'CI/CD'] },
  { group: '工具 & 其他', items: ['Git', 'Webpack', 'Vite', 'npm', 'yarn', 'GraphQL', 'REST API', 'WebSocket'] },
]

function TagInput({ tags, onChange }) {
  const [input, setInput] = useState('')
  const [showPresets, setShowPresets] = useState(false)
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 })
  const wrapRef = useRef(null)

  const addTag = (tag) => {
    const trimmed = (tag || input).trim()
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

  const togglePresets = () => {
    if (!showPresets && wrapRef.current) {
      const rect = wrapRef.current.getBoundingClientRect()
      setDropdownPos({ top: rect.bottom + 4, left: rect.left, width: rect.width })
    }
    setShowPresets(!showPresets)
  }

  const handleFocus = () => {
    if (wrapRef.current) {
      const rect = wrapRef.current.getBoundingClientRect()
      setDropdownPos({ top: rect.bottom + 4, left: rect.left, width: rect.width })
    }
    setShowPresets(true)
  }

  const handleBlur = () => {
    setTimeout(() => setShowPresets(false), 150)
  }

  return (
    <div className="tag-input-wrap" ref={wrapRef}>
      {tags.map((tag, i) => (
        <span key={i} className="tag-item">
          {tag}
          <button onClick={() => removeTag(i)}>&times;</button>
        </span>
      ))}
      <div className="tag-input-row">
        <input
          className="tag-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          onFocus={handleFocus}
          placeholder="输入后按回车添加"
        />
        <button
          className="tag-preset-btn"
          type="button"
          onClick={togglePresets}
          title="选择常用技术"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
      </div>
      {showPresets && createPortal(
        <div
          className="tag-preset-dropdown"
          style={{ position: 'fixed', top: dropdownPos.top, left: dropdownPos.left, width: dropdownPos.width }}
          onMouseDown={e => e.preventDefault()}
        >
          {PRESET_TAGS.map(group => (
            <div key={group.group} className="tag-preset-group">
              <div className="tag-preset-group-title">{group.group}</div>
              <div className="tag-preset-items">
                {group.items.map(item => (
                  <button
                    key={item}
                    className={`tag-preset-item ${tags.includes(item) ? 'selected' : ''}`}
                    type="button"
                    onClick={() => addTag(item)}
                    disabled={tags.includes(item)}
                  >
                    {tags.includes(item) ? '✓ ' : ''}{item}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>,
        document.body
      )}
    </div>
  )
}

const Chevron = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    className={`list-item-chevron ${open ? 'open' : ''}`}>
    <polyline points="9 18 15 12 9 6"/>
  </svg>
)

export default function ProjectsEditor() {
  const { siteData, updateSiteData } = useSiteData()
  const [form, setForm] = useState({
    items: siteData.projects.items.map(p => ({
      ...p,
      tags: [...p.tags],
    })),
  })
  const [openIndex, setOpenIndex] = useState(null)

  const updateProject = (index, key, value) => {
    const newItems = form.items.map((p, i) => i === index ? { ...p, [key]: value } : p)
    setForm({ ...form, items: newItems })
    updateSiteData('projects.items', newItems)
  }

  const addProject = () => {
    const newItems = [...form.items, { title: '新项目', description: '', tags: [], github: '', demo: '' }]
    setForm({ ...form, items: newItems })
    updateSiteData('projects.items', newItems)
    setOpenIndex(newItems.length - 1)
  }

  const removeProject = (index) => {
    const newItems = form.items.filter((_, i) => i !== index)
    setForm({ ...form, items: newItems })
    updateSiteData('projects.items', newItems)
    setOpenIndex(null)
  }

  return (
    <div className="editor-section">
      <h2>项目经历</h2>
      <p className="editor-desc">管理你的项目展示列表</p>

      {form.items.map((project, i) => (
        <div key={i} className="list-item">
          <div className="list-item-header" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
            <div className="list-item-header-left">
              <Chevron open={openIndex === i} />
              <span className="list-item-title">{project.title || '新项目'}</span>
              {project.tags.length > 0 && (
                <span className="list-item-subtitle">{project.tags.join(', ')}</span>
              )}
            </div>
            <div className="list-item-header-right">
              <button className="btn-remove" onClick={e => { e.stopPropagation(); removeProject(i) }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>

          <div className={`list-item-body ${openIndex === i ? 'open' : ''}`}>
            <div className="editor-field">
              <label>项目名称</label>
              <input type="text" value={project.title} onChange={e => updateProject(i, 'title', e.target.value)} />
            </div>

            <div className="editor-field">
              <label>项目描述</label>
              <textarea value={project.description} onChange={e => updateProject(i, 'description', e.target.value)} rows={6} spellCheck={false} style={{ minHeight: '150px' }} />
            </div>

            <div className="editor-field">
              <label>技术标签</label>
              <TagInput
                tags={project.tags}
                onChange={tags => updateProject(i, 'tags', tags)}
              />
            </div>

            <div className="editor-row">
              <div className="editor-field">
                <label>Gitee 链接</label>
                <input type="url" value={project.github} onChange={e => updateProject(i, 'github', e.target.value)} placeholder="https://gitee.com/chen-ganwei" />
              </div>
              <div className="editor-field">
                <label>演示链接</label>
                <input type="url" value={project.demo} onChange={e => updateProject(i, 'demo', e.target.value)} placeholder="https://..." />
              </div>
            </div>
          </div>
        </div>
      ))}

      <button className="btn-add" onClick={addProject}>+ 添加项目</button>
    </div>
  )
}
