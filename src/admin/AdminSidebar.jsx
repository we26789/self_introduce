import './AdminSidebar.css'

const sections = [
  { id: 'hero', label: '首页 Hero', icon: '🏠' },
  { id: 'about', label: '关于我', icon: '👤' },
  { id: 'skills', label: '技能栈', icon: '💻' },
  { id: 'projects', label: '项目经历', icon: '📁' },
  { id: 'schoolAwards', label: '校园荣誉', icon: '🎓' },
  { id: 'techAwards', label: '技术成就', icon: '🏆' },
  { id: 'contact', label: '联系方式', icon: '📬' },
]

export default function AdminSidebar({ active, onChange, open }) {
  return (
    <aside className={`admin-sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-section-label">内容管理</div>
      <nav className="sidebar-nav">
        {sections.map(section => (
          <button
            key={section.id}
            className={`sidebar-item ${active === section.id ? 'active' : ''}`}
            onClick={() => onChange(section.id)}
          >
            <span className="sidebar-icon">{section.icon}</span>
            <span className="sidebar-label">{section.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
