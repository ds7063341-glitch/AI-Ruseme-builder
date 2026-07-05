const express = require('express')
const cors = require('cors')
const { generateResumeText } = require('./resumeGenerator')

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
    res.json({ status: 'ok' })
})

app.post('/api/generate', (req, res) => {
    const { profile, tone = 'Professional', format = 'Plain text' } = req.body || {}
    const result = generateResumeText(profile, tone)

    res.json({
        result,
        tone,
        format
    })
})

app.listen(PORT, () => {
    console.log(`Resume server running on http://localhost:${PORT}`)
})
