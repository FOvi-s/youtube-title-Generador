const express = require('express')
const fetch = require('node-fetch')
const app = express()
app.use(express.json())

const cors = require('cors')
app.use(cors())

app.get('/api/youtubeSuggest', async (req, res) => {
  try {
    const q = req.query.q || ''
    if (!q) return res.json({ suggestions: [] })
    const url = `https://suggestqueries.google.com/complete/search?client=youtube&ds=yt&hl=es&q=${encodeURIComponent(q)}`
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
    const text = await r.text()
    let parsed = null
    try { parsed = JSON.parse(text) } catch (e) {
      const m = text.match(/^(?:window\.google\.ac\.h\()?(.+?)(?:\);)?$/)
      if (m) parsed = JSON.parse(m[1])
    }
    const suggestions = (parsed && parsed[1]) ? parsed[1].map(x => Array.isArray(x) ? x[0] : x) : []
    res.json({ suggestions })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'failed' })
  }
})

app.post('/api/generateTitles', (req, res) => {
  const { idea } = req.body
  if (!idea) return res.status(400).json({ error: 'no idea' })
  const titles = [
    `Increíble — Los ${idea} que no conocías`,
    `Cómo ${idea} en 5 pasos`,
    `Top 5 ${idea} que sorprenden`,
    `${idea}: Guía completa y consejos`,
    `¿Por qué ${idea} está cambiando TODO?`
  ]
  res.json({ titles })
})

app.listen(3001, () => console.log('API listening on 3001'))
