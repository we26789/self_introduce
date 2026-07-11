import { useState } from 'react'
import { Link } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import HeroEditor from './editors/HeroEditor'
import AboutEditor from './editors/AboutEditor'
import SkillsEditor from './editors/SkillsEditor'
import ProjectsEditor from './editors/ProjectsEditor'
import SchoolAwardsEditor from './editors/SchoolAwardsEditor'
import TechAwardsEditor from './editors/TechAwardsEditor'
import ContactEditor from './editors/ContactEditor'
import PreviewFrame from './PreviewFrame'
import './AdminPanel.css'

const editors = {
  hero: HeroEditor,
  about: AboutEditor,
  skills: SkillsEditor,
  projects: ProjectsEditor,
  schoolAwards: SchoolAwardsEditor,
  techAwards: TechAwardsEditor,
  contact: ContactEditor,
}

export default function AdminPanel() {
  const [activeSection, setActiveSection] = useState('hero')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const EditorComponent = editors[activeSection]

  return (
    <div className="admin-panel">
      {/* Top bar */}
      <div className="admin-topbar">
        <div className="admin-topbar-left">
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <h1 className="admin-logo">
            <span className="logo-bracket">&lt;</span>
            Dev
            <span className="logo-bracket"> /&gt;</span>
            <span className="admin-logo-sep">|</span>
            <span className="admin-logo-text">后台管理</span>
          </h1>
        </div>
        <div className="admin-topbar-right">
          <Link to="/" className="admin-view-site" target="_blank">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            查看网站
          </Link>
        </div>
      </div>

      <div className="admin-body">
        <AdminSidebar
          active={activeSection}
          onChange={setActiveSection}
          open={sidebarOpen}
        />

        <main className="admin-editor">
          <div className="editor-scroll">
            <EditorComponent />
          </div>
        </main>

        <div className="admin-preview">
          <div className="preview-header">
            <span className="preview-dot red"></span>
            <span className="preview-dot yellow"></span>
            <span className="preview-dot green"></span>
            <span className="preview-url">localhost:5173/#/</span>
          </div>
          <PreviewFrame />
        </div>
      </div>
    </div>
  )
}
