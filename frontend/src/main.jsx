import React from 'react'
import { createRoot } from 'react-dom/client'
import SeoTitleThumbnailGenerator from './components/SeoTitleThumbnailGenerator'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <SeoTitleThumbnailGenerator />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
