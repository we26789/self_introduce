import { useState } from 'react'
import { useSiteData, compressImage } from '../../context/SiteDataContext'
import './editors.css'

export default function HeroEditor() {
  const { siteData, updateSiteData } = useSiteData()
  const [form, setForm] = useState({ ...siteData.hero })

  const handleChange = (key, value) => {
    const newForm = { ...form, [key]: value }
    setForm(newForm)
    updateSiteData(`hero.${key}`, value)
  }

  const handlePhotoUpload = async (file) => {
    if (!file) return
    const compressed = await compressImage(file, 600, 1000, 0.7)
    handleChange('photo', compressed)
  }

  return (
    <div className="editor-section">
      <h2>首页 Hero</h2>
      <p className="editor-desc">编辑网站首屏展示内容</p>

      <div className="editor-field">
        <label>个人证件照</label>
        <div className="hero-photo-upload-area">
          {form.photo ? (
            <div className="hero-photo-preview">
              <img src={form.photo} alt="证件照" />
              <div className="hero-photo-actions">
                <button className="btn-remove-img" onClick={() => handleChange('photo', '')}>移除照片</button>
              </div>
            </div>
          ) : (
            <label className="image-upload-btn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span>上传美式证件照</span>
              <span className="upload-hint">竖版 9:16 比例，白底或蓝底最佳</span>
              <input type="file" accept="image/*" onChange={e => handlePhotoUpload(e.target.files[0])} style={{ display: 'none' }} />
            </label>
          )}
        </div>
        <p className="field-hint">照片将显示在首页左侧，无照片时文字居中显示</p>
      </div>

      <div className="editor-field">
        <label>状态标签</label>
        <input
          type="text"
          value={form.badge}
          onChange={e => handleChange('badge', e.target.value)}
          placeholder="Open to work"
        />
      </div>

      <div className="editor-field">
        <label>你的名字</label>
        <input
          type="text"
          value={form.name}
          onChange={e => handleChange('name', e.target.value)}
          placeholder="Your Name"
        />
      </div>

      <div className="editor-field">
        <label>职业头衔</label>
        <input
          type="text"
          value={form.role}
          onChange={e => handleChange('role', e.target.value)}
          placeholder="全栈开发者 / Full-Stack Developer"
        />
      </div>

      <div className="editor-field">
        <label>个人简介</label>
        <textarea
          value={form.description}
          onChange={e => handleChange('description', e.target.value)}
          placeholder="用换行分隔多行文字"
          rows={3}
          spellCheck={false}
        />
        <p className="field-hint">支持换行，每行会单独显示</p>
      </div>
    </div>
  )
}
