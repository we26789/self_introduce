import { useState } from 'react'
import { useSiteData } from '../../context/SiteDataContext'
import './editors.css'

const iconOptions = [
  { value: 'github', label: 'GitHub' },
  { value: 'email', label: 'Email' },
  { value: 'wechat', label: '微信' },
  { value: 'phone', label: '电话' },
]

function fixUrl(value) {
  if (!value || value === '#') return value
  if (/^https?:\/\//i.test(value)) return value
  if (/^(mailto|tel):/i.test(value)) return value
  if (/^[a-zA-Z0-9]/.test(value)) return 'https://' + value
  return value
}

const Chevron = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    className={`list-item-chevron ${open ? 'open' : ''}`}>
    <polyline points="9 18 15 12 9 6"/>
  </svg>
)

export default function ContactEditor() {
  const { siteData, updateSiteData } = useSiteData()
  const [form, setForm] = useState({
    email: siteData.contact.email,
    phone: siteData.contact.phone,
    wechatId: siteData.contact.wechatId || '',
    bio: siteData.contact.bio,
    socials: siteData.contact.socials.map(s => ({ ...s })),
  })
  const [openSocial, setOpenSocial] = useState(null)

  const handleChange = (key, value) => {
    const newForm = { ...form, [key]: value }
    setForm(newForm)
    updateSiteData(`contact.${key}`, value)
  }

  const updateSocial = (index, key, value) => {
    if (key === 'url') {
      value = fixUrl(value)
    }
    const newSocials = form.socials.map((s, i) => i === index ? { ...s, [key]: value } : s)
    setForm({ ...form, socials: newSocials })
    updateSiteData('contact.socials', newSocials)
  }

  const addSocial = () => {
    const newSocials = [...form.socials, { name: '', url: '', iconKey: 'email' }]
    setForm({ ...form, socials: newSocials })
    updateSiteData('contact.socials', newSocials)
    setOpenSocial(newSocials.length - 1)
  }

  const removeSocial = (index) => {
    const newSocials = form.socials.filter((_, i) => i !== index)
    setForm({ ...form, socials: newSocials })
    updateSiteData('contact.socials', newSocials)
    setOpenSocial(null)
  }

  return (
    <div className="editor-section">
      <h2>联系方式</h2>
      <p className="editor-desc">编辑联系信息和社交链接</p>

      <div className="editor-field">
        <label>邮箱地址</label>
        <input
          type="email"
          value={form.email}
          onChange={e => handleChange('email', e.target.value)}
          placeholder="your@email.com"
        />
      </div>

      <div className="editor-field">
        <label>电话号码</label>
        <input
          type="tel"
          value={form.phone}
          onChange={e => handleChange('phone', e.target.value)}
          placeholder="13800138000"
        />
      </div>

      <div className="editor-field">
        <label>微信号</label>
        <input
          type="text"
          value={form.wechatId}
          onChange={e => handleChange('wechatId', e.target.value)}
          placeholder="你的微信号"
        />
        <p className="field-hint">点击微信时弹窗显示的微信号</p>
      </div>

      <div className="editor-field">
        <label>联系简介</label>
        <textarea
          value={form.bio}
          onChange={e => handleChange('bio', e.target.value)}
          rows={4}
          spellCheck={false}
          placeholder="一段简短的联系方式介绍..."
          style={{ minHeight: '100px' }}
        />
      </div>

      <div className="editor-divider"></div>

      <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 10 }}>社交链接</label>
      {form.socials.map((social, i) => (
        <div key={i} className="list-item">
          <div className="list-item-header" onClick={() => setOpenSocial(openSocial === i ? null : i)}>
            <div className="list-item-header-left">
              <Chevron open={openSocial === i} />
              <span className="list-item-title">{social.name || '新链接'}</span>
              {social.url && social.url !== '#' && (
                <span className="list-item-subtitle">{social.url}</span>
              )}
            </div>
            <div className="list-item-header-right">
              <button className="btn-remove" onClick={e => { e.stopPropagation(); removeSocial(i) }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>

          <div className={`list-item-body ${openSocial === i ? 'open' : ''}`}>
            <div className="editor-row">
              <div className="editor-field">
                <label>名称</label>
                <input type="text" value={social.name} onChange={e => updateSocial(i, 'name', e.target.value)} placeholder="GitHub" />
              </div>
              <div className="editor-field">
                <label>图标</label>
                <select
                  value={social.iconKey}
                  onChange={e => updateSocial(i, 'iconKey', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1.5px solid var(--color-border)', borderRadius: 8, fontSize: '0.9rem', fontFamily: 'var(--font-sans)', background: 'white', outline: 'none' }}
                >
                  {iconOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="editor-field">
              <label>链接 URL</label>
              <input
                type="url"
                value={social.url}
                onChange={e => updateSocial(i, 'url', e.target.value)}
                onBlur={e => {
                  const fixed = fixUrl(e.target.value)
                  if (fixed !== e.target.value) {
                    updateSocial(i, 'url', fixed)
                  }
                }}
                placeholder="https://github.com/yourname"
              />
              <p className="field-hint">输入后会自动补全 https:// 前缀</p>
            </div>
          </div>
        </div>
      ))}

      <button className="btn-add" onClick={addSocial}>+ 添加链接</button>
    </div>
  )
}
