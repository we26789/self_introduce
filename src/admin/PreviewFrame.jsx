import { useRef, useEffect } from 'react'

export default function PreviewFrame() {
  const iframeRef = useRef(null)

  useEffect(() => {
    const handleUpdate = () => {
      if (iframeRef.current) {
        iframeRef.current.src = iframeRef.current.src
      }
    }

    window.addEventListener('siteDataUpdated', handleUpdate)
    return () => window.removeEventListener('siteDataUpdated', handleUpdate)
  }, [])

  return (
    <iframe
      ref={iframeRef}
      src="/"
      style={{
        flex: 1,
        border: 'none',
        width: '100%',
      }}
      title="Preview"
    />
  )
}
