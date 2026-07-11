import { useEffect } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { SiteDataProvider } from './context/SiteDataContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Dashboard from './components/Dashboard'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Awards from './components/Awards'
import Contact from './components/Contact'
import AdminPanel from './admin/AdminPanel'
import './App.css'

function Site() {
  // Auto-refresh when data changes in admin panel
  useEffect(() => {
    const channel = new BroadcastChannel('portfolio-data')
    channel.onmessage = () => {
      window.location.reload()
    }
    return () => channel.close()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right')
    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Dashboard />
      <About />
      <Skills />
      <Projects />
      <Awards />
      <Contact />
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} 陈甘威. Built with React + Vite.</p>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <SiteDataProvider>
      <HashRouter>
        <Routes>
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={<Site />} />
        </Routes>
      </HashRouter>
    </SiteDataProvider>
  )
}

export default App
