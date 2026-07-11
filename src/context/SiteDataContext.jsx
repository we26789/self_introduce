import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import defaultData from '../data/defaultData'

const SiteDataContext = createContext(null)

const STORAGE_KEY = 'portfolio-site-data'
const DATA_VERSION = '12.0'

// API 地址（Vercel 部署后自动生效，本地开发用 /api/portfolio）
const API_URL = '/api/portfolio'

// Cross-tab communication channel
const channel = typeof BroadcastChannel !== 'undefined'
  ? new BroadcastChannel('portfolio-data')
  : null

// 从 localStorage 读取缓存
function loadFromCache() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (parsed._version === DATA_VERSION) {
        const { _version, ...data } = parsed
        return data
      }
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch {}
  return null
}

// 保存到 localStorage
function saveToCache(data) {
  const toSave = { ...data, _version: DATA_VERSION }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
  } catch (e) {
    console.error('缓存保存失败:', e)
  }
}

// 从 API 获取远程数据
async function fetchFromAPI() {
  try {
    const res = await fetch(API_URL)
    if (res.ok) {
      const data = await res.json()
      return data
    }
  } catch (e) {
    console.warn('API 获取失败，使用本地缓存:', e)
  }
  return null
}

// 保存到 API
async function saveToAPI(data) {
  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  } catch (e) {
    console.warn('API 保存失败，仅保存到本地:', e)
  }
}

// 压缩图片
export function compressImage(file, maxWidth = 800, maxHeight = 800, quality = 0.7) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let w = img.width
        let h = img.height
        if (w > maxWidth) { h = h * maxWidth / w; w = maxWidth }
        if (h > maxHeight) { w = w * maxHeight / h; h = maxHeight }
        canvas.width = w
        canvas.height = h
        canvas.getContext('2d').drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = e.target.result
    }
    reader.readAsDataURL(file)
  })
}

export function SiteDataProvider({ children }) {
  const [siteData, setSiteData] = useState(() => {
    // 先用本地缓存或默认数据，后面异步更新
    return loadFromCache() || defaultData
  })
  const [loading, setLoading] = useState(true)

  // 启动时从 API 获取最新数据
  useEffect(() => {
    async function load() {
      const remoteData = await fetchFromAPI()
      if (remoteData) {
        setSiteData(remoteData)
        saveToCache(remoteData)
      }
      setLoading(false)
    }
    load()
  }, [])

  const updateSiteData = useCallback((path, value) => {
    setSiteData(prev => {
      const newData = JSON.parse(JSON.stringify(prev))
      const keys = path.split('.')
      let obj = newData
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]]
      }
      obj[keys[keys.length - 1]] = value
      // 同时保存到本地缓存和远程 API
      saveToCache(newData)
      saveToAPI(newData)
      // Notify preview iframe
      window.dispatchEvent(new Event('siteDataUpdated'))
      // Notify other tabs
      if (channel) channel.postMessage({ type: 'updated' })
      return newData
    })
  }, [])

  const resetData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setSiteData(defaultData)
    saveToAPI(defaultData)
    window.dispatchEvent(new Event('siteDataUpdated'))
    if (channel) channel.postMessage({ type: 'updated' })
  }, [])

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'var(--font-sans)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.2rem', marginBottom: 8 }}>加载中...</div>
          <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>正在获取最新数据</div>
        </div>
      </div>
    )
  }

  return (
    <SiteDataContext.Provider value={{ siteData, updateSiteData, resetData }}>
      {children}
    </SiteDataContext.Provider>
  )
}

export function useSiteData() {
  const context = useContext(SiteDataContext)
  if (!context) {
    throw new Error('useSiteData must be used within SiteDataProvider')
  }
  return context
}
