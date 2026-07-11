import { createContext, useContext, useState, useCallback } from 'react'
import defaultData from '../data/defaultData'

const SiteDataContext = createContext(null)

const STORAGE_KEY = 'portfolio-site-data'
const DATA_VERSION = '11.0'

// Cross-tab communication channel
const channel = typeof BroadcastChannel !== 'undefined'
  ? new BroadcastChannel('portfolio-data')
  : null

function loadInitialData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (parsed._version === DATA_VERSION) {
        const { _version, ...data } = parsed
        return data
      }
      // 版本不一致：重置为默认数据（确保新内容生效）
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // ignore
  }
  return defaultData
}

function saveData(data) {
  const toSave = { ...data, _version: DATA_VERSION }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
  } catch (e) {
    console.error('保存失败:', e)
    alert('数据保存失败，可能是图片太大。请压缩图片后重试。')
  }
}

// 压缩图片：限制最大宽度/高度，降低质量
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
  const [siteData, setSiteData] = useState(loadInitialData)

  const updateSiteData = useCallback((path, value) => {
    setSiteData(prev => {
      const newData = JSON.parse(JSON.stringify(prev))
      const keys = path.split('.')
      let obj = newData
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]]
      }
      obj[keys[keys.length - 1]] = value
      saveData(newData)
      // Notify preview iframe
      window.dispatchEvent(new Event('siteDataUpdated'))
      // Notify other tabs (frontend) to refresh
      if (channel) channel.postMessage({ type: 'updated' })
      return newData
    })
  }, [])

  const resetData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setSiteData(defaultData)
    window.dispatchEvent(new Event('siteDataUpdated'))
    if (channel) channel.postMessage({ type: 'updated' })
  }, [])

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
