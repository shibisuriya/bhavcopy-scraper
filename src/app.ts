import express from 'express'

import './bhavcopy/nse/equity/scrapeWorker'

import { bhavcopyRouter } from '@/bhavcopy/bhavcopy.router'

const app = express()

const PORT = process.env.PORT || 3000

app.use(express.json())

app.use('/bhavcopies', bhavcopyRouter)

app.get('/health', (req, res) => {
    res.json({ status: 'ok' })
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})
